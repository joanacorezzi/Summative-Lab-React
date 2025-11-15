import React, { useState, useId } from "react";

function AddProductPage() {
    //form state for each input field
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [origin, setOrigin] = useState("");
  const [price, setPrice] = useState("");
  //message shown after the form submission
  const [message, setMessage] = useState("");

  //unique id for the name input
  const nameId = useId();

  //handle form submit
  function handleSubmit(event) {
    event.preventDefault();

    const newProduct = {
      name: name,
      description: description,
      origin: origin,
      price: Number(price) // convert price to a number
    };

    fetch("http://localhost:3001/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newProduct)
    })
      .then((response) => response.json())
      .then((data) => {
        //show sucess message and reset form
        setMessage("Product added!");
        setName("");
        setDescription("");
        setOrigin("");
        setPrice("");
      })
      .catch((error) => {
        console.log("Error adding product:", error);
        setMessage("Error adding product.");
      });
  }

  //for updating form fields
  function handleNameChange(event) {
    setName(event.target.value);
  }

  function handleDescriptionChange(event) {
    setDescription(event.target.value);
  }

  function handleOriginChange(event) {
    setOrigin(event.target.value);
  }

  function handlePriceChange(event) {
    setPrice(event.target.value);
  }

  return (
    <div>
      <h1>Add Product</h1>

{/* form to enter and submit new product info */}
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor={nameId}>Name:</label>
          <input
            id={nameId}
            type="text"
            value={name}
            onChange={handleNameChange}
          />
        </div>

        <div>
          <label>Description:</label>
          <input
            type="text"
            value={description}
            onChange={handleDescriptionChange}
          />
        </div>

        <div>
          <label>Origin:</label>
          <input
            type="text"
            value={origin}
            onChange={handleOriginChange}
          />
        </div>

        <div>
          <label>Price:</label>
          <input
            type="number"
            value={price}
            onChange={handlePriceChange}
          />
        </div>

        <button type="submit">Add</button>
      </form>

{/* show message after submitting */}
      {message && <p>{message}</p>}
    </div>
  );
}

export default AddProductPage;
