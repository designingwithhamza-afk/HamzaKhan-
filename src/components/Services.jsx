import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Video, Globe, Palette, ArrowRight } from 'lucide-react';
import { services } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const iconMap = {
  Video: Video,
  Globe: Globe,
  Palette: Palette
};

const Services = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.services-title', {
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
      id="services" 
      ref={sectionRef}
      className="py-32 px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <h2 className="services-title font-syne text-4xl md:text-6xl font-bold text-white mb-4">
            Services
          </h2>
          <p className="text-white/50 text-lg">What I can do for you</p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon];
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group bg-surface border border-border p-8 hover:border-accent/50 transition-all duration-500"
              >
                {/* Number */}
                <span className="font-space text-4xl font-light text-white/10 block mb-6">
                  {service.number}
                </span>

                {/* Icon */}
                <div className="w-14 h-14 bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                  <IconComponent className="w-7 h-7 text-accent" />
                </div>

                {/* Title */}
                <h3 className="font-syne text-2xl font-bold text-white mb-4">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-white/50 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Service Items */}
                <ul className="space-y-3 mb-8">
                  {service.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center gap-3 text-white/60 text-sm">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                {/* CTA Link */}
                <a 
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 text-white/60 hover:text-accent transition-colors group/link"
                >
                  <span className="hover-underline">Inquire</span>
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
