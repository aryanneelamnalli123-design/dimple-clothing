import Hero from "../components/Hero";
import "../styles/Home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <Hero />

      <section className="categories">
        <h2>Shop By Category</h2>

        <div className="category-grid">
          <Link
            to="/shop?category=men's clothing"
            className="card"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <img
              src="https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=600&q=80"
              alt="Premium Shirts"
            />
            <h3>Premium Shirts</h3>
          </Link>

          <Link
            to="/shop?category=men's clothing"
            className="card"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
              alt="Sneakers"
            />
            <h3>Sneakers</h3>
          </Link>

          <Link
            to="/shop?category=women's clothing"
            className="card"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <img
              src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80"
              alt="Jackets"
            />
            <h3>Jackets</h3>
          </Link>
        </div>
      </section>

      <section className="why">
        <h2>Why Choose Dimple Clothing?</h2>

        <div className="why-grid">
          <div>
            <h3>Premium Quality</h3>
            <p>Carefully selected fabrics and premium brands.</p>
          </div>

          <div>
            <h3>Fast Delivery</h3>
            <p>Quick and secure delivery across India.</p>
          </div>

          <div>
            <h3>Best Prices</h3>
            <p>Affordable pricing with exclusive offers.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;