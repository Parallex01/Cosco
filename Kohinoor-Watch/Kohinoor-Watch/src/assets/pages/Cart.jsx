import { useEffect } from "react";

import AnnouncementBar from "../../components/AnnouncementBar";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import { formatINR, getCartSubtotal } from "../../data/cart";
import "./Cart.css";

function ShoppingBagIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M10 17h28l2.5 26h-33L10 17Z" />
      <path d="M17 18v-5a7 7 0 0 1 14 0v5" />
    </svg>
  );
}

export default function Cart({
  cartCount,
  cartItems,
  onQuantityChange,
  onRemove,
}) {
  const subtotal = getCartSubtotal(cartItems);

  useEffect(() => {
    document.title = "Your Shopping Bag | Kohinoor Watches";
  }, []);

  return (
    <div className="cart-page">
      <AnnouncementBar />
      <Navbar cartCount={cartCount} isCartPage isInnerPage />

      <main>
        <header className="cart-hero">
          <span className="cart-eyebrow">THE KOHINOOR EDIT</span>
          <h1>Your Shopping Bag</h1>
          <p>Considered pieces, selected for you.</p>
        </header>

        <section className="cart-content" aria-labelledby="cart-section-title">
          <div className="cart-content-heading">
            <div>
              <span className="cart-section-eyebrow">YOUR SELECTION</span>
              <h2 id="cart-section-title">
                {cartCount === 1 ? "One timepiece" : `${cartCount} timepieces`}
              </h2>
            </div>
            <a className="cart-continue-link" href="/collections">
              CONTINUE SHOPPING <span aria-hidden="true">→</span>
            </a>
          </div>

          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <ShoppingBagIcon />
              <h2>Your bag is waiting</h2>
              <p>Explore the collection and find a timepiece that feels like yours.</p>
              <a className="cart-primary-link" href="/collections">
                EXPLORE THE COLLECTION <span aria-hidden="true">→</span>
              </a>
            </div>
          ) : (
            <div className="cart-layout">
              <section className="cart-items" aria-label="Items in your shopping bag">
                {cartItems.map((item) => (
                  <article className="cart-item" key={item.id}>
                    <div className="cart-item-image">
                      <img src={item.image} alt={item.imageAlt || item.name} />
                    </div>

                    <div className="cart-item-details">
                      <span className="cart-item-category">{item.category}</span>
                      <h3>{item.name}</h3>
                      <p className="cart-item-price">{item.price}</p>

                      <div className="cart-item-actions">
                        <div
                          className="cart-quantity"
                          role="group"
                          aria-label={`Quantity: ${item.quantity}`}
                        >
                          <button
                            type="button"
                            aria-label={`Decrease ${item.name} quantity`}
                            disabled={item.quantity <= 1}
                            onClick={() =>
                              onQuantityChange(item.id, item.quantity - 1)
                            }
                          >
                            −
                          </button>
                          <span aria-live="polite">{item.quantity}</span>
                          <button
                            type="button"
                            aria-label={`Increase ${item.name} quantity`}
                            onClick={() =>
                              onQuantityChange(item.id, item.quantity + 1)
                            }
                          >
                            +
                          </button>
                        </div>

                        <button
                          className="cart-remove"
                          type="button"
                          onClick={() => onRemove(item.id)}
                        >
                          REMOVE
                        </button>
                      </div>
                    </div>

                    <strong className="cart-item-total">
                      {formatINR(
                        Number(item.price.replace(/[^\d]/g, "")) *
                          item.quantity
                      )}
                    </strong>
                  </article>
                ))}
              </section>

              <aside className="cart-summary" aria-label="Order summary">
                <span className="cart-section-eyebrow">ORDER SUMMARY</span>
                <h2>A considered choice.</h2>

                <div className="cart-summary-row">
                  <span>Items</span>
                  <span>{cartCount}</span>
                </div>
                <div className="cart-summary-row cart-subtotal">
                  <strong>Subtotal</strong>
                  <strong>{formatINR(subtotal)}</strong>
                </div>

                <p className="cart-checkout-note">
                  This is a shopping demo. Checkout and payment are not connected.
                </p>
                <button className="cart-checkout-button" type="button" disabled>
                  CHECKOUT COMING SOON
                </button>
                <a className="cart-back-link" href="/">
                  RETURN TO THE HOMEPAGE
                </a>
              </aside>
            </div>
          )}
        </section>
      </main>

      <Footer isInnerPage />
    </div>
  );
}