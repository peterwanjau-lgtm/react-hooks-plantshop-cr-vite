import React from "react";

export default function Search({ search, setSearch }) {
  return (
    <input
      className="search"
      type="text"
      placeholder="Type a name to search..."
      value={search}
      onChange={(e) => setSearch(e.target.value)} // STEP 15
    />
  );
}