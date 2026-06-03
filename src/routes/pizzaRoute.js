import { Router } from 'express';
import { Pizza } from '../models/index.js';

const router = Router();

// GET /api/pizzas 
router.get('/', async (req, res) => {
    try {
        /*
        Producto.findAll(): Obtiene todas las pizzas que haya guardados en la DB
        */
        const pizzas = await Pizza.findAll();
        res.status(200).json(pizzas);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener pizzas', error: error.message });
    }
});

// GET /api/pizzas/:id (Obtener una pizza por su id)
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        /*
        Pizza.findByPk(id): Similar a findAll, pero obteniendo sólo el registro que coincida con el ID proporcionado.
        */
        const pizza = await Pizza.findByPk(id);
        if (pizza) {
            res.status(200).json(pizza);
        } else {
            res.status(404).json({ message: 'Pizza no encontrada' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener pizza', error: error.message });
    }
});


// POST /api/products (Crear uno nuevo)
router.post('/', async (req, res) => {
    try {
        /*
        Product.create(req.body): Crea un nuevo producto. Recibe un objeto con los atributos que querramos registrar, podemos validar aquí o "confiar" que el objeto viene validado desde el frontend
        */
        const nuevaPizza = await Pizza.create(req.body);
        res.status(201).json(nuevaPizza);
    } catch (error) {
        if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError') {
            // A veces, pueden ocurrir multiples errores a la vez, el detalle lo encontramos en `error.errors`, el cual es un array y podemos mapearlo.
            return res.status(400).json({ message: 'Error de validación', errors: error.errors ? error.errors.map(e => e.message) : error.message });
        }
        res.status(500).json({ message: 'Error al crear pizza', error: error.message });
    }
});

// PUT /api/products/:id (Actualizar uno existente)
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const pizza = await Pizza.findByPk(id);
        if (pizza) {
            /*
            producto.update(req.body): Actualiza la instancia del producto enviandole un objeto con los atributos a reemplazar. 
            Notar que `.update()` es un método de instancia, no estático como `.findAll()`
            */
            const pizzaActualizada = await pizza.update(req.body);
            res.status(200).json(pizzaActualizada);
        } else {
            res.status(404).json({ message: 'Pizza no encontrada para actualizar' });
        }
    } catch (error) {
        if (error.name === 'SequelizeValidationError') {
            return res.status(400).json({ message: 'Error de validación', error: error.message });
        }
        res.status(500).json({ message: 'Error al actualizar pizza', error: error.message });
    }
});

// DELETE /api/products/:id (Eliminar uno)
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        // Product.destroy({ where: { id } }): Elimina el producto filtrando por el campo `id`. Devuelve la cantidad de registros afectados por la eliminación.
        const resultado = await Pizza.destroy({ where: { id: id } });
        if (resultado > 0) {
            res.status(200).json({ message: 'Pizza eliminada exitosamente' });
        } else {
            res.status(404).json({ message: 'Pizza no encontrada para eliminar' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar pizza', error: error.message });
    }
});

export default router;