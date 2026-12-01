import React, { useState } from "react";

export default function PlantCard({ plant }) {
  const [inStock, setInStock] = useState(true);

  return (
    <div className="plant-card" data-testid="plant-item">
      <img src={plant.image} alt={plant.name} />
      <h4>{plant.name}</h4>
      <p>Price: {plant.price}</p>
      {/* STEP 13: conditional rendering for sold out */}
      {inStock ? (
        <button className="primary" onClick={() => setInStock(false)}>
          In Stock
        </button>
      ) : (
        <button>Out of Stock</button>
      )}
    </div>
  );
}