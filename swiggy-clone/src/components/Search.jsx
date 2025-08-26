// Basically we have imported allRe.. & setAllRe.. where we'll filter needed restaurants from search and then setAllRes.. so it reflects in the UI

const Search = ({allRestaurants, setAllRestaurants}) =>{
    function handleSearch(searchText){
        // console.log(searchText, "Search Text")
        // console.log(allRestaurants)
        let searchedRestaurants = allRestaurants.filter((restaurant)=> restaurant.info.name.toLowerCase().includes(searchText.toLowerCase()))
        // console.log(searchedRestaurants, "Searched Restaurants")
        
        setAllRestaurants(searchedRestaurants)

    }
    

    return(
        <div>
            <input className ="border w-48 " onChange={(e)=>handleSearch(e.target.value)} type="text" placeholder="Search Restaurants Here"/>
        
        </div>
    )
}

export default Search