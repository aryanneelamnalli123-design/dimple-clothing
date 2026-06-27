import { useSearchParams } from "react-router-dom";

function SearchBar() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("search") || "";

  const handleChange = (e) => {
    setSearchParams({ search: e.target.value });
  };

  return (
    <div style={{ textAlign: "center", marginBottom: "30px" }}>
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={handleChange}
        style={{
          width: "320px",
          padding: "12px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          fontSize: "16px",
        }}
      />
    </div>
  );
}

export default SearchBar;