import { useId } from 'react';

export default function DemoOrb({ status, speaking, fxRef }) {
  const id = useId().replace(/:/g, '');
  const cls = `tdm-orb ${status}${status === 'live' ? ' on' : ''}${speaking ? ' talk' : ''}`;
  
  return (
    <div className={cls} ref={fxRef} aria-hidden="true">
      <i className="tdm-ring r1" />
      <i className="tdm-ring r2" />
      <i className="tdm-mic" />
      <i className="tdm-spin" />
      
      <div className="tdm-glass">
         {/* The actual core visual is now handled by CSS and the image/video */}
         <span className="tdm-shine" />
      </div>
    </div>
  );
}