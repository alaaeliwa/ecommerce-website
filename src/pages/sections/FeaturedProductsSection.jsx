import React from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import "./FeaturedProductsSection.css";

const products = [
  {
    id: 1,
    name: "The north coat",
    price: "$260",
    originalPrice: "$360",
    image:
      "/figmaAssets/672462-zah9d-5626-002-100-0000-light-the-north-face-x-gucci-coat.png",
    rating: 5,
    reviews: 65,
  },
  {
    id: 2,
    name: "Gucci duffle bag",
    price: "$960",
    originalPrice: "$1160",
    image:
      "/figmaAssets/547953-9c2st-8746-001-082-0000-light-gucci-savoy-medium-duffle-b.png",
    rating: 4.5,
    reviews: 65,
  },
  {
    id: 3,
    name: "RGB liquid CPU Cooler",
    price: "$160",
    originalPrice: "$170",
    image: "/figmaAssets/gammaxx-l240-argb-1-500x500-1.png",
    rating: 4.5,
    reviews: 65,
  },
  {
    id: 4,
    name: "Small BookSelf",
    price: "$360",
    originalPrice: null,
    image: "/figmaAssets/sam-moghadam-khamseh-l-7mqshl-au-unsplash-1.png",
    rating: 5,
    reviews: 65,
  },
];

export const FeaturedProductsSection = () => {
  return (
    <section className="featured-section">
      <div className="featured-header">
        <div className="featured-left">
          <div className="section-label">
            <div className="label-line"></div>
            <p>This Month</p>
          </div>
          <h2>Best Selling Products</h2>
        </div>

        <Button className="view-all-btn">View All</Button>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <Card key={product.id} className="product-card">
            <CardContent className="product-content">
              <div className="image-container">
                <div className="image-icons">
                  <button className="icon-btn">
                    <img
                      src="/figmaAssets/heart-small.svg"
                      alt="Heart"
                      className="icon-img"
                    />
                  </button>
                  <button className="icon-btn">
                    <img
                      src="/figmaAssets/quick-view.svg"
                      alt="Quick view"
                      className="icon-img"
                    />
                  </button>
                </div>
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-img"
                />
              </div>

              <div className="product-info">
                <h3>{product.name}</h3>
                <div className="price-section">
                  <span className="current-price">{product.price}</span>
                  {product.originalPrice && (
                    <span className="old-price">{product.originalPrice}</span>
                  )}
                </div>

                <div className="rating">
                  {[...Array(5)].map((_, index) => (
                    <img
                      key={index}
                      src="/figmaAssets/vector.svg"
                      alt="Star"
                      className="star"
                    />
                  ))}
                  <span className="reviews">({product.reviews})</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
