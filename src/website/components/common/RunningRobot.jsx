// const robotStyles = `
//         .ravan-site .robo-track {
//           position: relative;
//           width: min(100%, 760px);
//           height: 70px;
//           margin-top: 8px;
//         }

//         .ravan-site .robo-track::after {
//           content: "";
//           position: absolute;
//           left: 0;
//           right: 0;
//           bottom: 4px;
//           height: 2px;
//           background: linear-gradient(90deg, transparent, #64a5ff, #a28aff, #56d9e8, transparent);
//           box-shadow: 0 0 12px rgba(100,165,255,.6);
//         }

//         .ravan-site .robo-runner {
//           position: absolute;
//           bottom: 5px;
//           left: 0;
//           width: 48px;
//           height: 60px;
//           animation: roboRun 10s linear infinite;
//         }

//         .ravan-site .robo-jump { animation: roboJump 5s ease-in-out infinite; }
//         .ravan-site .robo-turn { animation: roboTurn 10s steps(1) infinite; }
//         .ravan-site .robo-turn svg { display: block; overflow: visible; }
//         .ravan-site .robo-body { animation: roboBob .25s ease-in-out infinite alternate; }

//         .ravan-site .robo-limb {
//           transform-box: view-box;
//           animation: roboSwing .5s ease-in-out infinite alternate;
//         }
//         .ravan-site .robo-leg { transform-origin: 24px 43px; }
//         .ravan-site .robo-arm { transform-origin: 24px 30px; }
//         .ravan-site .robo-back { animation-delay: -.5s; }

//         .ravan-site .robo-eye {
//           transform-box: fill-box;
//           transform-origin: center;
//           animation: roboBlink 3s infinite;
//         }
//         .ravan-site .robo-antenna { animation: demoPulse .8s infinite; }

//         @keyframes roboRun {
//           0% { left: 0; }
//           45%, 50% { left: calc(100% - 48px); }
//           95%, 100% { left: 0; }
//         }
//         @keyframes roboTurn {
//           0% { transform: scaleX(1); }
//           48% { transform: scaleX(-1); }
//           98% { transform: scaleX(1); }
//         }
//         @keyframes roboJump {
//           0%, 38%, 58%, 100% { transform: translateY(0); }
//           48% { transform: translateY(-22px); }
//         }
//         @keyframes roboBob { to { transform: translateY(-2px); } }
//         @keyframes roboSwing {
//           from { transform: rotate(38deg); }
//           to { transform: rotate(-38deg); }
//         }
//         @keyframes roboBlink {
//           0%, 92%, 100% { transform: scaleY(1); }
//           96% { transform: scaleY(.1); }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .ravan-site .robo-track * { animation: none !important; }
//           .ravan-site .robo-runner { left: calc(50% - 24px); }
//         }

//         @keyframes demoPulse { 50% { opacity: .45; transform: scale(.75); } }
// `;

// export default function RunningRobot() {
//   const limb = (type, x, y, back) => (
//     <line
//       className={`robo-limb robo-${type}${back ? ' robo-back' : ''}`}
//       x1={x} y1={y} x2={x} y2={y + 13}
//       stroke={back ? '#6f7fd8' : '#64a5ff'} strokeWidth="5" strokeLinecap="round"
//     />
//   );

//   return (
//     <div className="robo-track" aria-hidden="true">
//       <style>{robotStyles}</style>
//       <div className="robo-runner">
//         <div className="robo-jump">
//           <div className="robo-turn">
//             <svg width="48" height="60" viewBox="0 0 48 60">
//               {limb('leg', 24, 43, true)}
//               {limb('arm', 24, 30, true)}
//               {limb('leg', 24, 43, false)}
//               <g className="robo-body">
//                 <line x1="24" y1="9" x2="24" y2="3" stroke="#a28aff" strokeWidth="2" />
//                 <circle className="robo-antenna" cx="24" cy="3" r="3" fill="#56d9e8" />
//                 <rect x="10" y="8" width="28" height="19" rx="8" fill="#a28aff" />
//                 <rect x="17" y="12" width="20" height="11" rx="5" fill="#0d1530" />
//                 <circle className="robo-eye" cx="24" cy="17.5" r="2.5" fill="#56d9e8" />
//                 <circle className="robo-eye" cx="32" cy="17.5" r="2.5" fill="#56d9e8" />
//                 <rect x="14" y="28" width="20" height="17" rx="6" fill="#7b8cff" />
//                 <circle className="robo-antenna" cx="27" cy="36" r="3" fill="#fff" />
//               </g>
//               {limb('arm', 24, 30, false)}
//             </svg>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



import { useEffect, useRef } from 'react';

