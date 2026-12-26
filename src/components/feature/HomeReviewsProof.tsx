import { Phone, Star } from "lucide-react";

const reviewTowns = ["Troy", "Halfmoon", "Slingerlands", "Newtonville", "Latham"];

export default function HomeReviewsProof() {
  return (
    <section className="review-proof" id="review-proof" aria-labelledby="review-proof-title">
      <div className="container">
        <article className="testimonial-note__card review-proof__card">
          <div className="testimonial-note__intro">
            <div className="section-label">
              <span className="section-label__line" />
              Pro Referral reviews
            </div>
            <p className="testimonial-note__stars">
              <span className="testimonial-note__star-icons" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} className="h-4 w-4" fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
                ))}
              </span>
              <span className="sr-only">5 out of 5 stars</span>
            </p>
            <p className="review-proof__star-note">Five stars from homeowners across the Capital Region.</p>
          </div>
          <div className="testimonial-note__quote review-proof__body">
            <h2 id="review-proof-title">Rated 5 Stars by Home Depot Pro Referral Customers</h2>
            <p>
              Top-reviewed contractor in the Capital Region — rated 5 stars by Home Depot Pro Referral customers.
            </p>
            <p>
              RDP Construction Company is a Home Depot Pro Referral pro, and homeowners across the
              Capital Region have given RDP 5-star customer reviews for kitchen, bathroom and interior
              remodeling work. The testimonials on this page are from Pro Referral customers in towns
              including Troy, Halfmoon, Slingerlands, Newtonville and Latham, NY.
            </p>
            <ul className="review-proof__towns" aria-label="Towns where Pro Referral customers reviewed RDP">
              {reviewTowns.map((town) => (
                <li key={town}>{town}</li>
              ))}
            </ul>
            <p className="review-proof__note">
              Home Depot Pro Referral is a customer-to-pro referral service. Being listed there, or
              receiving a review through it, is not an endorsement or sponsorship of RDP Construction
              Company by The Home Depot.
            </p>
            <div className="local-service__actions">
              <a href="tel:5184613771" className="local-service__call">
                <Phone /> CALL (518) 461-3771 — FREE ESTIMATES
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}