import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { personalInfo, skills, stats } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const [counters, setCounters] = useState(stats.map(() => 0));

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.from('.about-label', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      });

      gsap.from('.about-heading', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: 'power3.out'
      });

      gsap.from('.about-bio', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        delay: 0.3,
        ease: 'power3.out'
      });

      gsap.from('.skill-tag', {
        scrollTrigger: {
          trigger: '.skills-container',
          start: 'top 80%',
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power3.out'
      });

      // Stats counter animation
      ScrollTrigger.create({
        trigger: '.stats-container',
        start: 'top 80%',
        onEnter: () => {
          stats.forEach((stat, index) => {
            const numericValue = parseInt(stat.number);
            const duration = 2000;
            const steps = 60;
            const increment = numericValue / steps;
            let current = 0;
            
            const timer = setInterval(() => {
              current += increment;
              if (current >= numericValue) {
                current = numericValue;
                clearInterval(timer);
              }
              setCounters(prev => {
                const newCounters = [...prev];
                newCounters[index] = Math.floor(current);
                return newCounters;
              });
            }, duration / steps);
          });
        },
        once: true
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="py-32 px-6 lg:px-8 bg-surface"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column */}
          <div>
            {/* Label */}
            <span className="about-label text-accent text-sm tracking-widest uppercase font-medium mb-6 block">
              About Me
            </span>
            
            {/* Heading */}
            <h2 className="about-heading font-syne text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-8">
              Passionate about craft, obsessed with quality.
            </h2>
            
            {/* Bio */}
            <p className="about-bio text-white/60 text-lg leading-relaxed mb-12">
              {personalInfo.bio}
            </p>
            
            {/* Skills */}
            <div className="skills-container">
              <h3 className="text-white font-semibold mb-4">Skills & Tools</h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <span 
                    key={index}
                    className="skill-tag px-4 py-2 bg-card border border-border text-white text-sm hover:border-accent transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Download CV Button */}
            <button className="mt-8 px-6 py-3 border border-white text-white hover:bg-white hover:text-black transition-all duration-300">
              Download CV
            </button>
          </div>

          {/* Right Column */}
          <div className="space-y-12">
            {/* Stats */}
            <div className="stats-container grid grid-cols-2 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center lg:text-left"
                >
                  <div className="font-space text-5xl md:text-6xl font-bold text-accent mb-2">
                    {counters[index]}{stat.number.includes('+') ? '+' : stat.number.includes('%') ? '%' : ''}
                  </div>
                  <div className="text-white/50 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Profile Photo Placeholder */}
            <div className="relative">
              <div className="aspect-[4/5] bg-card border border-border rounded-lg overflow-hidden flex items-center justify-center">
                <div className="text-center">
                  <span className="text-white/30 text-lg block mb-2">Add your photo here</span>
                  <span className="text-white/20 text-sm">Recommended: Portrait orientation</span>
                </div>
              </div>
              {/* Orange accent border */}
              <div className="absolute -inset-[1px] border-2 border-accent/20 rounded-lg pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
