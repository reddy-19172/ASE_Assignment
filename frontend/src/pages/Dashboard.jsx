

import {
  useEffect,
  useState,
  useContext
} from 'react'

import {io} from 'socket.io-client'

import axios from '../api/axios'

import Sidebar from '../components/Sidebar'
import ChatWindow from '../components/ChatWindow'
import OnlineUsers from '../components/OnlineUsers'

import {AuthContext} from '../context/AuthContext'

const socket = io(
  import.meta.env.VITE_API_URL
)

const Dashboard = () => {
  const [rooms, setRooms] = useState([])

  const [selectedRoom, setSelectedRoom] =
    useState(null)

  const [messages, setMessages] =
    useState([])

  const [typingUser, setTypingUser] =
    useState('')

  const [onlineUsers, setOnlineUsers] =
    useState([])

  const {user} =
    useContext(AuthContext)

  useEffect(() => {
    fetchRooms()

    socket.emit(
      'user_online',
      user.id
    )

    socket.on(
      'receive_message',
      message => {
        setMessages(prev => [
          ...prev,
          message
        ])
      }
    )

    socket.on('typing', username => {
      setTypingUser(username)

      setTimeout(() => {
        setTypingUser('')
      }, 1500)
    })

    socket.on(
      'online_users',
      users => {
        setOnlineUsers(users)
      }
    )

    return () => {
      socket.off('receive_message')
      socket.off('typing')
      socket.off('online_users')
    }
  }, [])

  const fetchRooms = async () => {
    try {
      const response =
        await axios.get('/api/rooms')

      setRooms(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  const selectRoom = async room => {
    setSelectedRoom(room)

    socket.emit(
      'join_room',
      room.id
    )

    try {
      const response =
        await axios.get(
          `/api/messages/${room.id}`
        )

      setMessages(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  const sendMessage = text => {
    socket.emit('send_message', {
      text,
      roomId: selectedRoom.id,
      senderId: user.id,
      username: user.username
    })
  }

  const emitTyping = () => {
    socket.emit('typing', {
      roomId: selectedRoom.id,
      username: user.username
    })
  }

  return (
    <div className='dashboard'>
      <Sidebar
        rooms={rooms}
        selectRoom={selectRoom}
      />

      {selectedRoom ? (
        <ChatWindow
          messages={messages}
          sendMessage={sendMessage}
          typingUser={typingUser}
          emitTyping={emitTyping}
          currentUser={user}
        />
      ) : (
        <div className='empty-chat'>
          Select Room
        </div>
      )}

      <OnlineUsers
        onlineUsers={onlineUsers}
      />
    </div>
  )
}

export default Dashboard