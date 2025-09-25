import React, { useEffect, useState } from "react";
import "./checkoutPage.css";

function CheckoutPage() {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart")) || [];
    } catch {
      return [];
    }
  });

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    alert("✅ Order placed successfully!");
    localStorage.removeItem("cart"); // clear cart after order
    setCart([]);
  };

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      {/* Cart Summary */}
      <div className="cart-summary">
        <h2>Your Items</h2>
        {cart.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="checkout-item">
              <img src={item.image} alt={item.name} width="80" />
              <div>
                <h3>{item.name}</h3>
                <p>Qty: {item.qty}</p>
                <p>Price: ₹{item.price * item.qty}</p>
              </div>
            </div>
          ))
        )}
        <h3 className="subtotal">Subtotal: ₹{subtotal}</h3>
      </div>

      {/* Shipping Form */}
      <div className="shipping-form">
        <h2>Shipping Information</h2>
        <form onSubmit={handlePlaceOrder}>
          <input type="text" placeholder="Full Name" required />
          <input type="text" placeholder="Address" required />
          <input type="text" placeholder="City" required />
          <input type="text" placeholder="Postal Code" required />
          <input type="tel" placeholder="Phone Number" required />

          <button type="submit">Place Order</button>
        </form>
      </div>
    </div>
  );
}

export default CheckoutPage;
