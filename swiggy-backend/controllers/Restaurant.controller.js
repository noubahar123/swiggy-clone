import RestaurantModel from "../models/Restaurant.model.js"


export async function createRestaurant(req, res){
    try{
        // console.log(req.headers, "headers")
        let {name,imgURL,cuisines,deliveryTime} = req.body
        const newRest = await RestaurantModel.create({name,imgURL,cuisines,deliveryTime})
        return res.status(201).json(newRest)

    }

    catch(err){
        return res.status(500).json({message: err.message})
    }
}   

export async function findRestaurant(req, res){
    try{
        const allRestaurants = await RestaurantModel.find()
        if(!allRestaurants){
            return res.status(404).json({message: "Restaurants are not available"})
        }
        return res.status(200).json(allRestaurants)
    }
    catch(err){
        return res.status(500).json({message: err.message})
    }
}

export async function updateRestaurant(req, res){
    try{
        let {id} = req.params
        let updateRestaurant = await RestaurantModel.findByIdAndUpdate(id, req.body, {new:true})  //New helps to update it instantly 
        return res.status(200).json(updateRestaurant)
    }
    catch(err){
        return res.status(500).json({message:err.message})
    }
}

export async function deleteRestaurant(req,res){
    try{
        let {id} = req.params
        let deletedRestaurant = await RestaurantModel.findByIdAndDelete(id, req.body, {new:true})
        return res.status(200).json(deletedRestaurant)

    } 
    catch(err){
        return res.status(500).json({message:err.message})
    }
}