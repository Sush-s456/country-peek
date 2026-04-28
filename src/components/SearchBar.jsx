function SearchBar({ query, onQueryChange }) {
  return (
    <div style={{ margin: "20px 0" }}>
      <input
        type="text"
        placeholder="🔍 Search for a country..."
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        style={{
          padding: "12px 20px",
          width: "320px",
          borderRadius: "25px",
          border: "none",
          outline: "none",
          fontSize: "14px"
        }}
      />
    </div>
  );
}

export default SearchBar;