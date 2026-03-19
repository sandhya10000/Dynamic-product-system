import React, { useEffect, useState } from "react";
import axios from "axios";
import DynamicForm from "../components/DynamicForm";

export default function AddProduct() {
  const [categories, setCategories] = useState([]);
  const [attributes, setAttributes] = useState([]);
  const [formData, setFormData] = useState({});
  const [categoryId, setCategoryId] = useState("");
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/categories")
      .then((res) => setCategories(res.data))
      .catch((err) => console.log(err));
  }, []);

  const getCategoryAttributes = async (id) => {
    const res = await axios.get(`http://localhost:5000/api/categories/${id}`);
    setAttributes(res.data.attributes || []);
  };

  const submitProduct = async () => {
    await axios.post("http://localhost:5000/api/products", {
      name,
      price,
      categoryId,
      attributes: formData,
    });

    alert(" Product Added Successfully");
    setFormData({});
    setName("");
    setPrice("");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}> Add New Product</h2>

        {/* Product Name */}
        <input
          style={styles.input}
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Price */}
        <input
          style={styles.input}
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        {/* Category Dropdown */}
        <select
          style={styles.input}
          value={categoryId}
          onChange={(e) => {
            setCategoryId(e.target.value);
            setFormData({});
            getCategoryAttributes(e.target.value);
          }}
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>

        {/* Dynamic Form */}
        <div style={{ marginTop: "15px" }}>
          <DynamicForm
            attributes={attributes}
            setFormData={setFormData}
            formData={formData}
          />
        </div>

        {/* Button */}
        <button style={styles.button} onClick={submitProduct}>
          Add Product
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #667eea, #764ba2)",
  },
  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    width: "400px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "#667eea",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer",
  },
};
