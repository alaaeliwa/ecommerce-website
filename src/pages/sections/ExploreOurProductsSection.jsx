import React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Heart,
  Star
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useFavorites } from "../../context/FavoritesContext";
import { useProducts } from "../../hooks/useProducts";
import { useNavigate, Link } from "react-router-dom";
import styles from "./ExploreOurProductsSection.module.css";
import { Skeleton } from "../../components/ui/Skeleton";

export const ExploreOurProductsSection = () => {
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const navigate = useNavigate();
  const { data: products, isLoading, error } = useProducts();

  const handleAddToCart = (e, product) => {
    e.preventDefault(); // Prevent navigation
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
    });
    navigate("/cart");
  };

  const handleFavorite = (e, product) => {
    e.preventDefault(); // Prevent navigation
    toggleFavorite({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      rating: product.rating
    });
  };

  if (isLoading) {
    return (
      <section className={styles.section}>
        <div className={styles.header}>
            <Skeleton width="200px" height="40px" />
        </div>
        <div className={styles.productsGrid}>
            {[...Array(8)].map((_, i) => (
                <div key={i} className={styles.card}>
                     <Skeleton width="100%" height="250px" />
                     <Skeleton width="80%" height="20px" style={{ marginTop: "10px" }} />
                     <Skeleton width="40%" height="20px" style={{ marginTop: "5px" }} />
                </div>
            ))}
        </div>
      </section>
    );
  }

  if (error) return null; // Or some error UI

  // Taking first 8 items for the display
  const displayProducts = products?.slice(0, 8) || [];

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <div className={styles.label}>
            <div className={styles.labelLine}></div>
            <span>Our Products</span>
          </div>
          <h2>Explore Our Products</h2>
        </div>

        <div className={styles.arrows}>
          <button className={styles.arrowBtn} aria-label="Previous">
            <ChevronLeft size={24} />
          </button>
          <button className={styles.arrowBtn} aria-label="Next">
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      <div className={styles.productsGrid}>
        {displayProducts.map((product) => (
          <Link to={`/product/${product.id}`} key={product.id} className={styles.card} style={{ textDecoration: "none" }}>
            <div className={styles.imageContainer}>
              <div
                className={styles.addToCart}
                onClick={(e) => handleAddToCart(e, product)}
              >
                Add To Cart
              </div>

              <div className={styles.icons}>
                <button 
                    className={styles.iconBtn} 
                    aria-label="Wishlist"
                    onClick={(e) => handleFavorite(e, product)}
                >
                  <Heart 
                    size={20} 
                    fill={isFavorite(product.id) ? "#db4444" : "none"} 
                    color={isFavorite(product.id) ? "#db4444" : "currentColor"}
                  />
                </button>
                <button className={styles.iconBtn} aria-label="View" onClick={(e) => e.preventDefault()}>
                  <Eye size={20} />
                </button>
              </div>

              <img
                src={product.image}
                alt={product.title}
                className={styles.productImage}
              />
            </div>

            <div className={styles.info}>
              <h3>{product.title}</h3>
              <div className={styles.price}>${product.price}</div>

              <div className={styles.rating}>
                <div className={styles.stars}>
                  {[...Array(5)].map((_, i) => (
                     <Star
                     key={i}
                     size={16}
                     fill={i < Math.floor(product.rating.rate) ? "#FFAD33" : "none"}
                     color={i < Math.floor(product.rating.rate) ? "#FFAD33" : "#BFBFBF"}
                   />
                  ))}
                </div>
                <span className={styles.reviews}>({product.rating.count})</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <button className={styles.viewAllBtn}>View All Products</button>
    </section>
  );
};
