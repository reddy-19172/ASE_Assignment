

import express from 'express'

import Message from '../models/Message.js'
import User from '../models/User.js'

import protect from '../middleware/authMiddleware.js'

const router = express.Router()

router.get('/:roomId', protect, async (req, res) => {
  try {
    const messages = await Message.findAll({
      where: {
        roomId: req.params.roomId
      },

      include: User,

      order: [['createdAt', 'ASC']]
    })

    res.json(messages)
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
})

export default router