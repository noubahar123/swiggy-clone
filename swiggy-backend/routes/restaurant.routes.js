import { createRestaurant, deleteRestaurant, findRestaurant, updateRestaurant } from "../controllers/Restaurant.controller.js";
import {verifyToken} from '../middlewares/verifytoken.js'

export function restRoutes(app){
    app.post('/api/restaurants', verifyToken, createRestaurant)
    app.get('/api/restaurants', findRestaurant)
    app.put('/api/restaurants/:id', updateRestaurant)
    app.delete('/api/restaurants/:id', deleteRestaurant)
}
