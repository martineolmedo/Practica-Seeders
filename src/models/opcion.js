import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Opcion = sequelize.define('Opcion', {
  id: { 
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true, 
    allowNull: true 
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: true 
  },
  descripcion:{
    type: DataTypes.STRING,
    allowNull: true 
  }
  ,
  incremento: { 
    type: DataTypes.DECIMAL(10, 2),
    validate: { min: 0 },
    allowNull: true  
  },
  //Foreign Key
  idPizza: { 
    type: DataTypes.INTEGER,
    allowNull: true
  }
});

export default Opcion;