const robotStyles = `
  .ravan-site .robo-track {
    position: relative;
    width: min(100%, 760px);
    height: 70px;
    margin-top: 8px;
    overflow: hidden;
  }

  .ravan-site .robo-track::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: 4px;
    height: 2px;
    background: linear-gradient(90deg, transparent, #64a5ff, #a28aff, #56d9e8, transparent);
    box-shadow: 0 0 12px rgba(100,165,255,.6);
  }

  .ravan-site .robo-runner {
    position: absolute;
    bottom: 5px;
    left: 0;
    width: 48px;
    height: 60px;
    transition: left .12s ease-out;
  }

  .ravan-site .robo-jump {
    animation: roboJump 2s ease-in-out infinite;
  }

  .ravan-site .robo-turn {
    transition: transform .2s ease;
  }

  .ravan-site .robo-turn svg {
    display: block;
    overflow: visible;
  }

  .ravan-site .robo-body {
    animation: roboBob .25s ease-in-out infinite alternate;
  }

  .ravan-site .robo-limb {
    transform-box: view-box;
    animation: roboSwing .5s ease-in-out infinite alternate;
  }

  .ravan-site .robo-leg { transform-origin: 24px 43px; }
  .ravan-site .robo-arm { transform-origin: 24px 30px; }
  .ravan-site .robo-back { animation-delay: -.5s; }

  .ravan-site .robo-eye {
    transform-box: fill-box;
    transform-origin: center;
    animation: roboBlink 3s infinite;
  }

  .ravan-site .robo-antenna {
    animation: demoPulse .8s infinite;
  }

  @keyframes roboJump {
    0%, 40%, 60%, 100% { transform: translateY(0); }
    50% { transform: translateY(-16px); }
  }

  @keyframes roboBob {
    to { transform: translateY(-2px); }
  }

  @keyframes roboSwing {
    from { transform: rotate(38deg); }
    to { transform: rotate(-38deg); }
  }

  @keyframes roboBlink {
    0%, 92%, 100% { transform: scaleY(1); }
    96% { transform: scaleY(.1); }
  }

  @keyframes demoPulse {
    50% { opacity: .45; transform: scale(.75); }
  }

  @media (prefers-reduced-motion: reduce) {
    .ravan-site .robo-track * {
      animation: none !important;
      transition: none !important;
    }
  }
`;

export default function RunningRobot() {
  const trackRef = useRef(null);
  const runnerRef = useRef(null);
  const turnRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const runner = runnerRef.current;
    const turn = turnRef.current;

    if (!track || !runner || !turn) return;

    const handleMouseMove = (event) => {
      const rect = track.getBoundingClientRect();
      const runnerWidth = runner.offsetWidth;

      // Cursor position relative to robot track
      const mouseX = event.clientX - rect.left;

      // Keep robot completely inside track
      const maxLeft = rect.width - runnerWidth;
      const newLeft = Math.max(
        0,
        Math.min(mouseX - runnerWidth / 2, maxLeft)
      );

      runner.style.left = `${newLeft}px`;

      // Turn robot according to cursor movement direction
      if (event.movementX > 0) {
        turn.style.transform = 'scaleX(1)';
      } else if (event.movementX < 0) {
        turn.style.transform = 'scaleX(-1)';
      }
    };

    const handleMouseLeave = () => {
      // Return robot to center when cursor leaves
      runner.style.left = 'calc(50% - 24px)';
    };

    track.addEventListener('mousemove', handleMouseMove);
    track.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      track.removeEventListener('mousemove', handleMouseMove);
      track.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const limb = (type, x, y, back) => (
    <line
      className={`robo-limb robo-${type}${back ? ' robo-back' : ''}`}
      x1={x}
      y1={y}
      x2={x}
      y2={y + 13}
      stroke={back ? '#6f7fd8' : '#64a5ff'}
      strokeWidth="5"
      strokeLinecap="round"
    />
  );

  return (
    <div className="robo-track" ref={trackRef} aria-hidden="true">
      <style>{robotStyles}</style>

      <div className="robo-runner" ref={runnerRef}>
        <div className="robo-jump">
          <div className="robo-turn" ref={turnRef}>
            <svg width="48" height="60" viewBox="0 0 48 60">
              {limb('leg', 24, 43, true)}
              {limb('arm', 24, 30, true)}
              {limb('leg', 24, 43, false)}

              <g className="robo-body">
                <line
                  x1="24" y1="9" x2="24" y2="3"
                  stroke="#a28aff" strokeWidth="2"
                />

                <circle
                  className="robo-antenna"
                  cx="24" cy="3" r="3"
                  fill="#56d9e8"
                />

                <rect
                  x="10" y="8" width="28" height="19"
                  rx="8" fill="#a28aff"
                />

                <rect
                  x="17" y="12" width="20" height="11"
                  rx="5" fill="#0d1530"
                />

                <circle
                  className="robo-eye"
                  cx="24" cy="17.5" r="2.5"
                  fill="#56d9e8"
                />

                <circle
                  className="robo-eye"
                  cx="32" cy="17.5" r="2.5"
                  fill="#56d9e8"
                />

                <rect
                  x="14" y="28" width="20" height="17"
                  rx="6" fill="#7b8cff"
                />

                <circle
                  className="robo-antenna"
                  cx="27" cy="36" r="3"
                  fill="#fff"
                />
              </g>

              {limb('arm', 24, 30, false)}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
