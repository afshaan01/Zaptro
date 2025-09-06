import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Products from './pages/Products'
import About from './pages/About'
import Cart from './pages/Cart'
import Navbar from './components/Navbar'
import axios from 'axios'
import Footer from './components/Footer'
import SingleProduct from './pages/SingleProduct'
import CategoryProduct from './pages/CategoryProduct'
import { useCart } from './context/CartContext'
import ProtectedRoute from './components/ProtectedRoute'

const App = () => {


// const getLocation = () => {
//   if (!navigator.geolocation) {
//     console.log("❌ Geolocation is not supported by your browser.");
//     return;
//   }

//   navigator.geolocation.getCurrentPosition(
//     (position) => {
//       const { latitude, longitude } = position.coords;
//       console.log("✅ Latitude:", latitude, "Longitude:", longitude);
//     },
//     (error) => {
//       console.error("❌ Geolocation Error:", error.message);
//     }
//   );
// };

// useEffect(() => {
//   getLocation();
// }, []);




const [location,setLocation] = useState()
 const [openDropdown, setOpenDropdown] = useState(false)
 const {cartItem,setCartItem} = useCart()






  const getLocation = async ()=>{
    navigator.geolocation.getCurrentPosition(async pos =>{
      const {latitude, longitude} = pos.coords
      console.log(latitude,longitude);

      const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
      try {
        const location = await axios.get(url)
        // console.log(location)
        const exactLocation=location.data.address
        setLocation(exactLocation)
        setOpenDropdown(false)
        console.log(exactLocation);

      }catch (error){
        console.log(error)
      }
    })
  }

  useEffect(()=>{
    getLocation()
  },[])

// ✅ 1. Load from localStorage on first mount ONLY (no matter login or not)
useEffect(() => {
  const storedCart = localStorage.getItem('cartItem');
  if (storedCart) {
    setCartItem(JSON.parse(storedCart));
  }
}, []);

// ✅ 2. Save to localStorage whenever cartItem changes
useEffect(() => {
  if (cartItem.length > 0) {
    localStorage.setItem('cartItem', JSON.stringify(cartItem));
  }
}, [cartItem]);

// 🚫 DON'T clear cartItem on login











//Load cart from Local Storage on initial render

// useEffect(()=>{
//  const storedCart = localStorage.getItem('cartItem')
//  if(storedCart){
//   setCartItem(JSON.parse(storedCart))
//  }
// },[])

//save cart to local storage
// useEffect(()=>{
//    localStorage.setItem('cartItem' , JSON.stringify(cartItem)) 
// },[cartItem])


  return (
   <BrowserRouter>
    <Navbar location={location} getLocation={getLocation} openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} />
      <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/products' element={<Products />}></Route>
          <Route path='/products/:id' element={<SingleProduct />}></Route>
          <Route path='/category/:category' element={<CategoryProduct />}></Route>
          <Route path='/about' element={<About />}></Route>
          <Route path='/contact' element={<Contact />}></Route>
          <Route path='/cart' element={<ProtectedRoute>
            <Cart location={location} getLocation={getLocation} />

          </ProtectedRoute>}></Route>

      </Routes>
    <Footer />
   

   
   </BrowserRouter>
  )
}

export default App
