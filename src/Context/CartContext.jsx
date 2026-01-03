import { Component, createContext, useContext, useEffect, useState } from "react";
import axios from 'axios';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartValue, setCartValue] = useState(0);
  const getCartValue = async() => {
    try{
      const api = import.meta.env.VITE_REACT_SERVER ;
      const token = localStorage.getItem('token');
      const response = await axios.post(`${api}/home/cartvalue`, {token});
      if(response.data.success){
        setCartValue(response.data.message);
      }else{
        console.log(response.data.message);
        console.log("This error is coming from CartContext.jsx file");
      }
    }catch(err){
      console.log(err);
      console.log("This error is coming from cartContext.");
    }
  };

  useEffect(()=>{
    getCartValue();
  }, []);

  return (
    <CartContext.Provider value={{ cartValue, setCartValue }}>
      {children}
    </CartContext.Provider>
  );
}
