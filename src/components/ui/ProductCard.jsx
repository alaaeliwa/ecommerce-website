import React from "react";
import { Heart, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { useFavorites } from "../../context/FavoritesContext";
import "./ProductCard.css";

export function ProductCard({ product, discount }) {
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
    });
  };

  const handleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(product);
  };

  const originalPrice = discount
    ? (product.price / (1 - discount / 100)).toFixed(2)
    : null;

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="card-content">
        <div className="image-box">
          {discount && <div className="discount-badge">-{discount}%</div>}

          <div className="icons">
            <button
              className="icon-btn"
              onClick={handleFavorite}
              aria-label="Add to Favorites"
            >
              <Heart
                size={18}
                fill={isFavorite(product.id) ? "#db4444" : "none"}
                color={isFavorite(product.id) ? "#db4444" : "currentColor"}
              />
            </button>
            <button className="icon-btn" onClick={(e) => e.preventDefault()}>
              <Eye size={18} />
            </button>
          </div>

          <div className="product-img">
            <img src={product.image} alt={product.title} />
          </div>

          <div className="add-to-cart" onClick={handleAddToCart}>
            Add To Cart
          </div>
        </div>

        <div className="info">
          <h3 className="title">{product.title}</h3>

          <div className="price-box">
            <span className="current">${product.price.toFixed(2)}</span>
            {originalPrice && <span className="old">${originalPrice}</span>}
          </div>

          <div className="rating">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={`star ${
                    i < Math.floor(product.rating.rate) ? "filled" : "empty"
                  }`}
                >
                  ★
                </span>
              ))}
            </div>
            <span className="count">({product.rating.count})</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
