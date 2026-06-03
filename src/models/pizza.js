import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Pizza = sequelize.define('Pizza', {
  id: { 
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: true 
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: true 
  },
  ingredientes:{
    type: DataTypes.STRING,
    allowNull: true 
  }
  ,
  imagen:{
    type: DataTypes.STRING,
    allowNull: true 
  },
  precioBase: { 
    type: DataTypes.DECIMAL(10, 2),
    validate: { min: 0 },
    allowNull: true  
  }
});

export default Pizza;