import React, { useState } from "react";
import "./Products.css";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";

function Products() {
  const { addToCart } = useCart();
  const [flippedCard, setFlippedCard] = useState(null);

  const handleFlip = (id) => {
    setFlippedCard(flippedCard === id ? null : id);
  };

  return (
    <div className="products">
      {products.map((p, index) => (
        <motion.div
          key={p.id}
          className="flip-card"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.15, duration: 0.6 }}
          whileHover={{ scale: 1.02 }}
        >
          <div
            className={`flip-inner ${flippedCard === p.id ? "flipped" : ""}`}
          >
            {/* FRONT SIDE */}
            <div className="flip-front card">
              <img src={p.image} alt={p.name} />
              <h3>{p.name}</h3>
              <p className="price">Rs {p.price}</p>
              <div className="btn-container">
                <button onClick={() => addToCart(p)}>Add to Cart</button>
                <button
                  className="details-btn"
                  onClick={() => handleFlip(p.id)}
                >
                  View Details
                </button>
              </div>
            </div>

            {/* BACK SIDE */}
            <div className="flip-back card">
              <h3>{p.name}</h3>
              <p className="modal-price">Rs {p.price}</p>
              <p className="desc-full">{p.description}</p>
              <div className="btn-container">
                <button onClick={() => addToCart(p)}>Add to Cart</button>
                <button className="close-btn" onClick={() => handleFlip(p.id)}>
                  Back
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default Products;
