import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import Envelope from './components/Envelope';
import Cake from './components/Cake';
import Flowers from './components/Flowers';
import Dog from './components/Dog';
import './styles.css';

function App() {
  const [step, setStep] = useState('envelope'); // 'envelope' | 'party'

  const handleOpen = () => {
    setStep('party');
    fireConfetti();
  };

  const fireConfetti = () => {
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
      // launch a few confetti from the left edge
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff85c0', '#ffd700', '#ffffff'] // Pink, Gold, White
      });
      // and launch a few from the right edge
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff85c0', '#ffd700', '#ffffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  const handleBlowout = () => {
    fireConfetti();
    // Extra burst
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff85c0', '#ffd700', '#ffffff']
    });
  };

  return (
    <div id="app">
      <Flowers />
      <Dog />

      {step === 'envelope' && (
        <div className="center-container fade-in">
          <Envelope onOpen={handleOpen} />
        </div>
      )}

      {step === 'party' && (
        <div className="party-container fade-in">
          <h1 className="title">Happy Birthday Kashyapi!</h1>
          <p className="subtitle">Wishing you the best day ever! 🌸</p>
          <Cake onBlowout={handleBlowout} />
        </div>
      )}
    </div>
  );
}

export default App;
