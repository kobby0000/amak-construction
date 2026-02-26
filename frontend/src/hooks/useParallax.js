import { useEffect, useRef, useState } from 'react';

const useParallax = (speed = 0.5) => {
  const elementRef = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (elementRef.current) {
        const elementPos = elementRef.current.getBoundingClientRect();
        const elementTop = elementPos.top;
        const elementBottom = elementPos.bottom;
        const windowHeight = window.innerHeight;

        // Check if element is in viewport
        const isInView = elementBottom > 0 && elementTop < windowHeight;

        if (isInView) {
          // Calculate parallax offset based on element position in viewport
          const distanceFromTop = elementTop;
          const parallaxOffset = (windowHeight - distanceFromTop) * speed;
          setOffset(parallaxOffset);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Call once on mount to set initial state
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return { elementRef, offset };
};

export default useParallax;
