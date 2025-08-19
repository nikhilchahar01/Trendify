import React, { useContext, useState } from "react";
import { ShopContext } from "../Context/ShopContext";
import { useParams } from "react-router-dom";
import Breadcrums from "../Components/Breadcrums/Breadcrums";
import './css/Product.css';

const Product = () => {
  const { allProducts, addToCart } = useContext(ShopContext);
  const { productId } = useParams();
  const [selectedSize, setSelectedSize] = useState(""); 

  const product = allProducts.find((e) => e.id === Number(productId));

  if (!product) {
    return <p>Product not found.</p>;
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size before adding to cart.");
      return;
    }
    addToCart(product.id);
    alert(`Added ${product.name} (Size: ${selectedSize}) to cart!`);
  };

  return (
    <div className="product-page">
      <Breadcrums product={product} />

      <div className="product-container">
        <div className="product-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-details">
          <h2>{product.name}</h2>
          <p className="product-category">Category: {product.category}</p>
          <p className="product-price">Price: ₹{product.new_price}</p>

          <p className="product-description">
            {product.description || 
              "Our product is high-quality, stylish, and perfect for everyday use. It’s durable, lightweight, and easy to maintain. Upgrade your experience with premium comfort and design."}
          </p>

          <div className="product-size">
            <label htmlFor="size">Select Size:</label>
            <select
              id="size"
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
            >
              <option value="">-- Select --</option>
              <option value="S">Small (S)</option>
              <option value="M">Medium (M)</option>
              <option value="L">Large (L)</option>
              <option value="XL">Extra Large (XL)</option>
            </select>
          </div>

          <button className="add-to-cart-btn" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;
