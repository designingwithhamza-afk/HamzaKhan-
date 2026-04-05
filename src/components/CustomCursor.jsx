import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const CustomCursor = () => {
  const cursorDot = useRef(null);
  const cursorFollower = useRef(null);
  const textRef = useRef(null);
  const [cursorState, setCursorState] = useState('default');
  const [cursorText, setCursorText] = useState('');
  
  // Check if mobile
  const isMobile = window.innerWidth < 768;
  if (isMobile) return null;

  useEffect(() => {
    const dot = cursorDot.current;
    const follower = cursorFollower.current;
    const text = textRef.current;
    
    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Dot follows immediately
      gsap.set(dot, {
        x: mouseX - 4,
        y: mouseY - 4
      });
    };

    // Smooth follower animation
    const animateFollower = () => {
      followerX += (mouseX - followerX) * 0.15;
      followerY += (mouseY - followerY) * 0.15;
      
      gsap.set(follower, {
        x: followerX - 20,
        y: followerY - 20
      });
      
      gsap.set(text, {
        x: followerX,
        y: followerY
      });
      
      requestAnimationFrame(animateFollower);
    };

    // Handle hover states
    const handleMouseEnter = (e) => {
      const target = e.target;
      
      if (target.closest('[data-cursor="view"]')) {
        setCursorState('view');
        setCursorText('View');
      } else if (target.closest('a, button, [role="button"]')) {
        setCursorState('hover');
      }
    };

    const handleMouseLeave = () => {
      setCursorState('default');
      setCursorText('');
    };

    // Add event listeners
    window.addEventListener('mousemove', handleMouseMove);
    
    // Track interactive elements
    document.querySelectorAll('a, button, [role="button"], [data-cursor="view"]').forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });
    
    // Start animation loop
    animateFollower();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.querySelectorAll('a, button, [role="button"], [data-cursor="view"]').forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  // Update cursor appearance based on state
  useEffect(() => {
    const dot = cursorDot.current;
    const follower = cursorFollower.current;
    const text = textRef.current;

    switch (cursorState) {
      case 'hover':
        gsap.to(dot, { scale: 0, duration: 0.2 });
        gsap.to(follower, { 
          width: 40, 
          height: 40, 
          backgroundColor: 'white',
          borderColor: 'white',
          duration: 0.3 
        });
        break;
      case 'view':
        gsap.to(dot, { scale: 0, duration: 0.2 });
        gsap.to(follower, { 
          width: 80, 
          height: 80, 
          backgroundColor: '#FF4D00',
          borderColor: '#FF4D00',
          duration: 0.3 
        });
        gsap.to(text, { opacity: 1, duration: 0.2 });
        break;
      default:
        gsap.to(dot, { scale: 1, duration: 0.2 });
        gsap.to(follower, { 
          width: 40, 
          height: 40, 
          backgroundColor: 'transparent',
          borderColor: 'white',
          duration: 0.3 
        });
        gsap.to(text, { opacity: 0, duration: 0.2 });
    }
  }, [cursorState, cursorText]);

  return (
    <>
      {/* Dot */}
      <div 
        ref={cursorDot}
        className="fixed w-2 h-2 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{ transform: 'translate(-50%, -50%)' }}
      />
      
      {/* Follower */}
      <div 
        ref={cursorFollower}
        className="fixed w-10 h-10 border border-white rounded-full pointer-events-none z-[9998] mix-blend-difference"
        style={{ transform: 'translate(-50%, -50%)' }}
      />
      
      {/* Text */}
      <div 
        ref={textRef}
        className="fixed pointer-events-none z-[9997] text-white text-xs font-medium opacity-0"
        style={{ transform: 'translate(-50%, -50%)' }}
      >
        {cursorText}
      </div>
    </>
  );
};

export default CustomCursor;
