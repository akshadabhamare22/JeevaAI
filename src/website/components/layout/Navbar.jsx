// import { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Menu, X, ArrowRight } from 'lucide-react';
// import Container from './Container';
// import ThemeToggle from './ThemeToggle';
// import Button from '../common/Button';
// import { navLinks, LOGIN_PATH, SIGNUP_PATH } from '../../data/navigationData';

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   return (
//     <nav>
//       <Container>
//         <a className="logo" href="#top"><i />JeevaAI</a>
//         {navLinks.map((l) => <a key={l.href} className="l" href={l.href}>{l.label}</a>)}
//         <Link className="l nav-login" to={LOGIN_PATH}>Log in</Link>
//         <ThemeToggle />
//         <Button to={SIGNUP_PATH} variant="primary" className="nav-cta" icon={<ArrowRight size={16} />}>Get started</Button>
//         <button className="btn nav-burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
//           {open ? <X size={18} /> : <Menu size={18} />}
//         </button>
//       </Container>
//       {open && (
//         <div className="mm" onClick={() => setOpen(false)}>
//           {navLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
//           <Link to={LOGIN_PATH}>Log in</Link>
//           <Link to={SIGNUP_PATH} style={{ color: 'var(--c)', fontWeight: 700 }}>Get started</Link>
//         </div>
//       )}
//     </nav>
//   );
// }


// import { useState, useId } from 'react';
// import { Link } from 'react-router-dom';
// import { Menu, X, ArrowRight } from 'lucide-react';
// import Container from './Container';
// import ThemeToggle from './ThemeToggle';
// import Button from '../common/Button';
// import { navLinks, LOGIN_PATH, SIGNUP_PATH } from '../../data/navigationData';

// /* Water drop logo: inline SVG, no image file needed */
// function DropLogo() {
//   const uid = useId().replace(/:/g, '');
//   const body = `lb${uid}`;
//   return (
//     <svg className="logo-drop" viewBox="0 0 40 40" aria-hidden="true">
//       <defs>
//         <linearGradient id={body} x1="0.25" y1="0" x2="0.7" y2="1">
//           <stop offset="0%" stopColor="#e8feff" />
//           <stop offset="45%" stopColor="#5fdcf0" />
//           <stop offset="100%" stopColor="#0d7ba6" />
//         </linearGradient>
//       </defs>
//       {/* splash arcs */}
//       <path d="M5 25 C6 33 14 37 20 37 C26 37 34 33 35 25" fill="none" stroke="#7de9ff" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
//       <path d="M2.5 21 C3 24 4 25.5 5 26" fill="none" stroke="#7de9ff" strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />
//       <path d="M37.5 21 C37 24 36 25.5 35 26" fill="none" stroke="#7de9ff" strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />
//       {/* drop */}
//       <path
//         d="M20 3 C20 3 9.5 15.5 9.5 23 C9.5 28.8 14.2 33 20 33 C25.8 33 30.5 28.8 30.5 23 C30.5 15.5 20 3 20 3 Z"
//         fill={`url(#${body})`}
//         stroke="#bff6ff"
//         strokeOpacity="0.8"
//         strokeWidth="1"
//       />
//       <ellipse cx="15.5" cy="21" rx="2" ry="5.5" fill="#fff" fillOpacity="0.6" transform="rotate(14 15.5 21)" />
//       <circle cx="24.5" cy="27" r="1.4" fill="#fff" fillOpacity="0.4" />
//       {/* droplets */}
//       <circle cx="8" cy="10" r="1.2" fill="#7de9ff" opacity="0.8" />
//       <circle cx="33" cy="9" r="1" fill="#7de9ff" opacity="0.7" />
//     </svg>
//   );
// }

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   return (
//     <nav>
//       <Container>
//         <a className="logo" href="#top">
//           <DropLogo />
//           JeevaAI
//         </a>
//         {navLinks.map((l) => <a key={l.href} className="l" href={l.href}>{l.label}</a>)}
//         <Link className="l nav-login" to={LOGIN_PATH}>Log in</Link>
//         <ThemeToggle />
//         <Button to={SIGNUP_PATH} variant="primary" className="nav-cta" icon={<ArrowRight size={16} />}>Get started</Button>
//         <button className="btn nav-burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
//           {open ? <X size={18} /> : <Menu size={18} />}
//         </button>
//       </Container>
//       {open && (
//         <div className="mm" onClick={() => setOpen(false)}>
//           {navLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
//           <Link to={LOGIN_PATH}>Log in</Link>
//           <Link to={SIGNUP_PATH} style={{ color: 'var(--c)', fontWeight: 700 }}>Get started</Link>
//         </div>
//       )}
//     </nav>
//   );
// }

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import Container from './Container';
import ThemeToggle from './ThemeToggle';
import Button from '../common/Button';
import { navLinks, LOGIN_PATH, SIGNUP_PATH } from '../../data/navigationData';
import LOGO_DROP from '../../../assets/water-drop.png';
import LOGO_TREE from '../../../assets/JeevaTree.png';
import './NavbarLogo.css';

/* Logo: water drop at rest. On hover/focus, or while a demo call is live, it swirls into the tree. */
function WaterLogo({ tree }) {
  return (
    <span className={`logo-orb ${tree ? 'is-tree' : 'is-drop'}`} aria-hidden="true">
      <span className="logo-swirl" />
      <span className="logo-layer logo-layer--drop">
        <img src={LOGO_DROP} alt="" className="logo-art logo-art--drop" />
      </span>
      <span className="logo-layer logo-layer--tree">
        <img src={LOGO_TREE} alt="" className="logo-art logo-art--tree" />
      </span>
    </span>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const [callLive, setCallLive] = useState(false);

  /* the demo section announces when a call starts / ends */
  useEffect(() => {
    const onState = (e) => setCallLive(!!(e.detail && e.detail.live));
    window.addEventListener('jeeva-call-state', onState);
    return () => window.removeEventListener('jeeva-call-state', onState);
  }, []);

  return (
    <nav>
      <Container>
        <a
          className="logo"
          href="#top"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onFocus={() => setHover(true)}
          onBlur={() => setHover(false)}
        >
          <WaterLogo tree={hover || callLive} />
          JeevaAI
        </a>
        {navLinks.map((l) => <a key={l.href} className="l" href={l.href}>{l.label}</a>)}
        <Link className="l nav-login" to={LOGIN_PATH}>Log in</Link>
        <ThemeToggle />
        <Button to={SIGNUP_PATH} variant="primary" className="nav-cta" icon={<ArrowRight size={16} />}>Get started</Button>
        <button className="btn nav-burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </Container>
      {open && (
        <div className="mm" onClick={() => setOpen(false)}>
          {navLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          <Link to={LOGIN_PATH}>Log in</Link>
          <Link to={SIGNUP_PATH} style={{ color: 'var(--c)', fontWeight: 700 }}>Get started</Link>
        </div>
      )}
    </nav>
  );
}