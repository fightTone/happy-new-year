import React from 'react';
import { motion } from 'framer-motion';
import './HorseAnimation.css';

const HorseAnimation = () => {
  return (
    <div className="horse-container">
      <motion.div
        className="horse-silhouette"
        initial={{ x: -200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 2.5, duration: 2, ease: "easeOut" }}
      >
        <motion.div
          className="horse-body"
          animate={{ 
            rotateY: [0, 5, -5, 0],
            scale: [1, 1.02, 1]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          🐎
        </motion.div>
        
        <motion.div
          className="fire-mane"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 2, -2, 0]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          🔥🔥🔥
        </motion.div>
      </motion.div>

      {/* Galloping effect */}
      <motion.div
        className="dust-cloud"
        animate={{
          opacity: [0, 0.6, 0],
          scale: [0.5, 1.5, 2],
          x: [0, 50, 100]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeOut"
        }}
      >
        💨
      </motion.div>

      {/* Fire trail */}
      <motion.div
        className="fire-trail"
        animate={{
          opacity: [0, 0.8, 0],
          scale: [0.3, 1, 1.5],
          x: [-20, 0, 20]
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        🔥✨🔥
      </motion.div>
    </div>
  );
};

export default HorseAnimation;