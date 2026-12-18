
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import About from './Components/About';
import Contact from './Components/Contacts';
import Product from './Components/Products';
import ErrorPage from './Components/ErrorPage';
import Footer from './Components/Footer';
import DisplayProducts from './Components/DisplayProducts';
import { useEffect, useState } from 'react';
import Cart1 from './Components/Cart1';
import FallBackComponent from './Components/FallBackComponent';
import {ErrorBoundary} from 'react-error-boundary';


function App() {
  const [cart,setCart]=useState(()=>{
    return JSON.parse(localStorage.getItem('cart'))||[];
  });

  useEffect(()=>{
    localStorage.setItem('cart',JSON.stringify(cart));
  },[cart])


  return (
    <>
    <BrowserRouter>
    <Navbar cart={cart}/>

    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/product" element={<Product />}>
            <Route index element={<ErrorBoundary fallback={<FallBackComponent/>}><DisplayProducts cart={cart} setCart={setCart}/></ErrorBoundary>} />
            <Route path=":categoryname" element={<ErrorBoundary fallback={<FallBackComponent/>}>
              <DisplayProducts cart={cart} setCart={setCart}/>
            </ErrorBoundary>} />
        </Route>
        <Route path="/contacts" element={<Contact />} />
        <Route path="/cart" element={<Cart1 cart={cart} setCart={setCart} />}/>



        <Route path="*" element={<ErrorPage />} />
      
        
    </Routes>

    <Footer />
</BrowserRouter>
    </>
  )
}

export default App
