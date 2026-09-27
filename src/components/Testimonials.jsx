import React from "react";
import { testimonials } from "../data/content";
import "./Testimonials.css";

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="section-head">
          <span className="kicker">Testimonials</span>
          <h2>Client words &amp; trust.</h2>
          <p>
            Delivering clean code, reliable delivery, and practical digital
            solutions for founders and businesses.
          </p>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((t) => (
            <div key={t.id} className="testimonial-card">
              <div className="testimonial-card__header">
                <div className="testimonial-card__stars" aria-label={`${t.rating} out of 5 stars`}>
                  {[...Array(t.rating || 5)].map((_, i) => (
                    <svg
                      key={i}
                      className="star-icon"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="testimonial-card__platform">{t.platform}</span>
              </div>

              <blockquote className="testimonial-card__quote">
                "{t.quote}"
              </blockquote>

              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar" aria-hidden="true">
                  {t.author.charAt(0)}
                </div>
                <div className="testimonial-card__meta">
                  <span className="testimonial-card__name">{t.author}</span>
                  <span className="testimonial-card__role">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
