import { useState } from 'react'
import './App.css'
import SignupPage from './component/signupPage'
import LoginPage from './component/loginPage'
import LandingPage from './component/landingPage'
import CartPage from './component/CartPage'
import CheckoutPage from './component/CheckoutPage'
import WishlistPage from './component/WishlistPage'
import AdminPanel from './component/AdminPanel'
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
function App() {

  const [count, setCount] = useState(0)

  return (
   <Router>
    <Routes>
      <Route path='/signup' element={<SignupPage />} />
      <Route path='/login' element={<LoginPage />} />
      <Route path='/' element={<LandingPage />} />
      <Route path='/cart' element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/wishlist" element={<WishlistPage />} />
      <Route path="/AdminPanel" element={<AdminPanel />} />


      </Routes>
    </Router>  
  )
}

export default App
