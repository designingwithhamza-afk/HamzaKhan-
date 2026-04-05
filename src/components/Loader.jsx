import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { personalInfo } from '../data/portfolioData';

const Loader = ({ onComplete }) => {
  const [count, setCount] = useState(0);
  const loaderRef = useRef(null);
  const counterRef = useRef(null);
  const nameRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    // Check if already loaded this session
    const hasLoaded = sessionStorage.getItem('portfolioLoaded');
    if (hasLoaded) {
      onComplete();
      return;
    }

    // Counter animation
    const counterObj = { value: 0 };
    gsap.to(counterObj, {
      value: 100,
      duration: 2.5,
      ease: 'power2.out',
      onUpdate: () => {
        setCount(Math.round(counterObj.value));
      },
      onComplete: () => {
        // Wipe up transition
        gsap.to(loaderRef.current, {
          yPercent: -100,
          duration: 0.8,
          ease: 'power4.inOut',
          onComplete: () => {
            sessionStorage.setItem('portfolioLoaded', 'true');
            onComplete();
          }
        });
      }
    });

    // Name letter animation
    const nameLetters = nameRef.current.querySelectorAll('span');
    gsap.fromTo(nameLetters, 
      { y: 100, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.05,
        ease: 'power3.out',
        delay: 0.5
      }
    );

    // Progress bar animation
    gsap.fromTo(progressRef.current,
      { scaleX: 0 },
      { 
        scaleX: 1, 
        duration: 2.5, 
        ease: 'power2.out',
        transformOrigin: 'left center'
      }
    );
  }, [onComplete]);

  const name = personalInfo.name;

  return (
    <div 
      ref={loaderRef}
      className="fixed inset-0 bg-background z-[100] flex flex-col items-center justify-center"
    >
      {/* Counter */}
      <div ref={counterRef} className="mb-8">
        <span className="font-space text-[8rem] md:text-[12rem] font-light text-white/20 leading-none">
          {count.toString().padStart(3, '0')}
        </span>
      </div>

      {/* Name with letter animation */}
      <div 
        ref={nameRef}
        className="overflow-hidden mb-12"
      >
        <div className="font-syne text-3xl md:text-5xl font-bold text-white flex">
          {name.split('').map((letter, index) => (
            <span key={index} className="inline-block">
              {letter === ' ' ? '\u00A0' : letter}
            </span>
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-64 h-[2px] bg-white/10 overflow-hidden">
        <div 
          ref={progressRef}
          className="h-full bg-accent origin-left"
        />
      </div>

      {/* Loading text */}
      <p className="mt-6 text-muted text-sm tracking-widest uppercase">
        Loading Experience
      </p>
    </div>
  );
};

export default Loader;
