import React, { useRef, useState } from "react";
import { projects } from "../data/content";
import learnliaShot from "../assets/project-learnlia.png";
import inivayalShot from "../assets/project-inivayal.png";
import stockscopeShot from "../assets/project-stockscope.png";
import "./Work.css";

const shots = {
  learnlia: { src: learnliaShot, url: "learnlia.com" },
  inivayal: { src: inivayalShot, url: "inivayal.in" },
  stockscope: { src: stockscopeShot, url: "stockscope · in development" },
};

export default function Work() {
  const sliderRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const cards = container.children;
    if (!cards || cards.length === 0) return;

    const scrollLeft = container.scrollLeft;
    let closestIndex = 0;
    let minDiff = Infinity;

    for (let i = 0; i < projects.length; i++) {
      const card = cards[i];
      if (card) {
        const diff = Math.abs(card.offsetLeft - container.offsetLeft - scrollLeft);
        if (diff < minDiff) {
          minDiff = diff;
          closestIndex = i;
        }
      }
    }
    setActiveIndex(closestIndex);
  };

  const scrollToCard = (index) => {
    if (!sliderRef.current) return;
    const card = sliderRef.current.children[index];
    if (card) {
      card.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    }
  };

  return (
    <section id="work">
      <div className="container">
        <div className="section-head">
          <span className="kicker">Selected Work</span>
          <h2>Built for the real world.</h2>
          <p>
            No filler projects — these are live products and client sites
            we've actually built and shipped.
          </p>
        </div>

        <div className="work__grid" ref={sliderRef} onScroll={handleScroll}>
          {projects.map((p) => {
            const shot = p.image ? shots[p.image] : null;
            return (
              <article key={p.id} className={`work-card ${shot ? "work-card--has-shot" : ""}`}>
                {shot && (
                  <div className="frame work-card__frame">
                    <div className="frame__bar">
                      <span />
                      <span />
                      <span />
                      <span className="frame__url">{shot.url}</span>
                    </div>
                    <img className="frame__shot" src={shot.src} alt={`${p.name} screenshot`} />
                  </div>
                )}

                <div className="work-card__body">
                  <div className="work-card__top">
                    <span className="work-card__type">{p.type}</span>
                    {p.status && <span className="work-card__status">{p.status}</span>}
                  </div>

                  <h3>{p.name}</h3>

                  <div className="work-card__psr">
                    {p.problem && (
                      <div className="psr-item">
                        <span className="psr-label">Problem:</span>
                        <p className="psr-text">{p.problem}</p>
                      </div>
                    )}
                    {p.solution && (
                      <div className="psr-item">
                        <span className="psr-label">Solution:</span>
                        <p className="psr-text">{p.solution}</p>
                      </div>
                    )}
                    {p.result && (
                      <div className="psr-item">
                        <span className="psr-label">Result:</span>
                        <p className="psr-text">{p.result}</p>
                      </div>
                    )}
                  </div>

                  {p.hireLink && (
                    <div className="work-card__hire-wrap">
                      <a
                        href={p.hireLink.url}
                        target="_blank"
                        rel="noreferrer"
                        className="work-card__hire-link"
                      >
                        {p.hireLink.text}
                      </a>
                    </div>
                  )}

                  {p.tags && p.tags.length > 0 && (
                    <div className="work-card__tags">
                      {p.tags.map((tag) => (
                        <span key={tag} className="work-card__tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="work-card__actions">
                    {p.url ? (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-ghost work-card__action-btn"
                      >
                        Live Site ↗
                      </a>
                    ) : (
                      <span className="work-card__action-badge">Private Build</span>
                    )}

                    {p.github ? (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-ghost work-card__action-btn"
                      >
                        GitHub ↗
                      </a>
                    ) : (
                      <span className="work-card__action-badge">Private Repo</span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="work__dots" role="tablist" aria-label="Project cards navigation">
          {projects.map((p, index) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={activeIndex === index}
              aria-label={`Go to project ${index + 1}: ${p.name}`}
              className={`work__dot ${activeIndex === index ? "work__dot--active" : ""}`}
              onClick={() => scrollToCard(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
