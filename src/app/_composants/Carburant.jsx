'use client';
import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useAudio } from '../EffetSonores/AudioContext';
import './Carburant.css';

function Carburant({ gaz, onRemplir }) {
  const barRef = useRef(null);
  const audio = useAudio();
  const sonCarburant = '/audio/son_carburant.mp3';

  useEffect(() => {
    let couleur = 'red';
    if (gaz >= 70) couleur = 'green';
    else if (gaz >= 40) couleur = 'orange';

    gsap.to(barRef.current, {
      width: `${gaz}%`,
      backgroundColor: couleur,
      duration: 0.3,
      ease: 'power1.inOut',
    });
  }, [gaz]);

  const remplirCarburant = () => {
    if (gaz < 100) {
      onRemplir(); 
      audio.changeSource(sonCarburant, true);
      audio.play();
    }
  };

  return (
    <div className="etape-2">
      <h2>Étape 2 : Remplissage Carburant</h2>
      <div className="tank">
        <div ref={barRef} className="gaz-bar" style={{ width: `${gaz}%` }}></div>
      </div>
      <button onClick={remplirCarburant}>Remplir</button>
    </div>
  );
}

export default Carburant;
