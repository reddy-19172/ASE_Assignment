

import {useState} from 'react'

import MessageBubble from './MessageBubble'
import TypingIndicator from './TypingIndicator'

const ChatWindow = ({
  messages,
  sendMessage,
  typingUser,
  emitTyping,
  currentUser
}) => {
  const [text, setText] = useState('')

  const submitMessage = e => {
    e.preventDefault()

    if (!text.trim()) {
      return
    }

    sendMessage(text)

    setText('')
  }

  return (
    <div className='chat-window'>
      <div className='messages'>
        {messages.map(each => (
          <MessageBubble
            key={each.id}
            message={each}
            currentUser={currentUser}
          />
        ))}
      </div>

      <TypingIndicator
        typingUser={typingUser}
      />

      <form
        className='message-form'
        onSubmit={submitMessage}
      >
        <input
          placeholder='Type Message'
          value={text}
          onChange={e => {
            setText(e.target.value)

            emitTyping()
          }}
        />

        <button type='submit'>
          Send
        </button>
      </form>
    </div>
  )
}

export default ChatWindow