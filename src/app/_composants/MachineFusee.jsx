'use client';
import { useState, useEffect } from 'react';
import './MachineFusee.css';

import Interrupteurs from './Interrupteurs';
import Carburant from './Carburant';
import Lancement from './Lancement';

export const metadata = {
  title: "Lancement de la fusée"
};

export default function MachineFusee() {
  const [isOn, setIsOn] = useState(false);
  const [gaz, setGaz] = useState(0);
  const [lancer, setLancer] = useState(false);

  useEffect(() => {
    if (!isOn) {
      setGaz(0);
      setLancer(false);
    }
  }, [isOn]);

  const toggleSystem = () => setIsOn(!isOn);

 const handleRemplirGaz = () => {
  setGaz(prev => Math.min(prev + 25, 100)); 
};

  const handleLancement = () => setLancer(true);

  const carburantPlein = gaz >= 100;

  return (
    <div className="tableau">
      <h1>Machine de lancement de la fusée T-Space</h1>

      <Interrupteurs isOn={isOn} toggleSystem={toggleSystem} />

      <Carburant gaz={gaz} onRemplir={handleRemplirGaz} />

      <Lancement
        peutLancer={isOn && carburantPlein}
        lancer={lancer}
        onLancement={handleLancement}
      />

      {lancer && (
        <div className="message-fin">
          Mission réussie 
        </div>
      )}
    </div>
  );
}
