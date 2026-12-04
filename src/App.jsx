import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import MyNavbar from './components/MyNavbar';
import HeroSection from './components/HeroSection';
import BrandLogos from './components/BrandLogos';
import ProductPage from './components/ProductPage';
import ContactUs from './components/ContactUs';
import MyFooter from './components/MyFooter';
import AboutUs from './components/AboutUs';
import { CartProvider } from './CartContext'; // Adjust the path according to your structure
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CheckoutPage from './components/Checkout';
import Home from './components/Home';

function App() {
  
  return (
    <CartProvider>
 
       
       <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path="/checkout" exact element={<CheckoutPage />} />
      </Routes>
   
        {/* </div> */}
    </CartProvider>
  );
}

export default App;
