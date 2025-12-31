import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';
import FireParticles from './components/FireParticles';
import CountdownTimer from './components/CountdownTimer';
import HorseAnimation from './components/HorseAnimation';

function App() {
  const [showFireworks, setShowFireworks] = useState(false);
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const targetDate = new Date('2026-01-01T00:00:00');
    
    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate - now;
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      } else {
        setShowFireworks(true);
        setTimeLeft(null);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="app">
      <FireParticles />
      
      <div className="content">
        <motion.div
          className="main-title"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <h1 className="year-title">2026</h1>
          <motion.div
            className="subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
          >
            Year of the Fire Horse
          </motion.div>
        </motion.div>

        <HorseAnimation />

        {timeLeft && !showFireworks && (
          <CountdownTimer timeLeft={timeLeft} />
        )}

        <AnimatePresence>
          {showFireworks && (
            <motion.div
              className="celebration"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5 }}
            >
              <h2 className="happy-new-year">🎉 HAPPY NEW YEAR! 🎉</h2>
              <p className="blessing">May the Fire Horse bring you passion, strength, and boundless energy!</p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          className="zodiac-info"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <div className="fire-element">🔥</div>
          <p>The Fire Horse symbolizes freedom, passion, and untamed spirit</p>
        </motion.div>
      </div>
    </div>
  );
}

export default App;