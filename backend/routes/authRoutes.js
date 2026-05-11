

import express from 'express'
import bcrypt from 'bcryptjs'

import User from '../models/User.js'
import generateToken from '../utils/generateToken.js'

const router = express.Router()

router.post('/register', async (req, res) => {
  try {
    const {
      username,
      email,
      password
    } = req.body

    const existingUser = await User.findOne({
      where: {
        email
      }
    })

    if (existingUser) {
      return res.status(400).json({
        message: 'User already exists'
      })
    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    )

    const user = await User.create({
      username,
      email,
      password: hashedPassword
    })

    res.json({
      token: generateToken(user.id),
      user
    })
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
})

router.post('/login', async (req, res) => {
  try {
    const {
      email,
      password
    } = req.body

    const user = await User.findOne({
      where: {
        email
      }
    })

    if (!user) {
      return res.status(400).json({
        message: 'Invalid credentials'
      })
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.password
    )

    if (!isPasswordCorrect) {
      return res.status(400).json({
        message: 'Invalid credentials'
      })
    }

    res.json({
      token: generateToken(user.id),
      user
    })
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
})

export default router