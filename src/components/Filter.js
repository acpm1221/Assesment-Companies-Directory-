import React from "react";

function Filters({
  search,
  setSearch,
  location,
  setLocation,
  industry,
  setIndustry,
  sortKey,
  setSortKey,
  sortAsc,
  setSortAsc,
  unique,
}) {
  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Search name…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={location} onChange={(e) => setLocation(e.target.value)}>
        <option value="">All Locations</option>
        {unique("location").map((loc) => (
          <option key={loc} value={loc}>
            {loc}
          </option>
        ))}
      </select>

      <select value={industry} onChange={(e) => setIndustry(e.target.value)}>
        <option value="">All Industries</option>
        {unique("industry").map((ind) => (
          <option key={ind} value={ind}>
            {ind}
          </option>
        ))}
      </select>

      <select value={sortKey} onChange={(e) => setSortKey(e.target.value)}>
        <option value="">Sort By</option>
        <option value="name">Company Name</option>
        <option value="location">Location</option>
        <option value="industry">Industry</option>
      </select>

      <button
        onClick={() => setSortAsc(!sortAsc)}
        className="sort-btn"
        aria-label="Toggle sort direction"
      >
        {sortAsc ? "↑" : "↓"}
      </button>
    </div>
  );
}

export default Filters;
