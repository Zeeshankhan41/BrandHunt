import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Navbar from './LandingPage/Navbar';
import ProductPage from './pages/ProductPages';
import About from './pages/About';
import Contact from './pages/ContactUs';
import Footer from './LandingPage/Footer';


const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
           <Route path="/about" element={<About />} />
          <Route path="/products/:slug" element={<ProductPage />} />
           <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer/>
    </Router>
  );
};

export default App;
