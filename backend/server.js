// backend/server.js

import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'

import http from 'http'
import {Server} from 'socket.io'

import sequelize from './config/db.js'

import './models/User.js'
import './models/Room.js'
import './models/Message.js'
import './models/Conversation.js'

import authRoutes from './routes/authRoutes.js'
import roomRoutes from './routes/roomRoutes.js'
import messageRoutes from './routes/messageRoutes.js'

import socketHandler from './socket/socketHandler.js'

dotenv.config()

const app = express()

const server = http.createServer(app)

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL,
    methods: ['GET', 'POST']
  }
})

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true
  })
)

app.use(express.json())

app.get('/', (req, res) => {
  res.send('Backend Running')
})

app.use('/api/auth', authRoutes)
app.use('/api/rooms', roomRoutes)
app.use('/api/messages', messageRoutes)

socketHandler(io)

sequelize.sync().then(() => {
  server.listen(process.env.PORT, () => {
    console.log(
      `Server running on port ${process.env.PORT}`
    )
  })
})