import React from "react";
import { FaSortAlphaDown, FaSortAlphaUp, FaStar } from "react-icons/fa";
import "./SortControls.css";

export default function SortControls({ sortBy, setSortBy }) {
  const changeKey = (e) => setSortBy((s) => ({ ...s, key: e.target.value }));
  const toggleDir = () =>
    setSortBy((s) => ({
      ...s,
      dir: s.dir === "asc" ? "desc" : "asc",
    }));

  return (
    <div className="sort-controls">
      <select value={sortBy.key} onChange={changeKey}>
        <option value="name">Name</option>
        <option value="email">Email</option>
        <option value="favorite">Favorites</option> {/* 🆕 */}
      </select>

      <button onClick={toggleDir} title="Toggle sort order">
        {sortBy.dir === "asc" ? (
          <FaSortAlphaDown className="sort-icon" />
        ) : (
          <FaSortAlphaUp className="sort-icon" />
        )}
      </button>

      {sortBy.key === "favorite" && (
        <FaStar className="sort-star" title="Sorting by favorites" />
      )}
    </div>
  );
}
