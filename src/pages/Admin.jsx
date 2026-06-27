import { useState, useRef } from "react";

function Admin() {
  const inputRef = useRef();

  const [products, setProducts] = useState([
    { id: 1, name: "Premium Shirt", price: 1999 },
    { id: 2, name: "Sneakers", price: 3499 },
  ]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const addProduct = () => {
    if (!name || !price) {
      inputRef.current.focus();
      return;
    }

    const newProduct = {
      id: Date.now(),
      name,
      price,
    };

    setProducts([...products, newProduct]);

    setName("");
    setPrice("");

    inputRef.current.focus();
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((item) => item.id !== id));
  };

  return (
    <div className="container">
      <h1>Admin Panel</h1>

      <input
        ref={inputRef}
        type="text"
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button onClick={addProduct}>Add Product</button>

      <hr />

      {products.map((product) => (
        <div
          key={product.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "10px",
            borderBottom: "1px solid #ccc",
          }}
        >
          <div>
            <strong>{product.name}</strong> - ₹{product.price}
          </div>

          <button onClick={() => deleteProduct(product.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Admin;