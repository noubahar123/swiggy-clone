import { Link } from "react-router-dom"

const RestaurantCard = ({restaurantArray}) =>{


    return(
        restaurantArray.map(((restDetails)=>{
            return(
                <Link to={`restaurant/${restDetails.info.id}`}>
                    <div key={restDetails.info.id} className="m-8">
                        <img className="w-58 h-42 rounded-2xl" src= {`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_366/${restDetails.info.cloudinaryImageId}`} alt="" />
                        <h1 className="font-bold">{restDetails.info.name}</h1>
                        <span className="font-bold">{restDetails.info.avgRating}</span>
                        <span className="font-bold mx-2">{restDetails.info.sla.slaString}</span>
                        <p>{restDetails.info.cuisines[0]}</p>
                        <p>{restDetails.info.areaName}</p>
                    </div>
                </Link>

            )
        }))

    )

}

export default RestaurantCard