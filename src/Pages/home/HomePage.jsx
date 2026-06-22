import axios from 'axios'
import {useEffect, useState} from 'react'
import '../../Components/header.css';
import './HomePage.css';
import {Headers} from '../../Components/Headers'
import { ProductsGrid } from './ProductsGrid';
export function HomePage({cart, loadCart}){
 const [products, setProducts]=useState([]);

 useEffect(()=>{
const getHomeData=async()=>{
  const response= await axios.get('/api/products');
  setProducts(response.data)
};
getHomeData();
 },[])

  return(
    <>
    <title>Ecommerce</title>
       <Headers cart={cart}/>
        <div className="home-page">
             <ProductsGrid products={products} loadCart={loadCart}/>
        </div>


    </>
   
  );
}

export default HomePage;