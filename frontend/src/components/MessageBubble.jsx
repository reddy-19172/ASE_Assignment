

const MessageBubble = ({
  message,
  currentUser
}) => {
  const ownMessage =
    currentUser.id === message.senderId

  return (
    <div
      className={
        ownMessage
          ? 'my-message'
          : 'other-message'
      }
    >
      <p>{message.text}</p>
    </div>
  )
}

export default MessageBubble