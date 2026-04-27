import { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";  // ✅ IMPORTANT
import CountryCard from "../components/CountryCard";

function Home() {
  const [query, setQuery] = useState("");
  const [countries, setCountries] = useState([]);
  const [allCountries, setAllCountries] = useState([]);

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital,cca3")
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
        setAllCountries(data);
      });
  }, []);

  useEffect(() => {
    if (!query) {
      setCountries(allCountries);
      return;
    }

    const filtered = allCountries.filter((c) =>
      c.name.common.toLowerCase().includes(query.toLowerCase())
    );

    setCountries(filtered);
  }, [query, allCountries]);

  return (
    <div className="home">
      <h1 className="home__title">🌎 CountryPeek</h1>

      {/* ✅ THIS LINE IS MISSING IN YOUR APP */}
      <SearchBar query={query} onQueryChange={setQuery} />

      <div className="country-list">
        {countries.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </div>
  );
}

export default Home;