

const Sidebar = ({
  rooms,
  selectRoom
}) => {
  return (
    <div className='sidebar'>
      <h2>Rooms</h2>

      {rooms.map(each => (
        <button
          key={each.id}
          className='room-btn'
          onClick={() =>
            selectRoom(each)
          }
        >
          {each.name}
        </button>
      ))}
    </div>
  )
}

export default Sidebar