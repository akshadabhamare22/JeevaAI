// import { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Menu, X, ArrowRight } from 'lucide-react';
// import Container from './Container';
// import ThemeToggle from './ThemeToggle';
// import Button from '../common/Button';
// import { navLinks, LOGIN_PATH, SIGNUP_PATH } from '../../data/navigationData';
// import LOGO_DROP from '../../../assets/water-drop.png';
// import LOGO_TREE from '../../../assets/JeevaTree.png';
// import './NavbarLogo.css';

// /* Logo: water drop at rest. On hover/focus, or while a demo call is live, it swirls into the tree. */
// function WaterLogo({ tree }) {
//   return (
//     <span className={`logo-orb ${tree ? 'is-tree' : 'is-drop'}`} aria-hidden="true">
//       <span className="logo-swirl" />
//       <span className="logo-layer logo-layer--drop">
//         <img src={LOGO_DROP} alt="" className="logo-art logo-art--drop" />
//       </span>
//       <span className="logo-layer logo-layer--tree">
//         <img src={LOGO_TREE} alt="" className="logo-art logo-art--tree" />
//       </span>
//     </span>
//   );
// }

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   const [hover, setHover] = useState(false);
//   const [callLive, setCallLive] = useState(false);

//   /* the demo section announces when a call starts / ends */
//   useEffect(() => {
//     const onState = (e) => setCallLive(!!(e.detail && e.detail.live));
//     window.addEventListener('jeeva-call-state', onState);
//     return () => window.removeEventListener('jeeva-call-state', onState);
//   }, []);

//   return (
//     <nav>
//       <Container>
//         <a
//           className="logo"
//           href="#top"
//           onMouseEnter={() => setHover(true)}
//           onMouseLeave={() => setHover(false)}
//           onFocus={() => setHover(true)}
//           onBlur={() => setHover(false)}
//         >
//           <WaterLogo tree={hover || callLive} />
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
          <span className="brand-name">JeevaAI</span>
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