"use client";

import { useState } from "react";

export default function Menu() {
  const [cart, setCart] = useState([]);

  const menu = [
    { name: "Burger", price: 50 },
    { name: "Pizza", price: 120 },
    { name: "Rice", price: 40 }
  ];

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>🍔 Menu</h1>

      {menu.map((item, i) => (
        <div key={i} style={{ marginBottom: 10 }}>
          <h3>{item.name}</h3>
          <p>₵{item.price}</p>
          <button onClick={() => addToCart(item)}>Add</button>
        </div>
      ))}

      <hr />

      <h2>Cart: {cart.length}</h2>
    </div>
  );
}