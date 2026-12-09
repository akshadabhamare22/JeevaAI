import { useEffect, useRef } from 'react';
import { startWave } from '../../animations/waveAnimation';
import { startVoiceCore } from '../../animations/voiceCore3D';

// Equalizer bars (CSS-animated).
export function WaveBars({ count = 42, className = '' }) {
  return (
    <div className={`bars ${className}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i key={i} style={{ animationDelay: `${-i * 0.11}s`, animationDuration: `${0.8 + Math.abs(Math.sin(i)) * 0.9}s` }} />
      ))}
    </div>
  );
}

// Hero visual: 3D voice core (three.js) with a 2D radial waveform as the fallback.
export default function Waveform() {
  const flat = useRef(null);
  const core = useRef(null);
  useEffect(() => {
    const stop2d = startWave(flat.current);
    let stop3d = () => {}, off = false;
    startVoiceCore(core.current).then((stop) => {
      if (off) { stop && stop(); return; }
      if (stop) {
        stop3d = stop; stop2d();
        flat.current.style.display = 'none';
        core.current.style.display = 'block';
      }
    });
    return () => { off = true; stop2d(); stop3d(); };
  }, []);
  return (
    <>
      <canvas ref={flat} width="900" height="900" aria-label="Animated voice waveform" />
      <canvas ref={core} style={{ position: 'absolute', inset: 0, display: 'none' }} aria-label="3D voice core" />
    </>
  );
}
