import mongoose, { Mongoose } from "mongoose";

const restSchema = new mongoose.Schema({
    name: String,
    imgURL: String,
    rating: String,
    cuisines: String,
    deliveryTime: String,
})  

const RestaurantModel = mongoose.model('Restaurants', restSchema)

export default RestaurantModel