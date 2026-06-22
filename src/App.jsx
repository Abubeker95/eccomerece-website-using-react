import axios from 'axios';
import { Routes, Route } from 'react-router';
import { useState, useEffect } from 'react';
import {HomePage} from './Pages/home/HomePage';
import {Orders} from './Pages/orders/Orders'
import './App.css'
import { CheckoutPage } from './Pages/checkout/CheckoutPage';
import { TrackingPage } from './Pages/TrackingPage';
import { NotFound } from './Pages/notfound';


function App() {
  const [cart, setCart]=useState([]);
  const loadCart= async ()=>{
  const response= await axios.get('/api/cart-items?expand=product');
  setCart(response.data);
}
useEffect(()=>{

    loadCart()
},[]);
  return (
    <>
    <Routes>
<Route index element={<HomePage cart={cart} loadCart={loadCart}/>} />



<Route path="checkout" element={<CheckoutPage cart={cart} loadCart={loadCart}/>}/>

<Route path="orders" element={<Orders cart={cart} />}/>
<Route path="tracking" element={<TrackingPage />}/>
    <Route path="*" element={<NotFound cart={cart}/>} />

    </Routes>
    
    </>
  )
}

export default App
