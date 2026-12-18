
const features = [
  {
    icon: "◇",
    title: "Premium Craftsmanship",
    detail: "Made with attention to detail"
  },
  {
    icon: "♢",
    title: "2 Years Warranty",
    detail: "Confidence in every second"
  },
  {
    icon: "↗",
    title: "Free Shipping",
    detail: "Delivered to your doorstep"
  }
];

export default function Features() {
  return (
    <section className="features-strip" id="features">
      <div className="features-inner container">

        {features.map((feature, index) => (
          <div
            className="feature-item"
            data-reveal="up"
            data-delay={index}
            key={feature.title}
          >
            <span className="feature-icon">
              {feature.icon}
            </span>

            <div>
              <h3>{feature.title}</h3>
              <p>{feature.detail}</p>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}
