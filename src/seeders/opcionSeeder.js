import { sequelize } from '../config/database.js';

export default {
  up: async () => {
    const queryInterface = sequelize.getQueryInterface();
    const opciones = [
      {
        nombre:'Piedra',
        descripcion:'Pizza a la piedra',
        incremento:10.0,
        idPizza:1
      },
      {
        nombre:'Masa madre',
        descripcion:'Pizza con masa madre',
        incremento:30.0,
        idPizza:2
      }
    ];

    for (const o of opciones) {
      const [exists] = await sequelize.query(
        'SELECT id FROM Pizzas WHERE nombre = :nombre',
        { replacements: { nombre: o.nombre }, type: sequelize.QueryTypes.SELECT }
      );

      if (!exists) {
        await queryInterface.bulkInsert('Opcions', [{
          ...o,
          createdAt: new Date(),
          updatedAt: new Date()
        }]);
      }
    }
  },

  down: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkDelete('Opcions', null, {});
  }
};