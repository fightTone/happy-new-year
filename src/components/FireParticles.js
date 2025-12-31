import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import './FireParticles.css';

const FireParticles = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const createParticle = () => {
      if (!containerRef.current) return;

      const particle = document.createElement('div');
      particle.className = 'fire-particle';
      
      // Random starting position
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
      particle.style.animationDelay = Math.random() * 2 + 's';
      
      // Random size
      const size = Math.random() * 6 + 2;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      
      containerRef.current.appendChild(particle);
      
      // Remove particle after animation
      setTimeout(() => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      }, 5000);
    };

    // Create particles continuously
    const interval = setInterval(createParticle, 200);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fire-particles-container" ref={containerRef}>
      {/* Static background flames */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="background-flame"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${Math.random() * 2 + 3}s`
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.6, 0] }}
          transition={{
            duration: Math.random() * 2 + 3,
            repeat: Infinity,
            delay: Math.random() * 4
          }}
        />
      ))}
    </div>
  );
};

export default FireParticles;