import React from "react";

export default function PlantCard({ plant, onToggleSoldOut }) {
  return (
    <div className="plant-card">
      <img src={plant.image} alt={plant.name} />
      <h3>{plant.name}</h3>
      <p>${plant.price}</p>
      {/* STEP 13: conditional rendering for sold out */}
      <button onClick={() => onToggleSoldOut(plant.id)}>
        {plant.soldOut ? "Sold Out" : "In Stock"}
      </button>
    </div>
  );
}
