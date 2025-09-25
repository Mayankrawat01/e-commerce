
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./landingPage.css";
import image from "../component/image/image.png";

function LandingPage() {
  const navigate = useNavigate();

  // ✅ Load products from localStorage (or fallback to default)
  const defaultProducts = [
  { id: 1, name: "Cool T-Shirt", price: 499, image: image },
  { id: 2, name: "Casual Shirt", price: 799, image: image },
  { id: 3, name: "Jeans", price: 1299, image: image },
  { id: 4, name: "Sneakers", price: 1999, image: image },
];

const [products, setProducts] = useState(() => {
  try {
    const stored = JSON.parse(localStorage.getItem("products"));
    return stored && stored.length > 0 ? stored : defaultProducts;
  } catch {
    return defaultProducts;
  }
});

  // ✅ Keep products updated if Admin adds/deletes
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(stored.length > 0 ? stored : products);
  }, []);

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart")) || [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("wishlist")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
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

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  // ✅ Search state
  const [search, setSearch] = useState("");

  // ✅ Filter products based on search
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  // ✅ Add to Wishlist
  const handleAddToWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev; // don't duplicate
      }
      return [...prev, product];
    });
  };

  return (
    <div className="landing-page">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">MyShop</h2>
        <ul className="nav-links">
          <li><Link to="/home">Home</Link></li>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/signup">Signup</Link></li>
          <li><Link to="/cart">Cart ({cartCount})</Link></li>
          <li><Link to="/wishlist">Wishlist ({wishlist.length})</Link></li>  
          <li><Link to='/AdminPanel'>AdminPanel</Link></li> 
        </ul>
      </nav>

      {/* ✅ Search bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search for products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Hero Section */}
      <header className="hero">
        <h1>Welcome to MyShop</h1>
        <p>Find the best products at amazing prices</p>
      </header>

      {/* ✅ Show filtered products */}
      {filteredProducts.map((item) => (
        <div className="product-card" key={item.id}>
          <img src={item.image} alt={item.name} width="150" />
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>
          <button onClick={() => handleBuyNow(item)}>Buy Now</button>
          <button onClick={() => handleAddToCart(item)}>Add to Cart</button>
          <button onClick={() => handleAddToWishlist(item)}>Wishlist</button>
        </div>
      ))}

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 MyShop | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default LandingPage;
