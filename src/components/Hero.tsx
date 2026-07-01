type HeroProps = {
  onShopClick: () => void;
};

export default function Hero({ onShopClick }: HeroProps) {
  return (
    <section className="hero section" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Premium Indian Homemade</span>
          <h1>
            Fresh Homemade Snacks Delivered <span>Pan-India</span>
          </h1>
          <p>
            100% fresh, hygienic and homemade snacks made with love. Authentic
            flavors straight from our home kitchen to yours.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary" type="button" onClick={onShopClick}>
              Shop Now
            </button>
            <a
              className="btn btn-whatsapp"
              href="https://wa.me/919999999999?text=Hi%20Snacks%20Yoo%2C%20I%20want%20to%20place%20an%20order."
              target="_blank"
              rel="noreferrer"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                whatshot
              </span>
              WhatsApp Order
            </a>
          </div>
        </div>
        <div className="hero-media">
          <img src="/assets/hero-snacks.jpg" alt="Premium red snack pouch with crunchy Indian snacks" />
        </div>
      </div>
      <div className="trust-band">
        <div className="container trust-grid">
          {[
            ['home', 'Fresh & Homemade'],
            ['clean_hands', 'Hygienic Prep'],
            ['local_shipping', 'Pan-India Delivery'],
            ['groups', '13K+ On Instagram'],
          ].map(([icon, label]) => (
            <div className="trust-item" key={label}>
              <span className="material-symbols-outlined" aria-hidden="true">
                {icon}
              </span>
              <strong>{label}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
