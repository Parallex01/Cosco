
import React, { useState } from "react";
import {
  products,
  categories
} from "../components/ProductsData";

export function Menu({ fullPage = false }) {
  const [active, setActive] = useState("All");

  const filteredProducts = active === "All"
    ? products
    : products.filter((item) => item.category === active);

  return (
    <section
      className={`menu-section section${fullPage ? " full-menu-page" : ""}`}
      id="menu"
    >
      {!fullPage && (
        <div className="section-heading">
          <span>OUR MENU</span>
          <h2>Explore Our Menu</h2>
          <p>Sip. Snack. Indulge.</p>
        </div>
      )}

      <div className="category-list">
        {categories.map((category) => (
          <button
            key={category}
            className={active === category ? "active" : ""}
            onClick={() => setActive(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {(fullPage
          ? filteredProducts
          : filteredProducts.slice(0, 5)
        ).map((product) => (
          <div className="product-card" key={product.name}>

            <div className="product-image">
              <img
                src={product.image}
                alt={product.name}
              />

              {!fullPage && (
                <span className="favorite">★</span>
              )}
            </div>

            <div className="product-info">
              <span className="product-category">
                {product.category}
              </span>

              <h4>{product.name}</h4>

              <p className="product-description">
                {product.description}
              </p>

              <div className="product-bottom">
                <span className="product-price">
                  <small>PRICE</small>
                  <strong>₹{product.price}</strong>
                </span>

                <button aria-label={`Add ${product.name} to cart`}>
                  <span aria-hidden="true">+</span>
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      {!fullPage && (
        <a href="/menu" className="dark-btn menu-btn">
          View Full Menu →
        </a>
      )}
    </section>
  );
}

function MenuPageHero() {
  return (
    <section className="menu-page-hero">
      <div className="menu-page-hero-copy">
        <span>OUR MENU</span>
        <h1>Good Food. Good Mood.</h1>
        <p>Freshly brewed, freshly baked, always in style.</p>
        <span className="menu-hero-flourish">♡</span>
      </div>
    </section>
  );
}

function MenuPagePromo() {
  return (
    <section className="menu-page-promo">
      <div>
        <h2>Craving something special?</h2>
        <p>
          Make a reservation and enjoy your favourites at COSCO.
        </p>
      </div>

      <a href="/reserve" className="btn btn-light">
        Book a Table →
      </a>

      <span className="menu-promo-signoff">
        See you soon ♡
      </span>
    </section>
  );
}

function MenuPage() {
  return (
    <main className="menu-page">
      <MenuPageHero />
      <Menu fullPage />
      <MenuPagePromo />
    </main>
  );
}

export default MenuPage;
