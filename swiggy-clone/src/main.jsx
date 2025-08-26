import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Offers from './components/Offers.jsx'
import Help from './components/Help.jsx'
import Cart from './components/Cart.jsx'
import Body from './components/Body.jsx'
import Error from './components/Error.jsx'
import RestaurantDetails from './components/RestaurantDetails.jsx'
import Clock from './components/Clock.jsx'
import Login from './components/Login.jsx'
import Signin from './components/Signin.jsx'


const appRouter = createBrowserRouter([
  {
    path:'/',
    element: <App />,
    errorElement: <Error />,
    children:[
      {
        path:'/',
        element: <Body />
      },

      {
        path:'/offers',
        element:<Offers />
      },

      {
        path:'/login',
        element:<Login />
      },

      {
        path:'/help',
        element:<Help />
      },

      {
        path: '/Cart',
        element: <Cart />
      },
      {
        path:'/restaurant/:id',
        element:<RestaurantDetails />
      },
      {
        path:'/clock',
        element: <Clock />
      },
      {
        path:'/signin',
        element:<Signin />
      }

    ]
  }


])


createRoot(document.getElementById('root')).render(
  
    <RouterProvider router={appRouter}></RouterProvider>

)
