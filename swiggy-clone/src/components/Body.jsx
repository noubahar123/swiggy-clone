import { useEffect, useState } from "react"
import Apicalling from "./Apicalling"
import RestaurantCard from "./RestaurantCard"
import Search from './Search'


const Body = ()=>{
    
    let restDetails = Apicalling()
    let [restArray, setRestArray] = useState([])
    let [isClicked, setIsClicked] = useState(false)
    let [isClicked2, setIsClicked2] = useState(false)
    // console.log(restDetails)

    // We'll use useEffect as the restDetails have apicalling which is async function and takes time so it may be empty as the restDetails haven't updated yet
    useEffect(()=>{
        if(restDetails && restDetails.length){
            setRestArray(restDetails)
        }
    },[restDetails])
    
    // console.log(restArray)
    // setRestArray
    
    

    function filteredTopRestaurants(restDetails){
        let filteredRestaurantsArr = restDetails.filter((restaurants)=>restaurants.info.avgRating >= 4.4)
        // console.log(filteredRestaurantsArr, "Filtered Restaurants")   /**This is to check filtered restaurants */
        setRestArray(filteredRestaurantsArr)
        setIsClicked(true)
        setIsClicked2(false)
    }

    function resetRestaurants(){
        setRestArray(restDetails)
        setIsClicked2(true)
        setIsClicked(false)
    }


    return(
        <div>
            <h1>Restaurants with online food delivery</h1>
            <div className="flex">
                <button onClick={()=>filteredTopRestaurants(restDetails)} className={isClicked?"bg-emerald-400 wrap border bold w-1/12 ml-20":"wrap border bold w-1/12 ml-20"}> Ratings++</button>
                <button onClick={resetRestaurants} className={isClicked2?"bg-emerald-400 wrap border bold w-1/12 ml-20":"wrap border bold w-1/12 ml-20"}>Reset</button>
                <div className="mx-18">
                    <Search allRestaurants={restArray} setAllRestaurants={setRestArray}/>
                </div>
            </div>

            <div className="flex flex-wrap w-10/12 m-auto ">
                <RestaurantCard restaurantArray={restArray}/>
                
                {/* <RestaurantCard />    /*It was a try to get through individual array 
                <RestaurantCard />
                <RestaurantCard />
                <RestaurantCard />
                <RestaurantCard /> */}
            </div>

        </div>
    )
}

export default Body