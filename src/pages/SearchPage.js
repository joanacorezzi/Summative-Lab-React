import React, { useState } from "react";
import { Link } from "react-router-dom";
import useProducts from "../hooks/useProducts";

function SearchPage() {
    // store the user's search input
  const [searchTerm, setSearchTerm] = useState("");
  // get products and loading state from custom hook
  const { products, loading } = useProducts();

  // update search term when user types
  function handleChange(event) {
    setSearchTerm(event.target.value);
  }

  // filter products based on the search term
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <h1>Search Products</h1>
{/* input box for search */}
      <input
        type="text"
        placeholder="Search by name..."
        value={searchTerm}
        onChange={handleChange}
      />
{/* show loading text while products load */}
      {loading ? (
        <p>Loading products...</p>
      ) : (
        <ul>
          {filteredProducts.map((product) => (
            <li key={product.id}>
                {/* clicking a product takes you to its page */}
              <Link to={`/products/${product.id}`}>
                {product.name} - ${product.price}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchPage;
