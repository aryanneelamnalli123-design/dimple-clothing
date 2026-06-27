import { useSearchParams } from "react-router-dom";

function CategoryFilter() {
  const [, setSearchParams] = useSearchParams();

  return (
    <div style={{ textAlign: "center", marginBottom: "30px" }}>
      <button onClick={() => setSearchParams({ category: "men's clothing" })}>
        Men
      </button>

      <button onClick={() => setSearchParams({ category: "women's clothing" })}>
        Women
      </button>

      <button onClick={() => setSearchParams({ category: "electronics" })}>
        Electronics
      </button>

      <button onClick={() => setSearchParams({})}>
        All
      </button>
    </div>
  );
}

export default CategoryFilter;