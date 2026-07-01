export default function Story() {
  return (
    <section className="section story-section" id="story">
      <div className="container story-grid">
        <div className="story-media">
          <img src="/assets/founder.jpg" alt="Young founder in an apron in a home kitchen" />
          <blockquote>Every snack is made with the same love as my first batch.</blockquote>
        </div>
        <div className="story-copy">
          <h2>Meet the 14-Year-Old Behind the Brand</h2>
          <p>
            What started as a simple hobby in a home kitchen has blossomed into a
            pan-India movement of taste and hygiene. Driven by a passion for
            authentic Indian snacks and a vision to bring Ghar ka Swad to everyone,
            Snacks Yoo represents the new age of Indian entrepreneurship.
          </p>
          <p>
            We do not use preservatives, and we do not use low-quality oils. We use
            recipes passed down through generations, prepared with modern hygiene
            standards.
          </p>
          <a className="text-link" href="#faq">
            Read Our Full Story
            <span className="material-symbols-outlined" aria-hidden="true">
              chevron_right
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
