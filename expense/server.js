require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const app = express()
app.use(express.json())

/* =======================
   DATABASE CONNECTION
======================= */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch((err) => {
    console.error(err)
    process.exit(1)
  })

/* =======================
   MODELS
======================= */
const User = mongoose.model(
  'User',
  new mongoose.Schema(
    {
      name: String,
      email: { type: String, unique: true },
      password: String,
    },
    { timestamps: true }
  )
)

const Group = mongoose.model(
  'Group',
  new mongoose.Schema(
    {
      name: String,
      members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
      createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    },
    { timestamps: true }
  )
)

const Expense = mongoose.model(
  'Expense',
  new mongoose.Schema(
    {
      title: String,
      amount: Number,
      paidBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      splitBetween: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
      splitType: { type: String, enum: ['equal', 'custom'], default: 'equal' },
      splitDetails: { type: Map, of: Number },
      groupId: { type: mongoose.Schema.Types.ObjectId, ref: 'Group' },
    },
    { timestamps: true }
  )
)

/* =======================
   UTILS
======================= */
const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  })

/* =======================
   AUTH MIDDLEWARE
======================= */
const protect = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ message: 'Unauthorized' })

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = await User.findById(decoded.id).select('-password')
    next()
  } catch {
    res.status(401).json({ message: 'Invalid token' })
  }
}

/* =======================
   AUTH ROUTES
======================= */
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body

  const hashed = await bcrypt.hash(password, 10)
  const user = await User.create({ name, email, password: hashed })

  res.status(201).json({
    token: generateToken(user._id),
    user,
  })
})

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body
  const user = await User.findOne({ email })

  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(401).json({ message: 'Invalid credentials' })

  res.json({
    token: generateToken(user._id),
    user,
  })
})

/* =======================
   GROUP ROUTES
======================= */
app.post('/api/groups', protect, async (req, res) => {
  const group = await Group.create({
    name: req.body.name,
    members: [req.user._id],
    createdBy: req.user._id,
  })
  res.status(201).json(group)
})

app.get('/api/groups', protect, async (req, res) => {
  const groups = await Group.find({ members: req.user._id })
  res.json(groups)
})

/* =======================
   EXPENSE ROUTES
======================= */
app.post('/api/expenses', protect, async (req, res) => {
  const expense = await Expense.create(req.body)
  res.status(201).json(expense)
})

app.get('/api/expenses/:groupId', protect, async (req, res) => {
  const expenses = await Expense.find({ groupId: req.params.groupId })
  res.json(expenses)
})

/* =======================
   BALANCE ROUTE
======================= */
app.get('/api/balances/:groupId', protect, async (req, res) => {
  const expenses = await Expense.find({ groupId: req.params.groupId })
  const balance = {}

  expenses.forEach((exp) => {
    const share =
      exp.splitType === 'equal' ? exp.amount / exp.splitBetween.length : null

    exp.splitBetween.forEach((userId) => {
      const uid = userId.toString()
      if (!balance[uid]) balance[uid] = 0

      if (exp.splitType === 'equal') {
        balance[uid] -= share
      } else {
        balance[uid] -= exp.splitDetails.get(uid) || 0
      }
    })

    const paidBy = exp.paidBy.toString()
    balance[paidBy] = (balance[paidBy] || 0) + exp.amount
  })

  res.json(balance)
})

/* =======================
   GLOBAL ERROR HANDLER
======================= */
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ message: err.message })
})

/* =======================
   SERVER
======================= */
const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`))
