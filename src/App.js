import Home from "./pages/home/Home";
import Shop from "./pages/shop/Shop";
import Games from "./pages/games/Games";
import Login from "./pages/login/Login";
import Profile from "./pages/profile/Profile";
import Register from "./pages/register/Register";
import {Route,Routes,Link} from 'react-router-dom'




function App() {
  return(
    <>

<Login/>


  <Routes>  
      

  <Route path='/Home' element={<Home/>}></Route>
  <Route path='/Login' element={<Login/>}></Route>
  <Route path='/Register' element={<Register/>}></Route>

   </Routes>
   
   </>
   )
}

export default App;