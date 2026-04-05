import { useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const useLenis = () => {
  const lenisRef = useRef(null);

  useEffect(() => {
    try {
      // Initialize Lenis
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      });

      lenisRef.current = lenis;

      // Connect Lenis to GSAP ScrollTrigger
      lenis.on('scroll', ScrollTrigger.update);

      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });

      gsap.ticker.lagSmoothing(0);

      // Add lenis class to html element
      document.documentElement.classList.add('lenis');

      return () => {
        lenis.destroy();
        document.documentElement.classList.remove('lenis');
      };
    } catch (error) {
      console.warn('Lenis failed to initialize:', error);
    }
  }, []);

  return lenisRef;
};

export default useLenis;
