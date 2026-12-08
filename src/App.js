import React, { useState } from 'react';
import Nav from "./components/Nav.jsx";
import "./index.css";
import Footer from './components/Footer.jsx';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Books from './pages/Books.jsx';
import { books } from './data.js';
import BookInfo from './pages/BookInfo.jsx';
import Cart from './pages/Cart.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';


function App() {
 const [cart, setCart] = useState([])
 

 function addToCart(book){
  const dupeItem = cart.find(item => +item.id === +book.id)
  console.log("add to cart")
  if(!dupeItem){setCart([...cart, {...book, quantity: 1 }])}
  else{setCart(cart.map(item => +item.id === +dupeItem.id ? {...item, quantity: item.quantity + 1} : item))}
 }

 function changeQuantity(book, quantity){
setCart(cart.map(item => +item.id === +book.id ? {...item, quantity: +quantity} : item))
 }

 function removeBook(book){
 setCart(cart.filter(item => +item.id !== +book.id))
 }

  return (
    <Router scrollToTop={ ScrollToTop }>
      <div className="App">
        <Nav cart={ cart }/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Books books={ books } />} />
          <Route path="/books/:id" element={<BookInfo books={ books } addToCart={ addToCart } cart={ cart }/>} />
          <Route path="/cart" element={<Cart cart={ cart } changeQuantity={ changeQuantity } removeBook={ removeBook } />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
