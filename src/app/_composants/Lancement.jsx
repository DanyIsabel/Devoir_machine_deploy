'use client';
import './Lancement.css';
import { useEffect } from 'react';

const Lancement = ({ peutLancer, lancer, onLancement }) => {
  // useEffect(() => {
    
    
  // }, 

  return (
    <div className="etape-3">
      <h2>Étape 3 : Lancement</h2>

      <div className="fusee-container">

        <div className="fumer"></div>
      </div>

      <button
        className="lancer-button"
        onClick={onLancement}
        disabled={!peutLancer}
      >
        LANCER LA FUSÉE
      </button>
    </div>
  );
};

export default Lancement;

