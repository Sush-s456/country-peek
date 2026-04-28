import { useState, useEffect } from "react";

function useCountries() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,flags,population,region,subregion,capital,languages,currencies,borders,cca3"
        );

        if (!res.ok) {
          throw new Error("API Error: " + res.status);
        }

        const data = await res.json();
        setCountries(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setError("Failed to load countries");
        setCountries([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  return { countries, loading, error };
}

export default useCountries;