

import {DataTypes} from 'sequelize'
import sequelize from '../config/db.js'

import User from './User.js'
import Room from './Room.js'

const Message = sequelize.define('Message', {
  text: {
    type: DataTypes.TEXT,
    allowNull: false
  },

  senderId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  roomId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
})

User.hasMany(Message, {
  foreignKey: 'senderId'
})

Room.hasMany(Message, {
  foreignKey: 'roomId'
})

Message.belongsTo(User, {
  foreignKey: 'senderId'
})

Message.belongsTo(Room, {
  foreignKey: 'roomId'
})

export default Message