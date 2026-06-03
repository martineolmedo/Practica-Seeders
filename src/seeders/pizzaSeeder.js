import { sequelize } from '../config/database.js';

export default {
  up: async () => {
    const queryInterface = sequelize.getQueryInterface();
    const pizzas = [
      {
        nombre:'Especial',
        ingredientes:'Jamon, Queso, Huevo, Morron',
        imagen:'https://alicante.com.ar/wp-content/uploads/2022/06/iStock-1048461158-Pizza-especial-scaled.jpg',
        precioBase:14000
      },
      {
        nombre:'Napolitana',
        ingredientes:'Tomate, Queso, Albahaca',
        imagen:'https://easyways.cl/storage/20210208143331pizza-napolitana.jpg',
        precioBase:18000
      }
    ];

    for (const p of pizzas) {
      const [exists] = await sequelize.query(
        'SELECT id FROM Pizzas WHERE nombre = :nombre',
        { replacements: { nombre: p.nombre }, type: sequelize.QueryTypes.SELECT }
      );

      if (!exists) {
        await queryInterface.bulkInsert('Pizzas', [{
          ...p,
          createdAt: new Date(),
          updatedAt: new Date()
        }]);
      }
    }
  },

  down: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkDelete('Pizzas', null, {});
  }
};