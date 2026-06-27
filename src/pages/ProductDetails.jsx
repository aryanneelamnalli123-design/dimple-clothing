import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((response) => setProduct(response.data))
      .catch((error) => console.log(error));
  }, [id]);

  if (!product) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div className="details-container">
      <div className="details-image">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="details-info">
        <h1>{product.title}</h1>

        <p>{product.description}</p>

        <h2>₹ {Math.round(product.price * 85)}</h2>

        <h4>Category: {product.category}</h4>

        <h4>⭐ Rating: {product.rating.rate}</h4>

        <button>Add To Cart</button>
      </div>
    </div>
  );
}

export default ProductDetails;