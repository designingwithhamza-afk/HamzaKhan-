import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const Work = () => {
  const sectionRef = useRef(null);
  const projectRefs = useRef([]);
  const [hoveredProject, setHoveredProject] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate section title
      gsap.from('.work-title', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });

      // Animate project rows
      projectRefs.current.forEach((ref, index) => {
        if (ref) {
          gsap.from(ref, {
            scrollTrigger: {
              trigger: ref,
              start: 'top 85%',
            },
            y: 60,
            opacity: 0,
            duration: 0.8,
            delay: index * 0.1,
            ease: 'power3.out'
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="work" 
      ref={sectionRef}
      className="py-32 px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <h2 className="work-title font-syne text-4xl md:text-6xl font-bold text-white mb-4">
            Selected Work
          </h2>
          <p className="text-white/50 text-lg">A collection of projects I've worked on</p>
        </div>

        {/* Projects List */}
        <div className="space-y-0">
          {projects.map((project, index) => (
            <div
              key={project.id}
              ref={el => projectRefs.current[index] = el}
              className="project-row group relative border-t border-border py-8 md:py-12 cursor-pointer"
              data-cursor="view"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="flex items-center justify-between gap-8">
                {/* Left: Number + Title */}
                <div className="flex items-center gap-8 flex-1">
                  {/* Project Number */}
                  <span className="font-space text-5xl md:text-7xl font-light text-white/[0.08] w-24 md:w-32 shrink-0">
                    {project.number}
                  </span>
                  
                  {/* Title & Tags */}
                  <div className="flex-1">
                    <h3 className="font-syne text-2xl md:text-4xl font-bold text-white mb-3 group-hover:text-accent transition-colors duration-300">
                      {project.title}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <span 
                          key={tagIndex}
                          className="text-xs md:text-sm text-white/40 px-3 py-1 border border-border rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Year + Arrow */}
                <div className="flex items-center gap-6 shrink-0">
                  <span className="text-white/30 text-sm hidden md:block">{project.year}</span>
                  <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center group-hover:border-accent group-hover:bg-accent transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
                  </div>
                </div>
              </div>

              {/* Hover Image Preview */}
              <div 
                className={`absolute right-32 top-1/2 -translate-y-1/2 w-64 h-40 overflow-hidden rounded-lg transition-all duration-500 pointer-events-none ${
                  hoveredProject === project.id ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}
                style={{
                  clipPath: hoveredProject === project.id ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)'
                }}
              >
                <div className="w-full h-full bg-card flex items-center justify-center">
                  <span className="text-white/30 text-sm">{project.title}</span>
                </div>
              </div>
            </div>
          ))}
          
          {/* Bottom border */}
          <div className="border-t border-border" />
        </div>
      </div>
    </section>
  );
};

export default Work;
