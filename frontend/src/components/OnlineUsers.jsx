

const OnlineUsers = ({
  onlineUsers
}) => {
  return (
    <div className='online-users'>
      <h3>Online Users</h3>

      {onlineUsers.map(each => (
        <p key={each}>
          User {each}
        </p>
      ))}
    </div>
  )
}

export default OnlineUsers