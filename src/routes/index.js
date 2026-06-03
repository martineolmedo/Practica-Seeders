import { Router } from 'express';
import pizzaRoute from './pizzaRoute.js'
import opcionRoute from './opcionRoute.js'
// ... aqui importaríamos routers de otros modelos

/*
Indexaremos todos los routers individuales en uno global y declararemos el url estático donde se ubicará cada uno.
*/
const router = Router();

router.use('/pizzas', pizzaRoute)
router.use('/opciones', opcionRoute)

export default router;