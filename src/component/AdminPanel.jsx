import React, { useState, useEffect } from "react";
import './adminPanel.css'
import { Link, useNavigate } from "react-router-dom";


function AdminPanel() {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: "", price: "", image: "" });
const navigate = useNavigate();
  // Load saved products
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(stored);
  }, []);

  // Save whenever products change
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const addProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price || !newProduct.image) return;
    setProducts([...products, { ...newProduct, id: Date.now() }]);
    setNewProduct({ name: "", price: "", image: "" });
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="admin-panel">
      <h1>Admin Panel</h1>

      {/* Add Product Form */}
      <form onSubmit={addProduct} className="add-product-form">
        <input
          type="text"
          placeholder="Product Name"
          value={newProduct.name}
          onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price"
          value={newProduct.price}
          onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
        />
        <input
          type="text"
          placeholder="Image URL"
          value={newProduct.image}
          onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
        />
        <button type="submit">Add Product</button>
      </form>

      {/* Product List */}
      <div className="product-list">
        <h2>Manage Products</h2>
        {products.map((product) => (
          <div key={product.id} className="admin-product-card">
            <img src={product.image} alt={product.name} />
            <div>
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
            </div>
            <button onClick={() => deleteProduct(product.id)}>Delete</button>
            
          </div>
          
        ))}
      </div>
      <button ><Link to='/'>Home Page</Link></button>
    </div>
  );
}

export default AdminPanel;
