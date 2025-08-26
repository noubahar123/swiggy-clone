import axios from 'axios'
import { useEffect, useState } from 'react'

const Apicalling = ()=>{
    let [allRestaurantArr, setAllRestaurantArr] = useState([])
    const API = "https://www.swiggy.com/mapi/restaurants/list/v5?offset=0&is-seo-homepage-enabled=true&lat=21.99740&lng=79.00110&carousel=true&third_party_vendor=1"
    
    useEffect(()=>{
        async function calling(){
            let resp = await axios.get(API)
            // Console for checking API
            // console.log(resp.data.data.cards[4].card.card.gridElements.infoWithStyle.restaurants, "API Data")
            setAllRestaurantArr(resp.data.data.cards[4].card.card.gridElements.infoWithStyle.restaurants)
            // console.log(allRestaurantArr, "All restaurants")
            
        }
        calling()
    }, [])

    
    return allRestaurantArr
}

export default Apicalling