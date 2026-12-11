import bcrypt from 'bcryptjs'
import { prisma } from '../config/db.js'
import { AppError, asyncHandler } from '../utils/AppError.js'
import { signToken } from '../utils/token.js'

const SIGNUP_BONUS = 2
const clean = (v) => (typeof v === 'string' ? v.trim() : v)

function publicUser(user) {
  const { password, ...safeUser } = user
  return { ...safeUser, _id: user.id }
}

export const register = asyncHandler(async (req, res) => {
  const name = clean(req.body.name)
  const email = clean(req.body.email)
  const password = req.body.password

  if (!name || !email || !password) {
    throw new AppError('Name, email and password are required', 400)
  }
  if (typeof email !== 'string' || typeof password !== 'string') {
    throw new AppError('Invalid input', 400)
  }
  if (password.length < 6) throw new AppError('Password must be at least 6 characters', 400)

  const normalizedEmail = email.toLowerCase()
  const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } })
  if (existing) throw new AppError('Email already registered', 409)

  const hashedPassword = await bcrypt.hash(password, 10)
  let user
  try {
    user = await prisma.$transaction(async (tx) => {
      const created = await tx.user.create({
        data: {
          name,
          email: normalizedEmail,
          password: hashedPassword,
          phone: clean(req.body.phone),
          location: clean(req.body.location),
          timeCredits: SIGNUP_BONUS,
        },
      })
      await tx.creditTransaction.create({
        data: {
          userId: created.id,
          amount: SIGNUP_BONUS,
          type: 'signup_bonus',
          reason: 'Welcome bonus',
          balanceAfter: SIGNUP_BONUS,
        },
      })
      return created
    })
  } catch (err) {
    if (err.code === 'P2002') throw new AppError('Email already registered', 409)
    throw err
  }

  res.status(201).json({ token: signToken(user.id), user: publicUser(user) })
})

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body
  if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
    throw new AppError('Email and password are required', 400)
  }

  const user = await prisma.user.findUnique({ where: { email: email.trim().toLowerCase() } })
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new AppError('Invalid email or password', 401)
  }
  if (!user.isActive) throw new AppError('This account is disabled', 403)

  res.json({ token: signToken(user.id), user: publicUser(user) })
})

export const getMe = asyncHandler(async (req, res) => {
  res.json({ user: publicUser(req.user) })
})

export const updateMe = asyncHandler(async (req, res) => {
  const data = {}
  const body = req.body || {}
  const has = (key) => Object.prototype.hasOwnProperty.call(body, key)
  const optionalText = (value, field, maxLength) => {
    if (typeof value !== 'string') throw new AppError(`${field} must be text`, 400)
    const trimmed = value.trim()
    if (trimmed.length > maxLength) {
      throw new AppError(`${field} must be ${maxLength} characters or fewer`, 400)
    }
    return trimmed || null
  }

  if (has('name')) {
    if (typeof body.name !== 'string' || !body.name.trim()) {
      throw new AppError('Name cannot be empty', 400)
    }
    const name = body.name.trim()
    if (name.length > 80) throw new AppError('Name must be 80 characters or fewer', 400)
    data.name = name
  }

  let emailChanged = false
  if (has('email')) {
    if (typeof body.email !== 'string' || !body.email.trim()) {
      throw new AppError('Email cannot be empty', 400)
    }
    const email = body.email.trim().toLowerCase()
    if (email.length > 191 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new AppError('Please provide a valid email address', 400)
    }
    emailChanged = email !== req.user.email
    if (emailChanged) data.email = email
  }

  if (has('phone')) data.phone = optionalText(body.phone, 'Phone number', 40)
  if (has('location')) data.location = optionalText(body.location, 'Address / location', 191)
  if (has('bio')) data.bio = optionalText(body.bio, 'Bio', 500)

  const currentPassword = body.currentPassword
  const newPassword = body.newPassword
  if (currentPassword !== undefined && typeof currentPassword !== 'string') {
    throw new AppError('Current password is invalid', 400)
  }
  if (newPassword !== undefined && typeof newPassword !== 'string') {
    throw new AppError('New password is invalid', 400)
  }

  const passwordChanged = typeof newPassword === 'string' && newPassword.length > 0
  if (passwordChanged && newPassword.length < 6) {
    throw new AppError('New password must be at least 6 characters', 400)
  }

  // Email and password changes require the account's current password.
  if (emailChanged || passwordChanged) {
    if (!currentPassword) {
      throw new AppError('Enter your current password to change email or password', 400)
    }
    const account = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { password: true },
    })
    if (!account || !(await bcrypt.compare(currentPassword, account.password))) {
      throw new AppError('Current password is incorrect', 401)
    }
  }

  if (passwordChanged) data.password = await bcrypt.hash(newPassword, 10)
  if (Object.keys(data).length === 0) {
    throw new AppError('No profile changes were provided', 400)
  }

  try {
    const user = await prisma.user.update({ where: { id: req.user.id }, data })
    res.json({ user: publicUser(user) })
  } catch (err) {
    if (err.code === 'P2002') throw new AppError('This email is already in use', 409)
    throw err
  }
})
