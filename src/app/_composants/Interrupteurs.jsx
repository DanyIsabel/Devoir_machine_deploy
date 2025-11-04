'use client';
import './Interrupteurs.css';
import { useState } from 'react';
import { useAudio } from '../EffetSonores/AudioContext'; 

export const metadata = {
  title: "Lancement de la fusée"
};

const Interrupteurs = () => {
  const [interrupteurs, setInterrupteurs] = useState([false, false, false]);

  const audio = useAudio();

  const sonToggle = '/audio/son_interrupteur.mp3'; 

  const handleToggle = (index) => {
    const newInterrupteurs = [...interrupteurs];
    newInterrupteurs[index] = !newInterrupteurs[index];
    setInterrupteurs(newInterrupteurs);

    audio.changeSource(sonToggle, true);
    audio.play();
  };

  return (
    <div className="etape-1">
      <h2>Étape 1 : Activation des systèmes</h2>
      <div className="interrupteurs-container">
        {interrupteurs.map((etat, i) => (
          <div
            key={i}
            className={`interrupteur change-${i} ${etat ? 'on' : 'off'}`}
            onClick={() => handleToggle(i)}
          >
            {etat ? 'ON' : 'OFF'}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Interrupteurs;
