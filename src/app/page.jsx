'use client';
import { AudioProvider } from '../app/EffetSonores/AudioContext';
import MachineFusee from '../app/_composants/MachineFusee';

export default function App() {
  return (
    <AudioProvider>
      <MachineFusee />
    </AudioProvider>
  );
}
