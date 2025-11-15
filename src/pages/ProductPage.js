import React, { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";

function ProductPage() {
    // get product id from the URL
  const { id } = useParams();
  // store product data
  const [product, setProduct] = useState(null);
  // store price input value
  const [price, setPrice] = useState("");
  // message to show after updating or deleting
  const [message, setMessage] = useState("");
  const priceInputRef = useRef(null);

  // load one product when page loads
  useEffect(() => {
    fetch("http://localhost:3001/products/" + id)
      .then((response) => response.json())
      .then((data) => {
        setProduct(data);
        setPrice(data.price);
      })
      .catch((error) => {
        console.log("Error fetching product:", error);
      });
  }, [id]);

  // focus the price input when product loads
  useEffect(() => {
    if (priceInputRef.current) {
      priceInputRef.current.focus();
    }
  }, [product]);

  // handle typing inside the price input
  function handlePriceChange(event) {
    setPrice(event.target.value);
  }

  // update price
  function handleSubmit(event) {
    event.preventDefault();

    const updatedProduct = {
      price: Number(price)
    };

    fetch("http://localhost:3001/products/" + id, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedProduct)
    })
      .then((response) => response.json())
      .then((data) => {
        setProduct(data);
        setMessage("Price updated!");
      })
      .catch((error) => {
        console.log("Error updating product:", error);
        setMessage("Error updating price.");
      });
  }

  //DELETE PRODUCT
  function handleDelete() {
    fetch("http://localhost:3001/products/" + id, {
      method: "DELETE"
    })
      .then(() => {
        setMessage("Product deleted!");
        setProduct(null);
      })
      .catch((error) => {
        console.log("Error deleting product:", error);
        setMessage("Error deleting product.");
      });
  }

  // show loading or deleted message
  if (!product) {
    return (
      <div>
        <h1>Product Page</h1>
        <p>{message ? message : "Loading product..."}</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Product Page</h1>

      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p>Origin: {product.origin}</p>
      <p>Current Price: ${product.price}</p>

{/* form to update price */}
      <form onSubmit={handleSubmit}>
        <div>
          <label>New Price:</label>
          <input
            type="number"
            value={price}
            onChange={handlePriceChange}
            ref={priceInputRef}
          />
        </div>
        <button type="submit">Update Price</button>
      </form>

      {/* add delete button */}
      <button onClick={handleDelete}>Delete Product</button>

{/* show success or error message */}
      {message && <p>{message}</p>}
    </div>
  );
}

export default ProductPage;
