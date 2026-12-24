import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './DirectionalMarquee.css';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_ITEMS = [
  'AB TRAVELS SOUTH INDIA',
  'BANGALORE',
  'MYSORE',
  'COORG',
  'OOTY',
  'TIRUPATI',
  'CHENNAI',
  'TOYOTA INNOVA CRYSTA',
  'FORCE URBANIA',
  '24/7 CAB DISPATCH',
];

export default function DirectionalMarquee() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;

      const loopTween = gsap.to(track, {
        xPercent: -50,
        repeat: -1,
        duration: 24,
        ease: 'none',
      });

      let currentDir = 1;

      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const dir = self.direction === -1 ? -1 : 1;
          const velocityBoost = Math.min(Math.abs(self.getVelocity()) / 600, 2.5);
          if (dir !== currentDir || velocityBoost > 0.15) {
            currentDir = dir;
            gsap.to(loopTween, {
              timeScale: dir * (1 + velocityBoost),
              duration: 0.25,
              overwrite: true,
              onComplete: () => {
                gsap.to(loopTween, {
                  timeScale: currentDir,
                  duration: 0.6,
                  ease: 'power2.out',
                });
              },
            });
          }
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const renderTrackItems = (prefix) =>
    MARQUEE_ITEMS.map((item, idx) => (
      <span key={`${prefix}-${idx}`} className="marquee-item">
        <span className="marquee-text">{item}</span>
        <span className="marquee-dot" aria-hidden="true">✦</span>
      </span>
    ));

  return (
    <section className="directional-marquee-section" ref={containerRef} aria-label="Destinations and Fleet Highlights">
      <div className="marquee-viewport">
        <div className="marquee-track" ref={trackRef}>
          <div className="marquee-group">{renderTrackItems('a')}</div>
          <div className="marquee-group" aria-hidden="true">{renderTrackItems('b')}</div>
        </div>
      </div>
    </section>
  );
}
