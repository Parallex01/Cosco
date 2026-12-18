
import { useState } from "react";

import AnnouncementBar from "./components/AnnouncementBar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import CollectionCard from "./components/CollectionCard";
import ProductCard from "./components/Productcard";
import Brandstory from "./components/Brandstory";
import Craftmanship from "./components/Craftmanship";
import Footer from "./components/Footer";
import About from "./assets/pages/About";
import Contact from "./assets/pages/Contact";
import Collection from "./assets/pages/Collections";
import Cart from "./assets/pages/Cart";
import {
  addCartItem,
  getCartCount,
  readCart,
  removeCartItem,
  updateCartItemQuantity
} from "./data/cart";

import useScrollReveal from "./hook/UseScrollReveal";
const collections = [
  {
    title: "Classic Collection",
    subtitle: "Elegance that never fades",
    image: "/image/bg1.jpeg",
    overlayArtwork: "classic",
    tag: "TIMELESS DESIGN"
  },
  {
    title: "Sport Collection",
    subtitle: "Made for every ambition",
    image: "/image/bg1.jpeg",
    tag: "BOLD PERFORMANCE"
  },
  {
    title: "Luxury Collection",
    subtitle: "A statement of prestige",
    image: "/image/bg1.jpeg",
    overlayArtwork: "luxury",
    tag: "REFINED LUXURY"
  }
];

const products = [
  {
    name: "The Royal Burgundy",
    category: "Classic Collection",
    price: "₹12,999",
    image: "/image/bg1.jpeg"
  },
  {
    name: "The Midnight Chronograph",
    category: "Sport Collection",
    price: "₹15,499",
    image: "/image/bg1.jpeg"
  },
  {
    name: "The Golden Heritage",
    category: "Luxury Collection",
    price: "₹18,999",
    image: "/image/bg1.jpeg"
  }
];

export default function App() {
  useScrollReveal();

  const [cartItems, setCartItems] = useState(readCart);
  const cartCount = getCartCount(cartItems);

  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";

  const handleAddToCart = (product) => {
    setCartItems(addCartItem(product));
    window.location.assign("/cart");
  };

  const handleQuantityChange = (id, quantity) => {
    setCartItems(updateCartItemQuantity(id, quantity));
  };

  const handleRemoveFromCart = (id) => {
    setCartItems(removeCartItem(id));
  };

  if (currentPath === "/about") {
    return <About cartCount={cartCount} />;
  }

  if (currentPath === "/collections") {
    return (
      <Collection
        cartCount={cartCount}
        onAddToCart={handleAddToCart}
      />
    );
  }

  if (currentPath === "/cart") {
    return (
      <Cart
        cartCount={cartCount}
        cartItems={cartItems}
        onQuantityChange={handleQuantityChange}
        onRemove={handleRemoveFromCart}
      />
    );
  }

  if (currentPath === "/contact") {
    return <Contact cartCount={cartCount} />;
  }

  return (
    <>
      <AnnouncementBar />

      <Navbar cartCount={cartCount} />

      <main>
        <Hero />

        <Features />

        <section className="collections-section section-pad" id="collections">
          <div className="section-intro" data-reveal="left">
            <span className="eyebrow">ELEVATE YOUR STYLE</span>

            <h2>
              Discover Timeless
              <br />
              <em>Collections</em>
            </h2>

            <p>
              From classic elegance to modern sophistication,
              find the perfect Kohinoor watch for every moment.
            </p>

            <a className="text-link" href="/collections">
              Explore all watches ↗
            </a>
          </div>

          <div className="collection-grid">
            {collections.map((item, index) => (
              <CollectionCard
                key={item.title}
                item={item}
                index={index}
              />
            ))}
          </div>
        </section>

        <section className="bestsellers-section section-pad" id="bestsellers">
          <div className="section-heading" data-reveal="up">
            <div>
              <span className="eyebrow">THE KOHINOOR EDIT</span>
              <h2>
                Selected <em>Timepieces</em>
              </h2>
            </div>

            <a className="text-link" href="#collections">
              View collections ↗
            </a>
          </div>

          <div className="product-grid">
            {products.map((product, index) => (
              <ProductCard
                key={product.name}
                product={product}
                index={index}
                onAddToCart={() => handleAddToCart(product)}
              />
            ))}
          </div>
        </section>

        <Brandstory />

        <Craftmanship />
      </main>

      <Footer />

    </>
  );
}
