import { useParams, useNavigate } from "react-router-dom";
import useCountries from "../hooks/useCountries";
import "../styles/App.css";

function CountryPage() {
  const { code } = useParams();
  const navigate = useNavigate();

  const { countries, loading, error } = useCountries();

  // 🔥 find the selected country
  const country = countries.find((c) => c.cca3 === code);

  if (loading) return <p className="status">🌍 Loading...</p>;
  if (error) return <p className="status error">❌ {error}</p>;
  if (!country) return <p className="status">Country not found</p>;

  const {
    name,
    flags,
    population,
    region,
    subregion,
    capital,
    languages,
    currencies,
    borders,
  } = country;

  const languageList = languages ? Object.values(languages) : [];
  const currencyList = currencies
    ? Object.values(currencies).map((c) => c.name)
    : [];

  return (
    <div className="country-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ⬅ Back
      </button>

      <div className="country-layout">
        <img src={flags?.svg} alt={name?.common} />

        <div>
          <h2>{name?.common}</h2>
          <p>{name?.official}</p>

          <p><strong>Population:</strong> {population?.toLocaleString()}</p>
          <p><strong>Region:</strong> {region}</p>
          <p><strong>Subregion:</strong> {subregion}</p>
          <p><strong>Capital:</strong> {capital ? capital[0] : "N/A"}</p>

          <p><strong>Languages:</strong> {languageList.join(", ")}</p>
          <p><strong>Currencies:</strong> {currencyList.join(", ")}</p>

          {borders && (
            <div>
              <strong>Borders:</strong>
              <div>
                {borders.map((b) => (
                  <button key={b} onClick={() => navigate(`/country/${b}`)}>
                    {b}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CountryPage;