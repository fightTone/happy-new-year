import React from 'react';
import { motion } from 'framer-motion';
import './CountdownTimer.css';

const CountdownTimer = ({ timeLeft }) => {
  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds }
  ];

  return (
    <motion.div
      className="countdown-container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5, duration: 1 }}
    >
      <h3 className="countdown-title">Time Until Fire Horse Year</h3>
      <div className="countdown-grid">
        {timeUnits.map((unit, index) => (
          <motion.div
            key={unit.label}
            className="time-unit"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 2 + index * 0.2, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
          >
            <motion.div
              className="time-value"
              key={unit.value}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {unit.value.toString().padStart(2, '0')}
            </motion.div>
            <div className="time-label">{unit.label}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default CountdownTimer;