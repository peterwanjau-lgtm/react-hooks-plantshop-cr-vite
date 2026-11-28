import React from "react";
import Header from "./components/Header";
import PlantPage from "./components/PlantPage";

import { useState, useEffect } from "react";
import PlantList from "./components/PlantList";
import NewPlantForm from "./components/NewPlantForm";
import Search from "./components/Search";

const API = "http://localhost:6001/plants";

export default function App() {
  const [plants, setPlants] = useState([]);
  const [search, setSearch] = useState("");

  // STEP 3: fetch all plants on load
  useEffect(() => {
    fetch(API)
      .then((r) => r.json())
      .then(setPlants);
  }, []);

  // STEP 11: add new plant to state after POST
  const handleAddPlant = (newPlant) => {
    setPlants((prev) => [...prev, newPlant]);
  };

  // STEP 14: toggle sold out on a plant
  const handleToggleSoldOut = (id) => {
    setPlants((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, soldOut: !p.soldOut } : p
      )
    );
  };

  // STEP 18: filter by search query
  const filteredPlants = plants.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1>Plant Shop</h1>
      <NewPlantForm onAddPlant={handleAddPlant} />
      <Search search={search} setSearch={setSearch} />
      <PlantList plants={filteredPlants} onToggleSoldOut={handleToggleSoldOut} />
    </div>
  );
}
