import React from 'react';

const reviews = [
  {
    name: "Priya Sharma",
    avatar: "/images/reviewer-1.jpg",
    city: "Mumbai",
    rating: 5,
    tag: "Cockroach Control",
    text: `"Absolutely fantastic service! Our kitchen was infested with cockroaches for months. After PestControlNearMe's treatment, we haven't seen a single cockroach in 4 months. The technician was professional, punctual and very thorough. Highly recommend!"`,
    date: "12 Jan 2026",
    fallbackInitial: "P"
  },
  {
    name: "Rajesh Kumar",
    avatar: "/images/reviewer-2.jpg",
    city: "Delhi",
    rating: 5,
    tag: "Termite Control",
    text: `"Discovered termite damage in my antique wooden furniture. The team came same day and did a comprehensive treatment. Their post-construction termite treatment was very thorough. Excellent work and great value for money."`,
    date: "28 Feb 2026",
    fallbackInitial: "R"
  },
  {
    name: "Anita Desai",
    avatar: "/images/reviewer-3.jpg",
    city: "Pune",
    rating: 5,
    tag: "Bed Bug Control",
    text: `"We were suffering from bed bug bites for weeks. Called PestControlNearMe and they responded within hours. The technician used heat treatment which completely eliminated all bed bugs. We sleep peacefully now!"`,
    date: "03 Jan 2026",
    fallbackInitial: "A"
  },
  {
    name: "Suresh Patel",
    avatar: "/images/reviewer-4.jpg",
    city: "Ahmedabad",
    rating: 5,
    tag: "Rodent Control",
    text: `"Rats were damaging our office electrical wiring. This team did an amazing job with bait stations and sealing entry points. No rat activity since treatment. Professional service at a very reasonable price."`,
    date: "15 Jan 2026",
    fallbackInitial: "S"
  },
  {
    name: "Meena Iyer",
    avatar: "/images/reviewer-5.jpg",
    city: "Bangalore",
    rating: 5,
    tag: "Mosquito Control",
    text: `"Mosquito problem was unbearable in our society. PestControlNearMe treated the entire complex including breeding sites. The difference was noticeable immediately. Now we enjoy evenings on our terrace without mosquito troubles!"`,
    date: "20 Feb 2026",
    fallbackInitial: "M"
  },
  {
    name: "Vikram Singh",
    avatar: "/images/reviewer-6.jpg",
    city: "Hyderabad",
    rating: 4,
    tag: "Termite Control",
    text: `"Very professional service for termite control in my newly constructed home. The technician explained every step of the treatment process. Minor delay in scheduling but the treatment quality was excellent."`,
    date: "08 Feb 2026",
    fallbackInitial: "V"
  }
];

export default function ReviewsSection() {
  return (
    <section className="reviews-section section-pad bg-light" aria-label="Customer Reviews">
      <div className="container">
        <div className="section-header text-center">
          <p className="section-tag">What Customers Say</p>
          <h2 className="section-title">4.9 ★ Rating from 10,000+ Reviews</h2>
          <p className="section-desc">Read what our satisfied customers say about our pest control services across India.</p>
          <div className="overall-rating">
            <div className="rating-score">
              <span className="score-num">4.9</span>
              <div className="stars">★★★★★</div>
              <span className="score-label">Overall Rating</span>
            </div>
            <div className="rating-breakdown">
              <div className="rating-bar"><span>5 ★</span><div className="bar"><div className="fill" style={{ width: '88%' }}></div></div><span>88%</span></div>
              <div className="rating-bar"><span>4 ★</span><div className="bar"><div className="fill" style={{ width: '8%' }}></div></div><span>8%</span></div>
              <div className="rating-bar"><span>3 ★</span><div className="bar"><div className="fill" style={{ width: '3%' }}></div></div><span>3%</span></div>
              <div className="rating-bar"><span>2 ★</span><div className="bar"><div className="fill" style={{ width: '1%' }}></div></div><span>1%</span></div>
              <div className="rating-bar"><span>1 ★</span><div className="bar"><div className="fill" style={{ width: '0%' }}></div></div><span>0%</span></div>
            </div>
          </div>
        </div>
        
        <div className="reviews-grid" itemScope itemType="https://schema.org/ItemList">
          {reviews.map((review, index) => (
            <article className="review-card" itemScope itemType="https://schema.org/Review" itemProp="itemListElement" key={index}>
              <div itemProp="itemReviewed" itemScope itemType="https://schema.org/LocalBusiness">
                <meta itemProp="name" content="PestControlNearMe" />
                <meta itemProp="url" content="https://pestcontrolnearme.co" />
              </div>
              <div className="review-header">
                <div className="reviewer-avatar">
                  <img src={review.avatar} alt={review.name} width="56" height="56" loading="lazy"
                    onError={(e) => e.target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 56 56'%3E%3Ccircle cx='28' cy='28' r='28' fill='%230ea5e9'/%3E%3Ctext x='28' y='35' text-anchor='middle' fill='white' font-size='22' font-family='Arial'%3E${review.fallbackInitial}%3C/text%3E%3C/svg%3E`} />
                </div>
                <div className="reviewer-info">
                  <span itemProp="author" itemScope itemType="https://schema.org/Person">
                    <strong className="reviewer-name" itemProp="name">{review.name}</strong>
                  </span>
                  <span className="reviewer-city">📍 {review.city}</span>
                </div>
                <div className="review-stars" aria-label={`${review.rating} out of 5 stars`} itemProp="reviewRating" itemScope itemType="https://schema.org/Rating">
                  <meta itemProp="ratingValue" content={review.rating.toString()} />
                  <meta itemProp="bestRating" content="5" />
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < review.rating ? "star-filled" : "star-empty"}>★</span>
                  ))}
                </div>
              </div>
              <div className="review-service-tag">{review.tag}</div>
              <p className="review-text" itemProp="reviewBody">{review.text}</p>
              <footer className="review-footer">
                <time className="review-date" dateTime={review.date}>{review.date}</time>
                <span className="review-verified">✅ Verified Customer</span>
              </footer>
            </article>
          ))}
        </div>

        <div className="text-center mt-4">
          <a href="https://www.google.com/search?q=PestControlNearMe+reviews" 
            target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            Read All Google Reviews →
          </a>
        </div>
      </div>
    </section>
  );
}
