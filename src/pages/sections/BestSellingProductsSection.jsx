import {
  ChevronLeftIcon,
  ChevronRightIcon,
  EyeIcon,
  HeartIcon,
} from "lucide-react";
import React, { useRef } from "react";
import { useCart } from "../../context/CartContext"; // استدعاء الكونتكست
import { useNavigate } from "react-router-dom"; // للتنقل للسلة
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import "./BestSellingProductsSection.css";

const countdownData = [
  { label: "Days", value: "03" },
  { label: "Hours", value: "23" },
  { label: "Minutes", value: "19" },
  { label: "Seconds", value: "56" },
];

const productsData = [
  {
    id: 1,
    name: "HAVIT HV-G92 Gamepad",
    image: "/figmaAssets/g92-2-500x500-1.png",
    discount: "-40%",
    currentPrice: "$120",
    originalPrice: "$160",
    rating: 5,
    reviews: 88,
  },
  {
    id: 2,
    name: "AK-900 Wired Keyboard",
    image: "/figmaAssets/ak-900-01-500x500-1.png",
    discount: "-35%",
    currentPrice: "$960",
    originalPrice: "$1160",
    rating: 5,
    reviews: 75,
  },
  {
    id: 3,
    name: "IPS LCD Gaming Monitor",
    image: "/figmaAssets/g27cq4-500x500-1.png",
    discount: "-30%",
    currentPrice: "$370",
    originalPrice: "$400",
    rating: 5,
    reviews: 99,
  },
  {
    id: 4,
    name: "S-Series Comfort Chair",
    image: "/figmaAssets/sam-moghadam-khamseh-kvmdstrgobm-unsplash-1.png",
    discount: "-25%",
    currentPrice: "$375",
    originalPrice: "$400",
    rating: 4.5,
    reviews: 99,
  },
  {
    id: 5,
    name: "S-Series Comfort Chair",
    image: "/figmaAssets/sam-moghadam-khamseh-kvmdstrgobm-unsplash-1.png",
    discount: "-25%",
    currentPrice: "$375",
    originalPrice: "$400",
    rating: 4.5,
    reviews: 99,
  },
];

export const BestSellingProductsSection = () => {
  const scrollRef = useRef(null);
  const { addToCart } = useCart(); // دالة إضافة للسلة
  const navigate = useNavigate(); //للتنقل

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    const scrollAmount = direction === "left" ? -clientWidth : clientWidth;
    scrollRef.current.scrollTo({
      left: scrollLeft + scrollAmount,
      behavior: "smooth",
    });
  };

  // دالة إضافة المنتج للسلة والتنقل
  const handleAddToCart = (product) => {
    const numericPrice = parseFloat(product.currentPrice.replace("$", ""));
    addToCart({
      id: product.id,
      title: product.name,
      price: numericPrice,
      image: product.image,
    });
    navigate("/cart");
  };

  return (
    <section className="best-selling">
      <div className="header">
        <div className="title-group">
          <div className="today-label">
            <div className="red-bar"></div>
            <span>Today's</span>
          </div>
          <h2>Flash Sales</h2>
        </div>

        <div className="countdown">
          {countdownData.map((item, index) => (
            <React.Fragment key={item.label}>
              <div className="count-item">
                <span className="count-label">{item.label}</span>
                <span className="count-value">{item.value}</span>
              </div>
              {index < countdownData.length - 1 && (
                <div className="dots">
                  <span>•</span>
                  <span>•</span>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="arrows">
          <Button className="arrow-btn" onClick={() => scroll("left")}>
            <ChevronLeftIcon />
          </Button>
          <Button className="arrow-btn" onClick={() => scroll("right")}>
            <ChevronRightIcon />
          </Button>
        </div>
      </div>

      <div className="product-list" ref={scrollRef}>
        {productsData.map((product) => (
          <Card key={product.id} className="product-card">
            <CardContent>
              <div className="image-box">
                <Badge className="discount-badge">{product.discount}</Badge>

                <div className="icons">
                  <Button className="icon-btn">
                    <HeartIcon />
                  </Button>
                  <Button className="icon-btn">
                    <EyeIcon />
                  </Button>
                </div>

                <img src={product.image} alt={product.name} />

                {/* ✅ الزر المعدل */}
                <button
                  className="add-cart"
                  onClick={() => handleAddToCart(product)}
                >
                  Add To Cart
                </button>
              </div>

              <div className="info">
                <h3>{product.name}</h3>
                <div className="price">
                  <span className="current">{product.currentPrice}</span>
                  <span className="old">{product.originalPrice}</span>
                </div>

                <div className="rating">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <img
                      key={i}
                      src="/figmaAssets/vector.svg"
                      alt="star"
                      className={
                        i < Math.floor(product.rating)
                          ? "star filled"
                          : "star empty"
                      }
                    />
                  ))}
                  <span className="reviews">({product.reviews})</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="view-all">
        <button className="btn-view">View All Products</button>
      </div>
    </section>
  );
};
