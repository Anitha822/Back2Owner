import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query); // send query back to parent (App or LostItems page)
  };

  return (
    <form
      className="d-flex justify-content-center my-4"
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        className="form-control w-50"
        placeholder="Search items by name, category, or location..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit" className="btn btn-primary ms-2">
        Search
      </button>
    </form>
  );
};

export default SearchBar;
