import React, { useState } from "react";
import { Minus, Plus, Heart, Truck, RotateCcw } from "lucide-react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FooterSection } from "../../components/ui/FooterSection";
import { useProduct, useProducts } from "../../hooks/useProducts";
import { useCart } from "../../context/CartContext";
import { Navbar } from "../../components/ui/Navbar";
import { TopBanner } from "../../components/ui/TopBanner";
import { ProductCard } from "../../components/ui/ProductCard";
import "./PDP.css";

export default function PDP() {
  const { id } = useParams();
  const productId = parseInt(id || "0", 10);
  const { data: product, isLoading, error } = useProduct(productId);
  const { data: allProducts } = useProducts();
  const { addToCart } = useCart();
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
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-page">
        <TopBanner />
        <Navbar />
        <div className="not-found">
          <p>Product not found</p>
          <Link to="/" className="btn primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="product-page">
      <TopBanner />
      <Navbar />

      <div className="product-container">
        <div className="breadcrumb">
          <Link to="/">Account</Link> /{" "}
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
              <button className="icon-btn">
                <Heart />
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
