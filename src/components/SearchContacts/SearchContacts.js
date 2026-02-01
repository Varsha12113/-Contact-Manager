import React from "react";
import "./SearchContacts.css"

export default function SearchBar({ query, setQuery }) {
  return (
    <div className="search-bar">
      <input
        placeholder="Search by name or email..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </div>
  );
}
