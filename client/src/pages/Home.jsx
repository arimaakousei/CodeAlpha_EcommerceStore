import products from "../data/products";
import "../App.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <nav className="navbar">
        <div className="logo">ShopEasy</div>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>

      <h1>Featured Products</h1>

      <div className="products-container">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />

            <div className="product-info">
              <h3>{product.name}</h3>

              <p className="price">
                ₹{product.price}
              </p>

              <Link to={`/product/${product.id}`}>
                <button className="btn">
                  View Details
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;