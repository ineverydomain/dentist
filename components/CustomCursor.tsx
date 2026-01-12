import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const CustomCursor: React.FC = () => {
  // Refs for the positioning wrappers (moved by GSAP)
  const cursorWrapperRef = useRef<HTMLDivElement>(null);
  const followerWrapperRef = useRef<HTMLDivElement>(null);
  
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const cursor = cursorWrapperRef.current;
    const follower = followerWrapperRef.current;
    
    if (!cursor || !follower) return;

    // Initial positioning to center the elements relative to the mouse coordinate
    gsap.set(cursor, { xPercent: -50, yPercent: -50 });
    gsap.set(follower, { xPercent: -50, yPercent: -50 });

    // 1. The Dot: Use quickSetter for INSTANT updates (no interpolation lag)
    const xToCursor = gsap.quickSetter(cursor, "x", "px");
    const yToCursor = gsap.quickSetter(cursor, "y", "px");
    
    // 2. The Follower: Use quickTo with a small duration for smooth "ball tracking" physics
    // 0.15s offers a nice weight without feeling sluggish
    const xToFollower = gsap.quickTo(follower, "x", { duration: 0.15, ease: "power3.out" });
    const yToFollower = gsap.quickTo(follower, "y", { duration: 0.15, ease: "power3.out" });

    const moveCursor = (e: MouseEvent) => {
      // Move dot instantly
      xToCursor(e.clientX);
      yToCursor(e.clientY);
      
      // Move follower with physics
      xToFollower(e.clientX);
      yToFollower(e.clientY);
    };

    window.addEventListener('mousemove', moveCursor);
    
    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, []);

  // Handle Hover States
  useEffect(() => {
     const handleMouseOver = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        // Check if hovering over interactive elements
        if (target.closest('a, button, input, .interactive')) {
            setIsHovering(true);
        } else {
            setIsHovering(false);
        }
     };
     window.addEventListener('mouseover', handleMouseOver);
     return () => window.removeEventListener('mouseover', handleMouseOver);
  }, []);

  return (
    <>
      {/* 
        Structure:
        Wrapper -> Handles X/Y movement (GSAP). No CSS transitions here to prevent conflict/lag.
        Inner -> Handles Scale/Color (CSS). Transitions allowed here.
      */}

      {/* Main Dot */}
      <div 
        ref={cursorWrapperRef} 
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
      >
        <div 
          className={`w-2 h-2 bg-[#00897B] rounded-full mix-blend-difference transition-transform duration-200 ease-out ${isHovering ? 'scale-0' : 'scale-100'}`}
        />
      </div>

      {/* Tracking Ball */}
      <div 
        ref={followerWrapperRef} 
        className="fixed top-0 left-0 z-[9998] pointer-events-none"
      >
        <div 
          className={`w-8 h-8 rounded-full border border-[#00897B]/50 flex items-center justify-center transition-all duration-300 ease-out ${isHovering ? 'scale-[2.5] bg-[#E0F2F1]/80 border-transparent backdrop-blur-sm' : 'scale-100 bg-transparent'}`}
        >
            {isHovering && (
                <div className="w-1.5 h-1.5 bg-[#004D40] rounded-full rounded-tr-none rotate-45" /> 
            )}
        </div>
      </div>
    </>
  );
};

export default CustomCursor;