import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { testimonials } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const Testimonials = () => {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.testimonials-title', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="testimonials" 
      ref={sectionRef}
      className="py-32 px-6 lg:px-8 bg-surface"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="testimonials-title font-syne text-4xl md:text-6xl font-bold text-white mb-4">
            Kind Words
          </h2>
          <p className="text-white/50 text-lg">What clients say</p>
        </div>

        {/* Testimonials */}
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  className="w-full shrink-0 px-4"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ 
                    opacity: activeIndex === index ? 1 : 0.3,
                    scale: activeIndex === index ? 1 : 0.95
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="bg-card border border-border p-8 md:p-12 relative">
                    {/* Quote Icon */}
                    <Quote className="absolute top-8 left-8 w-10 h-10 text-accent/30" />
                    
                    {/* Stars */}
                    <div className="flex gap-1 mb-6 justify-center">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-accent fill-accent" />
                      ))}
                    </div>

                    {/* Text */}
                    <p className="text-white/70 text-lg md:text-xl leading-relaxed text-center mb-8 italic">
                      "{testimonial.text}"
                    </p>

                    {/* Author */}
                    <div className="text-center">
                      <h4 className="font-syne text-lg font-semibold text-white mb-1">
                        {testimonial.name}
                      </h4>
                      <p className="text-white/40 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeIndex === index 
                    ? 'bg-accent w-8' 
                    : 'bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
