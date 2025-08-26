import RestaurantModel from "./models/Restaurant.model.js"


const dummyArr = [
  {
    "name": "Camparan Handi 2",
    "imgURL": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/xph0vf5pvbxjf8xchwjk",
    "cuisines": "North Indian",
    "deliveryTime": "40-45 mins",
    "rating": "4.6"
  },
  {
    "name": "Tasty Talks 2",
    "imgURL": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2025/2/16/7cbbb087-5eb9-4464-bce2-8e8a392d19a2_1046102.jpg",
    "cuisines": "Chinese",
    "deliveryTime": "45-50 mins",
  },
  {
    "name": "Indian Coffee House 2",
    "imgURL": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/2469fa88ee9b0b5d1366ba88f2a7fa7f",
    "cuisines": "Coffee",
    "deliveryTime": "35-40 mins",
  }
]


export async function seedDB(){
    await RestaurantModel.insertMany(dummyArr)
    console.log("DB seeded")
}