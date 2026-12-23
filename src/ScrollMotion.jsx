import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import './ScrollMotion.css';

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function ScrollMotion({ children }) {
  const root = useRef(null);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add({ motion: '(prefers-reduced-motion: no-preference)', mobile: '(max-width: 767px)' }, context => {
      if (!context.conditions.motion) return;
      const scope = root.current;
      const mobile = context.conditions.mobile;
      const scrub = mobile ? .18 : .22;
      const distance = mobile ? 12 : 24;
      const heading = scope.querySelector('#work-heading');
      const hero = scope.querySelector('.hero');
      const splits = [];
      function split(element, isHero) {
        splits.push(SplitText.create(element, {
          type: 'lines,words,chars', mask: 'lines', autoSplit: true,
          onSplit(self) {
            const timeline = gsap.timeline({ scrollTrigger: {
              trigger: isHero ? hero : element,
              start: isHero ? 'top top' : 'clamp(top 90%)',
              end: isHero ? 'bottom 20%' : 'clamp(bottom 10%)',
              scrub, invalidateOnRefresh: true
            } });
            if (isHero) {
              timeline.to(self.chars, { yPercent: mobile ? -35 : -65, opacity: 0, ease: 'power2.in', duration: .65, stagger: { amount: .16 } }, .19);
            } else {
              timeline.fromTo(self.chars, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .24, ease: 'power3.out', stagger: { amount: .07 } }, 0)
                .to(self.chars, { yPercent: -45, opacity: 0, duration: .14, ease: 'power2.in', stagger: { amount: .04 } }, .82);
            }
            return timeline;
          }
        }));
      }
      split(scope.querySelector('#hero-title'), true);
      split(heading, false);
      gsap.to(scope.querySelectorAll('.hero-index, .hero-content > .eyebrow, .vertical-label'), {
        opacity: 0, y: -distance, ease: 'power2.in',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 45%', scrub }
      });
      scope.querySelectorAll('.section-top .eyebrow, .section-caption').forEach(element => {
        gsap.timeline({ scrollTrigger: { trigger: element, start: 'clamp(top 90%)', end: 'clamp(bottom 10%)', scrub } })
          .fromTo(element, { opacity: 0, y: distance }, { opacity: 1, y: 0, duration: .28, ease: 'power2.out' })
          .to(element, { opacity: 0, y: -distance / 2, duration: .16, ease: 'power2.in' }, .84);
      });
      // The final section remains visible at the end of the document.
      gsap.fromTo(scope.querySelector('.carousel-wrap'), { opacity: 0, y: distance }, {
        opacity: 1, y: 0, ease: 'power2.out',
        scrollTrigger: { trigger: scope.querySelector('.carousel-wrap'), start: 'clamp(top 95%)', end: 'clamp(top 65%)', scrub }
      });
      let active = true;
      document.fonts.ready.then(() => { if (active) ScrollTrigger.refresh(); });
      return () => { active = false; splits.forEach(item => item.revert()); };
    }, root);
    return () => media.revert();
  }, []);
  return <div ref={root} className="scroll-motion">{children}</div>;
}
