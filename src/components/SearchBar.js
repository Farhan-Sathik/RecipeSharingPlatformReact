import React, { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(query.trim());
    }
  };

  return (
    <div className="container mt-4">
      <form
        className="d-flex justify-content-center"
        onSubmit={handleSubmit}
        style={{ gap: "10px" }}
      >
        <input
          type="text"
          className="form-control w-50"
          placeholder="Search recipes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" className="btn btn-warning">
          Search
        </button>
      </form>
    </div>
  );
}

export default SearchBar;
