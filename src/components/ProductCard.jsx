import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "../styles/Product.css";

function ProductCard({ product }) {
  const { dispatch } = useContext(CartContext);

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />

      <h3>{product.title}</h3>

      <p className="category">{product.category}</p>

      <h2>₹ {Math.round(product.price * 85)}</h2>

      <div className="buttons">
        <button
          onClick={() =>
            dispatch({
              type: "ADD_TO_CART",
              payload: product,
            })
          }
        >
          Add To Cart
        </button>

        <Link to={`/product/${product.id}`}>
          <button>View Details</button>
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;