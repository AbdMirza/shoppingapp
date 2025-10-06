// src/pages/Cart.js
import React from "react";
import "./Cart.css";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, updateQty, removeFromCart, getTotal, clearCart } = useCart();

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div className="cart-item-details">
                <h4>{item.name}</h4>
                <p>Rs {item.price}</p>
                <div className="cart-quantity">
                  <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
                  <input
                    type="number"
                    value={item.qty}
                    min="1"
                    onChange={(e) => updateQty(item.id, Number(e.target.value))}
                  />
                  <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            </div>
          ))}

          <div className="cart-total">Total: Rs {getTotal()}</div>
          <button className="checkout-btn" onClick={() => { alert("Checkout demo"); clearCart(); }}>
            Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
