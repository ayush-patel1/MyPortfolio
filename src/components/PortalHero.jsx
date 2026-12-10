import React from 'react';
import { personalInfo } from '../data/portfolioData';
import './PortalHero.css';

const PortalHero = () => {
  const tiltPortrait = (event) => {
    if (event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    const layer = event.currentTarget;
    const box = layer.getBoundingClientRect();
    if (!box.width || !box.height) return;
    layer.style.setProperty('--portrait-yaw', ((event.clientX - box.left) / box.width * 8 - 4) + 'deg');
    layer.style.setProperty('--portrait-pitch', (4 - (event.clientY - box.top) / box.height * 8) + 'deg');
  };

  const resetPortrait = (event) => {
    event.currentTarget.style.removeProperty('--portrait-yaw');
    event.currentTarget.style.removeProperty('--portrait-pitch');
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <section className="portal-section" id="hero" aria-labelledby="hero-title">
      <div className="portal-stage portal-stage-static">
        <div className="portal-static-layout">
          <div className="portal-title-wrapper portal-title-wrapper-open portal-static-copy">
            <p className="portal-eyebrow">
              <span className="hero-eyebrow-rule" aria-hidden="true" />
              FULL STACK / AGENTIC AI DEVELOPER
            </p>

            <h1 className="portal-title" id="hero-title">
              <span className="portal-title-solid">AYUSH</span>
              <span className="portal-title-outline">PATEL<span className="title-amber-dot">.</span></span>
            </h1>

            <p className="portal-headline">{personalInfo.heroHeadline}</p>
            <p className="portal-supporting">{personalInfo.heroSupporting}{' '}<a className="intro-resume" href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer">View résumé ↗</a></p>

            <div className="hero-ctas">
              <button
                className="hero-btn hero-btn-primary"
                onClick={() => scrollToSection('work')}
              >
                Explore selected work <span aria-hidden="true">↗</span>
              </button>
              <button
                className="hero-btn hero-btn-secondary"
                onClick={() => scrollToSection('contact')}
              >
                Get in touch
              </button>
            </div>

          </div>

          <div className="portal-image-layer portal-static-image" onPointerMove={tiltPortrait} onPointerLeave={resetPortrait} onPointerCancel={resetPortrait}>
            <figure className="portal-photo-frame">
              <img
                src="/images/ayush-hero.jpg"
                alt="Ayush Patel standing outdoors"
                className="portal-bg-img"
                width="698"
                height="1024"
                fetchPriority="high"
              />
              <span className="photo-frame-border" aria-hidden="true" />
            </figure>
            <div className="hero-photo-caption" aria-hidden="true">
              <span className="hero-caption-line" />
              <span>A NOTE IN PROGRESS</span>
            </div>
            <svg className="hero-handdrawn-mark" viewBox="0 0 110 90" fill="none" aria-hidden="true">
              <path d="M8 66C22 16 70 3 98 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M82 17L99 28L93 45" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortalHero;
