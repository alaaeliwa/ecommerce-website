import React from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  EyeIcon,
  HeartIcon,
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import "./ExploreOurProductsSection.css";

const products = [
  {
    id: 1,
    name: "Breed Dry Dog Food",
    price: "$100",
    rating: 5,
    reviews: 35,
    image: "/figmaAssets/71rdoexxtrl-1.png",
    hasNew: false,
    hasAddToCart: true,
    colors: [],
  },
  {
    id: 2,
    name: "CANON EOS DSLR Camera",
    price: "$360",
    rating: 5,
    reviews: 95,
    image: "/figmaAssets/eos-250d-03-500x500-1.png",
    hasNew: false,
    hasAddToCart: true,
    colors: [],
  },
  {
    id: 3,
    name: "ASUS FHD Gaming Laptop",
    price: "$700",
    rating: 5,
    reviews: 325,
    image: "/figmaAssets/ideapad-gaming-3i-01-500x500-1.png",
    hasNew: false,
    hasAddToCart: true,
    colors: [],
  },
  {
    id: 4,
    name: "Curology Product Set",
    price: "$500",
    rating: 5,
    reviews: 145,
    image: "/figmaAssets/curology-j7pkvqrtusm-unsplash-1.png",
    hasNew: true,
    hasAddToCart: true,
    colors: [],
  },
  {
    id: 5,
    name: "Curology Product Set",
    price: "$500",
    rating: 5,
    reviews: 145,
    image: "/figmaAssets/curology-j7pkvqrtusm-unsplash-1.png",
    hasNew: true,
    hasAddToCart: true,
    colors: [],
  },
  {
    id: 6,
    name: "Curology Product Set",
    price: "$500",
    rating: 5,
    reviews: 145,
    image: "/figmaAssets/curology-j7pkvqrtusm-unsplash-1.png",
    hasNew: true,
    hasAddToCart: true,
    colors: [],
  },
  {
    id: 7,
    name: "Curology Product Set",
    price: "$500",
    rating: 5,
    reviews: 145,
    image: "/figmaAssets/curology-j7pkvqrtusm-unsplash-1.png",
    hasNew: true,
    hasAddToCart: true,
    colors: [],
  },
  {
    id: 8,
    name: "Curology Product Set",
    price: "$500",
    rating: 5,
    reviews: 145,
    image: "/figmaAssets/curology-j7pkvqrtusm-unsplash-1.png",
    hasNew: true,
    hasAddToCart: true,
    colors: [],
  },
];

export const ExploreOurProductsSection = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    const numericPrice = parseFloat(product.price.replace("$", ""));
    addToCart({
      id: product.id,
      title: product.name,
      price: numericPrice,
      image: product.image,
    });
    navigate("/cart");
  };

  return (
    <section className="explore-section">
      <div className="explore-header">
        <div className="title-left">
          <div className="section-label">
            <div className="color-line"></div>
            <h3>Our Products</h3>
          </div>
          <h2>Explore Our Products</h2>
        </div>

        <div className="arrow-buttons">
          <Button className="arrow-btn">
            <ChevronLeftIcon />
          </Button>
          <Button className="arrow-btn">
            <ChevronRightIcon />
          </Button>
        </div>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <Card key={product.id} className="product-card">
            <CardContent className="product-card-content">
              <div className="product-image-container">
                {product.hasAddToCart && (
                  <div
                    className="add-to-cart"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add To Cart
                  </div>
                )}

                <div className="product-icons">
                  <Button className="icon-btn">
                    <HeartIcon size={18} />
                  </Button>
                  <Button className="icon-btn">
                    <EyeIcon size={18} />
                  </Button>
                </div>

                {product.hasNew && <Badge className="new-badge">NEW</Badge>}

                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                />
              </div>

              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="price">{product.price}</p>

                <div className="rating">
                  {[...Array(5)].map((_, i) => (
                    <img
                      key={i}
                      className="star"
                      src="/figmaAssets/vector.svg"
                      alt="Star"
                    />
                  ))}
                  <span className="reviews">({product.reviews})</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Button className="view-all-btn">View All Products</Button>
    </section>
  );
};
