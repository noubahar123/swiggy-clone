import Footer from "./components/Footer"
import Body from "./components/Body"
import Header from "./components/Header"
import { Outlet } from "react-router-dom"
import RestaurantDetails from "./components/RestaurantDetails"
import appStore from "./utils/appStore"
import { Provider } from "react-redux"
// import Apicalling from "./components/Apicalling"




const App = ()=>{



  return (
      <Provider store={appStore}>
        <div>
          <Header />
          <Outlet />
          {/* We are chnaging to Outlet */}
          {/* <Body /> */}
          {/* <RestaurantDetails /> */}
          <Footer />
          {/* <Apicalling /> */}
        </div>
      </Provider>
  )

}

export default App