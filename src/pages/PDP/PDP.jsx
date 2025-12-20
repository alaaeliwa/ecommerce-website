import React, { useState } from "react";
import { Minus, Plus, Heart, Truck, RotateCcw } from "lucide-react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FooterSection } from "../../components/ui/FooterSection";
import { useProduct, useProducts } from "../../hooks/useProducts";
import { useCart } from "../../context/CartContext";
import { useFavorites } from "../../context/FavoritesContext";
import { Navbar } from "../../components/ui/Navbar";
import { TopBanner } from "../../components/ui/TopBanner";
import { ProductCard } from "../../components/ui/ProductCard";
import { Skeleton } from "../../components/ui/Skeleton";
import "./PDP.css";

export default function PDP() {
  const { id } = useParams();
  const productId = parseInt(id || "0", 10);
  const { data: product, isLoading, error, refetch } = useProduct(productId);
  const { data: allProducts } = useProducts();
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("M");
  const sizes = ["XS", "S", "M", "L", "XL"];

  const handleAddToCart = () => {
    if (product) {
      for (let i = 0; i < quantity; i++) {
        addToCart({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
        });
      }
      navigate("/cart");
    }
  };

  const relatedProducts = allProducts
    ?.filter((p) => p.category === product?.category && p.id !== product?.id)
    .slice(0, 4);

  if (isLoading) {
    return (
      <div className="product-page">
        <TopBanner />
        <Navbar />
        <div className="product-container" style={{ marginTop: "40px" }}>
          <div className="product-content">
            <div className="product-images">
               <div className="thumbnails">
                 <Skeleton width="100%" height="80px" />
                 <Skeleton width="100%" height="80px" />
                 <Skeleton width="100%" height="80px" />
                 <Skeleton width="100%" height="80px" />
               </div>
               <Skeleton width="100%" height="500px" />
            </div>
            <div className="product-info">
              <Skeleton width="60%" height="40px" style={{ marginBottom: "20px" }} />
              <Skeleton width="30%" height="20px" style={{ marginBottom: "20px" }} />
              <Skeleton width="20%" height="30px" style={{ marginBottom: "30px" }} />
              <Skeleton width="100%" height="100px" style={{ marginBottom: "30px" }} />
              <Skeleton width="40%" height="50px" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-page">
        <TopBanner />
        <Navbar />
        <div className="not-found" style={{ textAlign: "center", padding: "100px 0" }}>
          <h2>Oops! Something went wrong.</h2>
          <p style={{ margin: "20px 0", color: "#666" }}>Failed to load product details.</p>
          <button 
            onClick={() => refetch()} 
            className="btn primary"
            style={{ marginRight: "10px" }}
          >
            Try Again
          </button>
          <Link to="/" className="btn" style={{ border: "1px solid #ccc" }}>
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const isFav = isFavorite(product.id);

  return (
    <div className="product-page">
      <TopBanner />
      <Navbar />

      <div className="product-container">
        <div className="breadcrumb">
          <Link to="/">Home</Link> /{" "}
          <span className="category">{product.category}</span> /{" "}
          <span className="title">{product.title}</span>
        </div>

        <div className="product-content">
          {/* Images */}
          <div className="product-images">
            <div className="thumbnails">
              {[...Array(4)].map((_, i) => (
                <div className="thumb" key={i}>
                  <img src={product.image} alt={product.title} />
                </div>
              ))}
            </div>
            <div className="main-image">
              <img src={product.image} alt={product.title} />
            </div>
          </div>

          {/* Details */}
          <div className="product-info">
            <h1>{product.title}</h1>

            <div className="rating-stock">
              <div className="rating">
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
                <span className="reviews">
                  ({product.rating.count} Reviews)
                </span>
              </div>
              <span className="in-stock">In Stock</span>
            </div>

            <p className="price">${product.price.toFixed(2)}</p>

            <p className="desc">{product.description}</p>

            <div className="divider"></div>

            <div className="size-select">
              <span>Size:</span>
              <div className="sizes">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`size-btn ${
                      selectedSize === size ? "active" : ""
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="actions">
              <div className="quantity">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                  <Minus />
                </button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>
                  <Plus />
                </button>
              </div>
              <button className="btn primary" onClick={handleAddToCart}>
                Buy Now
              </button>
              <button 
                className={`icon-btn ${isFav ? "active" : ""}`}
                onClick={() => toggleFavorite(product)}
                style={{ border: isFav ? "1px solid #db4444" : "1px solid #ccc" }}
              >
                <Heart 
                  fill={isFav ? "#db4444" : "none"} 
                  color={isFav ? "#db4444" : "currentColor"} 
                />
              </button>
            </div>

            <div className="delivery-info">
              <div className="info-item">
                <Truck className="icon" />
                <div>
                  <p className="info-title">Free Delivery</p>
                  <p className="info-sub">
                    Enter your postal code for Delivery Availability
                  </p>
                </div>
              </div>
              <div className="info-item">
                <RotateCcw className="icon" />
                <div>
                  <p className="info-title">Return Delivery</p>
                  <p className="info-sub">
                    Free 30 Days Delivery Returns.{" "}
                    <span className="link">Details</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {relatedProducts && relatedProducts.length > 0 && (
          <section className="related">
            <h2>Related Items</h2>
            <div className="related-list">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      <FooterSection />
    </div>
  );
}
