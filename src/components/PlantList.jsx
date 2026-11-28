import React from "react";
import PlantCard from "./PlantCard";

export default function PlantList({ plants, onToggleSoldOut }) {
  if (plants.length === 0) {
    return <p>No plants found.</p>;
  }

  return (
    <div className="plant-list">
      {plants.map((plant) => (
        <PlantCard
          key={plant.id}
          plant={plant}
          onToggleSoldOut={onToggleSoldOut}
        />
      ))}
    </div>
  );
}