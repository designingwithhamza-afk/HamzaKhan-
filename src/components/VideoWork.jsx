import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { videos } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const VideoWork = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.video-title', {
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
      id="video" 
      ref={sectionRef}
      className="py-32 px-6 lg:px-8 bg-surface"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="video-title font-syne text-4xl md:text-6xl font-bold text-white mb-4">
            Video Work
          </h2>
          <p className="text-white/50 text-lg">
            YouTube · Reels · Cinematic · Promos
          </p>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group cursor-pointer"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video bg-card rounded-lg overflow-hidden mb-4">
                {/* Placeholder */}
                <div className="absolute inset-0 bg-card flex items-center justify-center">
                  <span className="text-white/30 text-sm">{video.title}</span>
                </div>
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center play-pulse group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-6 h-6 text-white ml-1" fill="white" />
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Info */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-syne text-lg font-semibold text-white group-hover:text-accent transition-colors">
                    {video.title}
                  </h3>
                  <span className="text-sm text-white/40">{video.type}</span>
                </div>
              </div>

              {/* Hover Lift Effect */}
              <style>{`
                .group:hover {
                  transform: translateY(-8px);
                }
                .group {
                  transition: transform 0.3s ease, box-shadow 0.3s ease;
                }
                .group:hover {
                  box-shadow: 0 20px 40px rgba(255, 77, 0, 0.15);
                }
              `}</style>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <p className="text-white/30 text-sm mt-8 text-center">
          Replace thumbnails and add video URL or embed here
        </p>
      </div>
    </section>
  );
};

export default VideoWork;
