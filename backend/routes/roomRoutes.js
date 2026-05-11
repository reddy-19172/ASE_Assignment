import express from 'express'

import Room from '../models/Room.js'

const router = express.Router()

router.get('/', async (req, res) => {
  const rooms = await Room.findAll()

  res.json(rooms)
})

router.post('/', async (req, res) => {
  const room = await Room.create({
    name: req.body.name
  })

  res.json(room)
})

export default router