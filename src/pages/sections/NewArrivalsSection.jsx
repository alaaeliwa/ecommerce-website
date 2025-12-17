import React from "react";
import "./NewArrivalsSection.css";

const featuredProducts = [
  {
    id: 1,
    title: "PlayStation 5",
    description: "Black and White version of the PS5 coming out on sale.",
    image: "/figmaAssets/ps5-slim-goedkope-playstation-large-1.png",
  },
  {
    id: 2,
    title: "Women's Collections",
    description: "Featured woman collections that give you another vibe.",
    image:
      "/figmaAssets/attractive-woman-wearing-hat-posing-black-background-1.png",
  },
];

const smallProducts = [
  {
    id: 3,
    title: "Speakers",
    description: "Amazon wireless speakers",
    image:
      "/figmaAssets/69-694768-amazon-echo-png-clipart-transparent-amazon-echo-png-1.png",
    ellipseImage: "/figmaAssets/ellipse-24.svg",
    bgColor: "#000",
  },
  {
    id: 4,
    title: "Perfume",
    description: "GUCCI INTENSE OUD EDP",
    image: "/figmaAssets/652e82cd70aa6522dd785109a455904c.png",
    ellipseImage: "/figmaAssets/ellipse-24-1.svg",
    bgColor: "#000",
  },
];

export const NewArrivalsSection = () => {
  return (
    <section className="arrival-section">
      {/* Section Header */}
      <div className="arrival-header">
        <div className="header-label">
          <div className="label-line"></div>
          <h3>Featured</h3>
        </div>
        <h2>New Arrival</h2>
      </div>

      {/* Product Layout */}
      <div className="arrival-layout">
        {/* Left large product */}
        <div className="arrival-large-card">
          <img
            src={featuredProducts[0].image}
            alt="PlayStation 5"
            className="large-image"
          />
          <div className="large-content">
            <h3>{featuredProducts[0].title}</h3>
            <p>{featuredProducts[0].description}</p>
            <button className="shop-now">
              Shop Now
              <div className="underline"></div>
            </button>
          </div>
        </div>

        {/* Right column */}
        <div className="right-column">
          {/* Top medium product */}
          <div className="arrival-medium-card">
            <img
              src={featuredProducts[1].image}
              alt="Women's Collections"
              className="medium-image"
            />
            <div className="medium-content">
              <h3>{featuredProducts[1].title}</h3>
              <p>{featuredProducts[1].description}</p>
              <button className="shop-now">
                Shop Now
                <div className="underline"></div>
              </button>
            </div>
          </div>

          {/* Bottom small products */}
          <div className="small-products">
            {smallProducts.map((product) => (
              <div
                key={product.id}
                className="small-card"
                style={{ backgroundColor: product.bgColor }}
              >
                <img
                  src={product.ellipseImage}
                  alt="ellipse"
                  className="ellipse"
                />
                <img
                  src={product.image}
                  alt={product.title}
                  className="small-image"
                />
                <div className="small-content">
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                  <button className="shop-now">
                    Shop Now
                    <div className="underline"></div>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
