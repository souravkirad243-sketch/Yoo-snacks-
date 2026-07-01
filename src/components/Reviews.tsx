import { reviews } from '../data';

export default function Reviews() {
  return (
    <section className="section reviews-section" id="reviews">
      <div className="container">
        <div className="section-heading centered">
          <h2>What Foodies Say</h2>
          <div className="rating-row">
            <Stars />
            <span>4.9/5 Average Rating</span>
          </div>
        </div>
        <div className="reviews-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <div className="review-top">
                <Stars small />
                <span>{review.time}</span>
              </div>
              <div className="review-author">
                <strong>{review.name}</strong>
                <span>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    verified
                  </span>
                  Verified
                </span>
              </div>
              <p>"{review.text}"</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stars({ small = false }: { small?: boolean }) {
  return (
    <div className={small ? 'stars small' : 'stars'} aria-label="5 star rating">
      {Array.from({ length: 5 }).map((_, index) => (
        <span className="material-symbols-outlined" key={index} aria-hidden="true">
          star
        </span>
      ))}
    </div>
  );
}
