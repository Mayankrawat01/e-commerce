import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./landingPage.css";
import image from "../component/image/image.png";
import image1 from "../component/image/image1.png";
import image3 from "../component/image/image3.png";
import img from "../component/image/img.png";


function LandingPage() {
  const navigate = useNavigate();

  const defaultProducts = [
    { id: 1, name: "Cool T-Shirt", price: 499, image: image },
    { id: 2, name: "Oversized T-shirt", price: 799, image: image1 },
    { id: 3, name: "oversized Tee", price: 1299, image: image3 },
    { id: 4, name: "Oversized T-hsirt", price: 1999, image: img },
  ];

  const [products, setProducts] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("products"));
      return stored && stored.length > 0 ? stored : defaultProducts;
    } catch (error) {
      console.error("Error loading products:", error);
      return defaultProducts;
    }
  });

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart")) || [];
    } catch (error) {
      console.error("Error loading cart:", error);
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("wishlist")) || [];
    } catch (error) {
      console.error("Error loading wishlist:", error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
    } catch (error) {
      console.error("Error saving cart:", error);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
    } catch (error) {
      console.error("Error saving wishlist:", error);
    }
  }, [wishlist]);

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const handleBuyNow = (product) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    navigate("/cart");
  };

  const handleAddToWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev;
      }
      return [...prev, product];
    });
  };

  const [search, setSearch] = useState("");
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="landing-page">
      <nav className="navbar">
        <h2 className="logo">MyShop</h2>
        <ul className="nav-links">
          <li><Link to="/home">Home</Link></li>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/cart">Cart ({cartCount})</Link></li>
          <li><Link to="/wishlist">Wishlist ({wishlist.length})</Link></li>
          <li><Link to="/AdminPanel">AdminPanel</Link></li>
        </ul>
      </nav>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search for products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <header className="hero">
        <h1>Welcome to MyShop</h1>
        <p>Find the best products at amazing prices</p>
      </header>

              {/* <button className="hiii">hello</button> */}

      <div className="product-grid">
        {filteredProducts.length === 0 ? (
          <p>No products found.</p>
        ) : (
          filteredProducts.map((item) => (
            <div className="product-card" key={item.id}>
              <img src={item.image} alt={item.name} width="150" />
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
              <button onClick={() => handleBuyNow(item)}>Buy Now</button>
              <button onClick={() => handleAddToCart(item)}>Add to Cart</button>
              <button onClick={() => handleAddToWishlist(item)}>Wishlist</button>
            </div>
          ))
        )}
      </div>

      <footer className="footer">
        <p>© 2025 MyShop | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default LandingPage;