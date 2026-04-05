import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { personalInfo } from '../data/portfolioData';
import ParticleBackground from './ParticleBackground';

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const taglineRef = useRef(null);
  const buttonsRef = useRef(null);
  const scrollIndicatorRef = useRef(null);
  const [currentRole, setCurrentRole] = useState(0);
  
  const roles = ['Video Editor', 'Web Designer', 'Graphic Designer'];

  useEffect(() => {
    // Entrance animations
    const tl = gsap.timeline({ delay: 0.5 });
    
    tl.from(titleRef.current, {
      y: 100,
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out'
    })
    .from(subtitleRef.current, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.6')
    .from(taglineRef.current, {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.4')
    .from(buttonsRef.current.children, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'back.out(1.7)'
    }, '-=0.4')
    .from(scrollIndicatorRef.current, {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.2');
  }, []);

  // Role text animation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (subtitleRef.current) {
      const roleText = subtitleRef.current.querySelector('.role-text');
      gsap.to(roleText, {
        y: -20,
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
          gsap.fromTo(roleText, 
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.3 }
          );
        }
      });
    }
  }, [currentRole]);

  const handleScrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="home" 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]"
    >
      {/* Three.js Particle Background */}
      {/* <ParticleBackground /> */}
      
      {/* Fallback background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] to-[#111111]" />
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm text-white/70">Available for work</span>
        </div>

        {/* Main Title */}
        <h1 
          ref={titleRef}
          className="font-syne text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
        >
          {personalInfo.name}
        </h1>

        {/* Animated Role */}
        <div ref={subtitleRef} className="mb-6">
          <span className="text-xl md:text-2xl text-white/60">I'm a </span>
          <span className="role-text text-xl md:text-2xl font-semibold text-accent inline-block">
            {roles[currentRole]}
          </span>
        </div>

        {/* Tagline */}
        <p 
          ref={taglineRef}
          className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          {personalInfo.tagline}
        </p>

        {/* CTA Buttons */}
        <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            onClick={handleScrollToWork}
            className="btn-primary"
          >
            View My Work
          </button>
          <button 
            onClick={handleScrollToContact}
            className="btn-outline"
          >
            Let's Talk
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        ref={scrollIndicatorRef}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-xs text-white/40 tracking-widest uppercase">Scroll</span>
        <div className="w-[1px] h-8 bg-white/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-[lineExtend_2s_ease-in-out_infinite]" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
