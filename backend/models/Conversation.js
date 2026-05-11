

import {DataTypes} from 'sequelize'
import sequelize from '../config/db.js'

const Conversation = sequelize.define('Conversation', {
  name: {
    type: DataTypes.STRING
  }
})

export default Conversation