import axios from 'axios'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import {addItem} from '../utils/cartSlice'





const RestaurantDetails = ()=>{

    const {id} = useParams()                  /**useParam provides with an object and not id*/
    let [foodItems, setFoodItems] = useState([])
     

    // We would need to initiate a hook in order to start 
    
    const dispatch = useDispatch()
    function handleAddItem(food){
        dispatch(addItem(food))           //This is the payload
    }


    async function calling(){
        console.log(id)
        const API = `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=21.99740&lng=79.00110&restaurantId=${id}&catalog_qa=undefined&submitAction=ENTER`
        let resp = await axios.get(API)
        console.log(resp.data.data.cards[5].groupedCard.cardGroupMap.REGULAR.cards)
        // console.log(resp.data.data.cards[5].groupedCard.cardGroupMap.REGULAR.cards[1].card.card.itemCards)
        setFoodItems(resp.data.data.cards[5].groupedCard.cardGroupMap.REGULAR.cards[1].card.card.itemCards)
    }
    useEffect(()=>{
        calling()
    }, [id])

    
    

    return (
        <div>
            <h1>RestaurantDetails </h1>
            {
                foodItems.map((food)=>{
                    return(
                        <div className='flex w-3/4 mx-auto mb-10 border-b-4 p-4'>
                            <div className='flex flex-col w-3/4'>
                                <h1>{food.card.info.name}</h1>
                                <h1>{food.card.info.price}</h1>
                                <h1>{food.card.info.category}</h1>
                            </div>
                            <img className='w-52 h-46 rounder-md border shadow-lg border-gray-100' src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/${food.card.info.imageId}`} alt="" />
                            <button className='border bg-green-400 h-8  relative top-16 right-5'
                            // OnClick ={()=> handleAddItem(food)}
                            onClick={()=> handleAddItem(food)}

                            >
                            Add +    
                            </button>
                        </div>
                        
                    )
                })
            }
        </div>
    )
}

export default RestaurantDetails