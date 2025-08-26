import { useDispatch, useSelector } from "react-redux"
import {clearItem} from '../utils/cartSlice'

const Cart = () =>{

    const cartItems = useSelector((store)=>store.cart.items)
    
    const dispatch = useDispatch()
    function handleClearCart(){
        dispatch(clearItem())
    }

    return(

        
        <div >

                <h1 className="text-center font-bold text-3xl m-4 p-4">My Cart</h1>
            <div className="flex justify-center m-4 p-4">
                
                <button className="rounder p-2 m-2 border" onClick={handleClearCart}>Clear Cart</button>
            </div>
            

            {
                cartItems.map((food)=>{
                    return(
                        <div className='flex w-3/4 mx-auto mb-10 border-b-4 p-4'>
                            <div className='flex flex-col w-3/4'>
                                <h1>{food.card.info.name}</h1>
                                <h1>{food.card.info.price}</h1>
                                <h1>{food.card.info.category}</h1>
                            </div>
                            <img className='w-52 h-46 rounder-md border shadow-lg border-gray-100' src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/${food.card.info.imageId}`} alt="" />
                            {/* <button className='border bg-green-400 h-8  relative top-16 right-5'
                            // OnClick ={()=> handleAddItem(food)}
                            onClick={()=> handleAddItem(food)}

                            >
                            Add +    
                            </button> */}
                        </div>
                        
                    )}
                )
                        
            }

            
        </div>
    )
}

export default Cart