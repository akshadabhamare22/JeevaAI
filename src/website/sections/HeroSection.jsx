// import { ArrowRight, Play, Smile, Languages, CalendarCheck } from 'lucide-react';
// import Container from '../components/layout/Container';
// import Button from '../components/common/Button';
// import AnimatedCounter from '../components/common/AnimatedCounter';
// import Waveform from '../components/common/Waveform';
// import FloatingChip from '../components/common/FloatingChip';
// import { heroStats } from '../data/featuresData';
// import { SIGNUP_PATH } from '../data/navigationData';

// export default function HeroSection() {
//   return (
//     <header className="hero" id="top">
//       <Container>
//         <div>
//           <h2 className="in">Build voice agents that <span>run your calls.</span></h2>
//           <p className="lead in">JeevaAI is the voice AI platform for teams that need to answer, qualify and follow up on thousands of calls, in every language their customers speak.</p>
//           <div className="cta in">
//             <Button to={SIGNUP_PATH} variant="primary" icon={<ArrowRight size={18} />}>Get started</Button>
//             <Button href="#demo" iconLeft={<Play size={16} />}>Hear a sample call</Button>
//           </div>
//           <div className="stats in">
//             {heroStats.map((s) => (
//               <div key={s.label}><b><AnimatedCounter to={s.to} decimals={s.decimals} suffix={s.suffix} /></b><small>{s.label}</small></div>
//             ))}
//           </div>
//         </div>
//         <div className="orb in">
//           <Waveform />
//           <FloatingChip icon={Smile} label="Sentiment" value="Positive" style={{ top: '12%', left: '2%' }} />
//           <FloatingChip icon={Languages} label="Language" value="Hinglish" style={{ top: '46%', right: '-2%', animationDelay: '-2s' }} />
//           <FloatingChip icon={CalendarCheck} label="Booked" value="Cal.com" style={{ bottom: '10%', left: '8%', animationDelay: '-4s' }} />
//         </div>
//       </Container>
//     </header>
//   );
// }


// import { ArrowRight, Play, Smile, Languages, CalendarCheck } from 'lucide-react';
// import Container from '../components/layout/Container';
// import Button from '../components/common/Button';
// import AnimatedCounter from '../components/common/AnimatedCounter';
// import Waveform from '../components/common/Waveform';
// import FloatingChip from '../components/common/FloatingChip';
// import RunningRobot from '../components/common/RunningRobot';
// import { heroStats } from '../data/featuresData';
// import { SIGNUP_PATH } from '../data/navigationData';

// export default function HeroSection() {
//   return (
//     <header className="hero" id="top">
//       <Container>
//         <div>
//           <h2 className="in">Build voice agents that <span>run your calls.</span></h2>
//           <RunningRobot />
//           <p className="lead in">JeevaAI is the voice AI platform for teams that need to answer, qualify and follow up on thousands of calls, in every language their customers speak.</p>
//           <div className="cta in">
//             <Button to={SIGNUP_PATH} variant="primary" icon={<ArrowRight size={18} />}>Get started</Button>
//             <Button href="#demo" iconLeft={<Play size={16} />}>Hear a sample call</Button>
//           </div>
//           <div className="stats in">
//             {heroStats.map((s) => (
//               <div key={s.label}><b><AnimatedCounter to={s.to} decimals={s.decimals} suffix={s.suffix} /></b><small>{s.label}</small></div>
//             ))}
//           </div>
//         </div>
//         <div className="orb in">
//           <Waveform />
//           <FloatingChip icon={Smile} label="Sentiment" value="Positive" style={{ top: '12%', left: '2%' }} />
//           <FloatingChip icon={Languages} label="Language" value="Hinglish" style={{ top: '46%', right: '-2%', animationDelay: '-2s' }} />
//           <FloatingChip icon={CalendarCheck} label="Booked" value="Cal.com" style={{ bottom: '10%', left: '8%', animationDelay: '-4s' }} />
//         </div>
//       </Container>
//     </header>
//   );
// }



import { ArrowRight, Play } from 'lucide-react';
import Container from '../components/layout/Container';
import Button from '../components/common/Button';
import AnimatedCounter from '../components/common/AnimatedCounter';
import RoboScene from '../components/common/RoboScene';
import { heroStats } from '../data/featuresData';
import { SIGNUP_PATH } from '../data/navigationData';

export default function HeroSection() {
  return (
    <header className="hero" id="top">
      <Container>
        <div className="copy">
          <h1 className="in">
            Build voice agents that
            <span>run your calls.</span>
          </h1>

          <p className="lead in">
            JeevaAI is the voice AI platform for teams that need to answer,
            qualify and follow up on thousands of calls, in every language
            their customers speak.
          </p>

          <div className="cta in">
            <Button
              to={SIGNUP_PATH}
              variant="primary"
              icon={<ArrowRight size={18} />}
            >
              Get started
            </Button>

            <Button href="#demo" iconLeft={<Play size={16} />}>
              Hear a sample call
            </Button>
          </div>

          <div className="stats in">
            {heroStats.map((s) => (
              <div key={s.label}>
                <b>
                  <AnimatedCounter
                    to={s.to}
                    decimals={s.decimals}
                    suffix={s.suffix}
                  />
                </b>
                <small>{s.label}</small>
              </div>
            ))}
          </div>
        </div>
      </Container>

      <RoboScene />
    </header>
  );
}
