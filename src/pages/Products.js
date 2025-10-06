// src/pages/Products.js
import React, { useState } from "react";
import "./Products.css";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";

function Products() {
  const { addToCart } = useCart();
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="products">
      {products.map((p, index) => (
        <motion.div
          key={p.id}
          className="card"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.15, duration: 0.6, type: "spring" }}
          whileHover={{ scale: 1.05 }}
        >
          <img src={p.image} alt={p.name} />
          <h3>{p.name}</h3>
          <p className="price">Rs {p.price}</p>
          <p className="desc">{p.description}</p>
          <div className="btn-container">
            <button onClick={() => addToCart(p)}>Add to Cart</button>
            <button
              className="details-btn"
              onClick={() => setSelectedProduct(p)}
            >
              View Details
            </button>
          </div>
        </motion.div>
      ))}

      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <motion.div
            className="modal"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            onClick={(e) => e.stopPropagation()}
          >
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <h2>{selectedProduct.name}</h2>
            <p className="modal-price">Rs {selectedProduct.price}</p>
            <p>{selectedProduct.description}</p>
            <button onClick={() => addToCart(selectedProduct)}>
              Add to Cart
            </button>
            <button
              className="close-btn"
              onClick={() => setSelectedProduct(null)}
            >
              Close
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default Products;
