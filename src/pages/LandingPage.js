import React, { useState, useEffect } from "react";

function LandingPage() {
  //store info from the backend
  const [storeInfo, setStoreInfo] = useState(null);

  //load store indo when the page first loads
  useEffect(() => {
    fetch("http://localhost:3001/store_info")
      .then((response) => response.json())
      .then((data) => {
        setStoreInfo(data[0]);
      })
      .catch((error) => {
        console.log("Error fetching store info:", error);
      });
  }, []); //empty array to run once

  return (
    <div>
      <h1>Admin Portal</h1>
{/* show loading text until data arrives */}
      {!storeInfo ? (
        <p>Loading store info...</p>
      ) : (
        <div>
          <h2>{storeInfo.name}</h2>
          <p>{storeInfo.description}</p>
          <p>Phone: {storeInfo.phone_number}</p>
        </div>
      )}
    </div>
  );
}

export default LandingPage;
