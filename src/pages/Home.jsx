import { useState } from "react";
import useCountries from "../hooks/useCountries";
import CountryCard from "../components/CountryCard";
import "../styles/App.css";

function Home() {
  const { countries, loading, error } = useCountries();
  const [search, setSearch] = useState("");

  if (loading) return <p className="status">🌍 Loading countries...</p>;
  if (error) return <p className="status error">❌ {error}</p>;

  const filtered = (Array.isArray(countries) ? countries : []).filter(
    (c) =>
      c.name?.common.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home">
      {/* 🔍 Search Bar */}
      <input
        type="text"
        placeholder="Search for a country..."
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 🌍 Countries Grid */}
      <div className="grid">
        {filtered.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </div>
  );
}

export default Home;