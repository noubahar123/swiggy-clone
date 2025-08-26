import {configureStore} from '@reduxjs/toolkit'
import cartReducer from './cartSlice'

const appStore = configureStore({
    reducer: {
        cart:cartReducer,            //here we use the Slice reducer 
    },                                       
})

export default appStore