

import Message from '../models/Message.js'

const onlineUsers = {}

const socketHandler = io => {
  io.on('connection', socket => {
    console.log('User connected')

    socket.on('user_online', userId => {
      onlineUsers[userId] = socket.id

      io.emit(
        'online_users',
        Object.keys(onlineUsers)
      )
    })

    socket.on('join_room', roomId => {
      socket.join(roomId)
    })

    socket.on('typing', data => {
      socket
        .to(data.roomId)
        .emit('typing', data.username)
    })

    socket.on('send_message', async data => {
      try {
        const message = await Message.create({
          text: data.text,
          senderId: data.senderId,
          roomId: data.roomId
        })

        io.to(data.roomId).emit(
          'receive_message',
          {
            id: message.id,
            text: data.text,
            roomId: data.roomId,
            senderId: data.senderId,
            username: data.username,
            createdAt: message.createdAt
          }
        )
      } catch (error) {
        console.log(error)
      }
    })

    socket.on('disconnect', () => {
      for (const key in onlineUsers) {
        if (onlineUsers[key] === socket.id) {
          delete onlineUsers[key]
        }
      }

      io.emit(
        'online_users',
        Object.keys(onlineUsers)
      )

      console.log('User disconnected')
    })
  })
}

export default socketHandler