
export default function ProductCard({
  product,
  index = 0,
  onAddToCart
}) {
  return (
    <article
      className="product-card"
      data-reveal="up"
      data-delay={index}
    >
      <a href="#contact" className="product-image">

        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
        />

        <span className="product-label">
          KOHINOOR EXCLUSIVE
        </span>

      </a>

      <div className="product-info">

        <div>
          <span className="product-category">
            {product.category}
          </span>

          <h3>{product.name}</h3>

          <strong>{product.price}</strong>
        </div>

        <button
          className="add-button"
          type="button"
          onClick={onAddToCart}
          aria-label={`Add ${product.name} to bag`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 8h14l1.2 13H3.8L5 8Z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2M12 12v5m-2.5-2.5h5" />
          </svg>
          <span>Add to bag</span>
        </button>

      </div>
    </article>
  );
}
