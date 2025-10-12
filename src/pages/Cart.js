// src/pages/Cart.js
import React from "react";
import "./Cart.css";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, updateQty, removeFromCart, getTotal, clearCart } = useCart();

  return (
    <div className="cart-page">
      <h2 className="cart-title">🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p className="empty-cart">No items in cart.</p>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="cart-info">
                  <h4>{item.name}</h4>
                  <p className="price">Rs {item.price}</p>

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

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Total: <span>Rs {getTotal()}</span></h3>
            <button
              className="checkout-btn"
              onClick={() => {
                alert("Checkout demo complete!");
                clearCart();
              }}
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
