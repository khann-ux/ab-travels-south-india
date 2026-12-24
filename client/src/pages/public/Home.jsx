// =============================================
// Home Page Component
// =============================================

import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { SplitText } from 'gsap/SplitText';
import * as THREE from 'three';
import GLOBE from 'vanta/dist/vanta.globe.min';
import PriceCalculator from '../../components/calculator/PriceCalculator';
import '../../App.css';

gsap.registerPlugin(ScrollTrigger, MorphSVGPlugin, DrawSVGPlugin, SplitText);

export default function Home() {
  const [reviews, setReviews] = useState([]);
  const pageRef = useRef(null);
  const vantaRef = useRef(null);

  useEffect(() => {
    // Load approved reviews
    fetch('/api/public/reviews')
      .then(res => res.json())
      .then(data => setReviews(data))
      .catch(err => console.error('Error loading reviews:', err));
  }, []);

  // Vanta.js 3D Globe Hero Background
  useEffect(() => {
    let vantaEffect = null;
    if (vantaRef.current) {
      try {
        window.THREE = THREE;
        vantaEffect = GLOBE({
          el: vantaRef.current,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 1.0,
          scaleMobile: 1.0,
          color: 0xe8c547,
          color2: 0x1a3a8f,
          backgroundColor: 0x050e2b,
          size: 1.15,
        });
      } catch (err) {
        console.warn('Vanta WebGL fallback active:', err);
      }
    }

    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, []);

  // GSAP Entrance, convertToPath + DrawSVG Title, Text Masking & ScrollTrigger Animations
  useEffect(() => {
    const splits = [];
    const ctx = gsap.context(() => {
      // 1. Convert SVG shapes to <path> via MorphSVGPlugin.convertToPath() and draw them
      const convertedPaths = MorphSVGPlugin.convertToPath('.hero-svg-shape');
      if (convertedPaths && convertedPaths.length) {
        gsap.from(convertedPaths, {
          drawSVG: 0,
          duration: 1.2,
          stagger: 0.12,
          delay: 0.35,
          ease: 'power2.inOut',
        });
      }

      // 2. Hero Title masked character reveal ("AB Travels South India")
      const eyebrowSplit = SplitText.create('.hero-eyebrow-line', {
        type: 'words',
        mask: 'words',
      });
      const brandSplit = SplitText.create('.hero-title-brand', {
        type: 'chars,words',
        mask: 'chars',
      });
      const subtitleSplit = SplitText.create('.hero-subtitle', {
        type: 'lines',
        mask: 'lines',
      });
      splits.push(eyebrowSplit, brandSplit, subtitleSplit);

      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .from(eyebrowSplit.words, {
          yPercent: 110,
          opacity: 0,
          duration: 0.7,
          stagger: 0.06,
        })
        .from(
          brandSplit.chars,
          {
            yPercent: 115,
            opacity: 0,
            duration: 0.75,
            stagger: 0.025,
          },
          '-=0.35'
        )
        .from(
          subtitleSplit.lines,
          {
            yPercent: 110,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
          },
          '-=0.35'
        )
        .from(
          '.hero-anim',
          {
            y: 26,
            opacity: 0,
            duration: 0.75,
            stagger: 0.12,
            clearProps: 'transform,opacity',
          },
          '-=0.35'
        );

      // Subtle hero scroll parallax
      gsap.to('.hero-content', {
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        y: 60,
        opacity: 0.25,
        ease: 'none',
      });

      // 3. Text masking reveal for all section headings, paragraphs, and card copy
      gsap.utils.toArray('.mask-reveal-text').forEach((el) => {
        const textSplit = SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
        });
        splits.push(textSplit);

        gsap.from(textSplit.lines, {
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          yPercent: 110,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
        });
      });

      // Calculator widget reveal
      gsap.from('.calculator-reveal', {
        scrollTrigger: {
          trigger: '.calculator-section',
          start: 'top 82%',
          once: true,
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      // Services cards staggered reveal
      gsap.from('.services-grid .service-card', {
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 82%',
          once: true,
        },
        y: 50,
        opacity: 0,
        duration: 0.75,
        stagger: 0.15,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Why Choose Us cards staggered reveal
      gsap.from('.features-grid .feature-card', {
        scrollTrigger: {
          trigger: '.features-grid',
          start: 'top 82%',
          once: true,
        },
        y: 40,
        scale: 0.96,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      // Testimonials section reveal
      gsap.from('.reviews-grid .review-card', {
        scrollTrigger: {
          trigger: '.testimonials',
          start: 'top 82%',
          once: true,
        },
        y: 35,
        opacity: 0,
        duration: 0.75,
        stagger: 0.15,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, pageRef);

    return () => {
      ctx.revert();
      splits.forEach((s) => s && s.revert && s.revert());
    };
  }, []);

  return (
    <div className="home-page" ref={pageRef}>
      {/* 1. Hero Banner with Vanta 3D Globe */}
      <section className="hero-section">
        <div ref={vantaRef} className="hero-vanta-bg" aria-hidden="true"></div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hero-eyebrow-line">Affordable Travel, Every Day</span>{' '}
            <span className="hero-title-brand">AB Travels South India</span>
          </h1>
          <svg
            className="hero-title-svg"
            viewBox="0 0 420 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <line
              className="hero-svg-shape"
              x1="16"
              y1="11"
              x2="190"
              y2="11"
              stroke="#e8c547"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle
              className="hero-svg-shape"
              cx="210"
              cy="11"
              r="5"
              stroke="#e8c547"
              strokeWidth="2.5"
            />
            <line
              className="hero-svg-shape"
              x1="230"
              y1="11"
              x2="404"
              y2="11"
              stroke="#e8c547"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
          <p className="hero-subtitle">
            Reliable, safe and comfortable local, airport and outstation transport at fair rates.
          </p>
          <div className="hero-buttons hero-anim">
            <Link to="/book" className="btn btn-primary pulse-gold-button font-bold">
              Book A Ride Now
            </Link>
            <Link to="/vehicles" className="btn btn-secondary">
              View Fleet Catalog
            </Link>
          </div>
          <div className="hero-features-strip hero-anim" style={{ marginTop: '30px', display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap', fontSize: '13px', color: 'rgba(255,255,255,0.9)' }}>
            <span>⚡ 24/7 Cab Service</span>
            <span>📍 Bangalore & South India</span>
            <span>⭐ Transparent Per-KM Rates</span>
            <span>💬 Instant WhatsApp Booking</span>
          </div>
        </div>
      </section>

      {/* 2. Instant Calculator Panel */}
      <section className="calculator-section section-padding">
        <div className="container">
          <div className="section-header">
            <h2 className="mask-reveal-text">Calculate Fares Instantly</h2>
            <p className="mask-reveal-text">Know your estimated pricing breakdown beforehand. Completely transparent billing with no hidden fees.</p>
          </div>
          <div className="calculator-reveal" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <PriceCalculator />
          </div>
        </div>
      </section>

      {/* 3. Services Shortcuts Grid */}
      <section className="services-section section-padding" style={{ backgroundColor: '#ffffff' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="mask-reveal-text">Affordable Transport Services</h2>
            <p className="mask-reveal-text">From quick airport transfers to comfortable outstation and group journeys.</p>
          </div>

          <div className="services-grid">
            <div className="service-card hover-lift">
              <img
                src="/vehicles/maruti-dzire.jpg"
                alt="Airport Transfers Swift Dzire"
                className="service-img"
              />
              <div className="service-info">
                <h3 className="mask-reveal-text">Airport Pickup & Drop</h3>
                <p className="mask-reveal-text">Timely pickup and drop services directly to and from domestic or international airport terminals in clean Dzire/Etios sedans.</p>
                <Link to="/services" className="btn btn-outline nav-btn">Learn More</Link>
              </div>
            </div>

            <div className="service-card hover-lift">
              <img
                src="/vehicles/toyota-innova-crysta.jpg"
                alt="Outstation Trips Innova Crysta"
                className="service-img"
              />
              <div className="service-info">
                <h3 className="mask-reveal-text">Outstation Journeys</h3>
                <p className="mask-reveal-text">Comfortable one-way or round-trip journeys across South India in premium Toyota Innova Crysta SUVs.</p>
                <Link to="/services" className="btn btn-outline nav-btn">Learn More</Link>
              </div>
            </div>

            <div className="service-card hover-lift">
              <img
                src="/vehicles/force-traveller-luxury.jpg"
                alt="Force Urbania / Traveller"
                className="service-img"
              />
              <div className="service-info">
                <h3 className="mask-reveal-text">Force Urbania & Travellers</h3>
                <p className="mask-reveal-text">Comfortable luxury AC Force Urbania and 12/17-seater Tempo Travellers for family tours and corporate group trips.</p>
                <Link to="/services" className="btn btn-outline nav-btn">Learn More</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="why-us section-padding">
        <div className="container">
          <div className="section-header">
            <h2 className="mask-reveal-text">Why Choose AB Travels South India</h2>
            <p className="mask-reveal-text">Safe drivers, clean vehicles and transparent service for every journey.</p>
          </div>

          <div className="features-grid">
            <div className="feature-card hover-scale">
              <span className="feature-icon">🛡️</span>
              <h3 className="mask-reveal-text">Safe & Trusted</h3>
              <p className="mask-reveal-text">GPS tracked cars, background-checked professional drivers, and comprehensive fleet maintenance checks.</p>
            </div>

            <div className="feature-card hover-scale">
              <span className="feature-icon">💎</span>
              <h3 className="mask-reveal-text">Clean, Comfortable Vehicles</h3>
              <p className="mask-reveal-text">Well-maintained vehicles with air conditioning and room for your luggage.</p>
            </div>

            <div className="feature-card hover-scale">
              <span className="feature-icon">💰</span>
              <h3 className="mask-reveal-text">Honest, Fair Pricing</h3>
              <p className="mask-reveal-text">Transparent pricing matrices. Pay per kilometer with no surprise add-ons. Flat rates for airports.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="testimonials section-padding">
        <div className="container">
          <div className="section-header">
            <h2 className="mask-reveal-text">What Our Customers Say</h2>
            <p className="mask-reveal-text">We pride ourselves on offering memorable experiences. Read reviews from our patrons.</p>
          </div>

          <div className="reviews-grid">
            {reviews.length > 0 ? (
              reviews.map(r => (
                <div key={r.id} className="review-card hover-scale">
                  <div className="stars">{"★".repeat(r.rating)}</div>
                  <p className="review-comment">"{r.comment}"</p>
                  <p className="reviewer-name">- {r.name}</p>
                </div>
              ))
            ) : (
              <>
                <div className="review-card hover-scale">
                  <div className="stars">★★★★★</div>
                  <p className="review-comment">"Excellent service! Booked Innova Crysta for outstation tour. Very polite driver and great comfort."</p>
                  <p className="reviewer-name">- Amit Verma</p>
                </div>
                <div className="review-card hover-scale">
                  <div className="stars">★★★★★</div>
                  <p className="review-comment">"The Tempo Traveller was in superb condition. Entire family enjoyed the trip. Seamless booking."</p>
                  <p className="reviewer-name">- Sunita Sharma</p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
