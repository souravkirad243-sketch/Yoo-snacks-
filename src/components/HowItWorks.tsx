const steps = [
  ['Choose Product', 'Browse our range of combos and individual packs.'],
  ['Add to Cart', 'Select your quantity and add your favorites to the basket.'],
  ['Pay Online/COD', 'Multiple secure payment options available for you.'],
  ['Get Delivered', 'Freshly packed snacks delivered right to your doorstep.'],
];

export default function HowItWorks() {
  return (
    <section className="section process-section">
      <div className="container">
        <div className="section-heading centered">
          <h2>How it Works</h2>
          <p>Your favorite snacks are just a few clicks away.</p>
        </div>
        <div className="steps-grid">
          {steps.map(([title, copy], index) => (
            <div className="step" key={title}>
              <span>{index + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
