import React, { useEffect, useState } from "react";
import "./App.css";
import { fetchCompanies } from "./utils/FetchCompany";
import Filters from "./components/Filter";
import CompanyTable from "./components/CompanyTable";
import Pagination from "./components/Pagination";
import LoaderError from "./components/LoaderError";

function App() {
  const [companies, setCompanies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [industry, setIndustry] = useState("");
  const [sortKey, setSortKey] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(1);

  const perPage = 3;

  useEffect(() => {
    fetchCompanies()
      .then((data) => {
        setCompanies(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let data = companies;
    if (search)
      data = data.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
      );
    if (location) data = data.filter((c) => c.location === location);
    if (industry) data = data.filter((c) => c.industry === industry);

    if (sortKey) {
      data = [...data].sort((a, b) => {
        let cmp = a[sortKey].localeCompare(b[sortKey]);
        return sortAsc ? cmp : -cmp;
      });
    }

    setFiltered(data);
    setPage(1);
  }, [companies, search, location, industry, sortKey, sortAsc]);

  const total = filtered.length;
  const maxPage = Math.ceil(total / perPage);
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  const unique = (key) =>
    [...new Set(companies.map((c) => c[key]))].filter(Boolean);

  return (
    <div className="container">
      <h1>Companies Directory – Frontend Development</h1>
      <Filters
        search={search}
        setSearch={setSearch}
        location={location}
        setLocation={setLocation}
        industry={industry}
        setIndustry={setIndustry}
        sortKey={sortKey}
        setSortKey={setSortKey}
        sortAsc={sortAsc}
        setSortAsc={setSortAsc}
        unique={unique}
      />
      <LoaderError loading={loading} error={error} />
      {!loading && !error && (
        <>
          <CompanyTable paged={paged} />
          <Pagination page={page} maxPage={maxPage} setPage={setPage} />
        </>
      )}
    </div>
  );
}

export default App;
