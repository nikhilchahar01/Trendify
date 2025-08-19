import React, { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import "./css/Cart.css"; // Adjust path if needed

const Cart = () => {
  const {
    cartItems,
    allProducts,
    addToCart,
    removeFromCart,
    clearCart,
  } = useContext(ShopContext);

  const totalAmount = Object.entries(cartItems).reduce((total, [id, qty]) => {
    const product = allProducts.find((p) => p.id === Number(id));
    if (!product) return total;
    return total + product.new_price * qty;
  }, 0);

  const handleCheckout = () => {
    alert("Thank you for shopping with us!");
    clearCart();
  };

  return (
    <div className="cart">
      <h2>Your Cart</h2>

      {Object.keys(cartItems).length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="cart-items">
          {Object.entries(cartItems).map(([id, qty]) => {
            const product = allProducts.find((p) => p.id === Number(id));
            if (!product) return null;

            return (
              <div key={id} className="cart-item">
                <img src={product.image} alt={product.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <h4>{product.name}</h4>
                  <p>Price: ${product.new_price}</p>
                  <p>Quantity: {qty}</p>
                  <div className="cart-buttons">
                    <button onClick={() => addToCart(product.id)}>+</button>
                    <button
                      onClick={() => removeFromCart(product.id)}
                      disabled={qty <= 1}
                    >
                      -
                    </button>
                  </div>
                  <p>Item Total: ${product.new_price * qty}</p>
                </div>
              </div>
            );
          })}

          <h3>Total Amount: ${totalAmount}</h3>

          <div className="cart-actions">
            <button className="checkout-button" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
            <button className="clear-button" onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
