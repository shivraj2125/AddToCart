import React, { useState } from "react";
import "./App.css";
const products = [
  {
    id: 1,
    name: "I phone 14",
    price: 50000,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTP-lDVdExg7kRjxFlXfI9JtkTybD61KXTkCw&s",
  },

  {
    id: 2,
    name: "iphone 15 pro",
    price: 250000,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmMD6tnP0jtonA6Emrh84oEKStuxczgWFhHw&s",
  },

  {
    id: 3,
    name: "macBook",
    price: 250000,
    image:
      "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRpmn8qjuvoM0_l8QcXGdjNeNarGfEONRW4q45WihwgMu10VR5uoaXH0DKApie9FDH9fwJfCTDffBHPRvkXE5aOR2OxlYrwOPlh8gKs2Pw6tV_lH5St3BDLDx6jsbMc6MK6LIDGJg&usqp=CAc",
  },
];

export default function App() {
  let [cart,setCart] = useState([]);


const addToCart = (product)=>{
  const existing = cart.find (item=> item.id === product.id);
  if(existing){
    const updateCart = cart.map(item=>
      item.id === product.id ? {...item,qty:item.qty + 1}:item
    );
    setCart (updateCart);
  }
  else{
    setCart([...cart,{...product,qty:1}])
  }
};

const removeOneCart = (product)=> {
  const existing = cart.find(item => item.id === product.id);
  if (existing.qty === 1) {
    setCart(cart.filter(item => item.id !== product.id));
  } else {
    const updateCart = cart.map(item =>
      item.id === product.id ? { ...item, qty: item.qty - 1 } : item
    );
    setCart(updateCart);
  }
};
  const removeAllCart =(productId) =>{
    setCart (cart.filter(item=> item.id !== productId));
  } 

  const getTotal= ()=>{
    return cart.reduce((total,item) => total + item.price * item.qty,0);
  }



  return (
    <>
      <h1>Add To Cart</h1>
      <div className="container">
        <h2>products</h2>
        <div className="products">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />

              <div>
                <h3>{product.name}</h3>
                <p>price: $ {product.price}</p>
                <button onClick={()=>addToCart(product)}>Add to cart </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <h2> 🛒Cart</h2>
      {cart.length === 0 ? (
        <p className="empty-cart"> cart is empty</p>
      ) : (
        <div className="cart">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <span>
                {item.name} - ${item.price} *{item.qty}
              </span>
              <div className="cart-buttons">
                <button onClick={()=>addToCart(item)}>+</button>
                <button onClick={()=>removeOneCart(item)}>-</button>
                <button  onClick={()=>removeAllCart(item.id)}>X</button>
              </div>
            </div>
          ))
          }
          <h3 className="h3">Total: $ {getTotal()}</h3>
        </div>
      )}
    </>
  );
}
