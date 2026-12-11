import { useEffect, useRef } from 'react';
import Container from '../components/layout/Container';
import SectionHeading from '../components/common/SectionHeading';
import useReveal from '../hooks/useReveal';
import { WaveBars } from '../components/common/Waveform';
import { attachDashboardTilt } from '../animations/dashboardAnimation';
import { dashboard } from '../data/featuresData';

export default function DashboardPreviewSection() {
  const [stageRef, on] = useReveal();
  const dashRef = useRef(null);
  useEffect(() => attachDashboardTilt(stageRef.current, dashRef.current), [stageRef]);

  return (
    <section id="product">
      <Container>
        <SectionHeading title="See the whole operation on one screen."
          lead="Live volume, sentiment and every call in one dashboard, with the same agent on a caller’s phone. Sample data shown." />
        <div ref={stageRef} className={`stage rv ${on ? 'on' : ''}`}>
          <div className="dash" ref={dashRef}>
            <div className="bar"><i /><i /><i /></div>
            <div className="dg">
              <aside>
                <b>JeevaAI</b>
                {dashboard.nav.map((n, i) => <span key={n} className={i === 0 ? 'a' : ''}>{n}</span>)}
              </aside>
              <main>
                <div className="k">{dashboard.kpis.map(([l, v]) => <div key={l}>{l}<b>{v}</b></div>)}</div>
                <svg className="ch" viewBox="0 0 600 150" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#22d3ee" stopOpacity=".35" />
                      <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path className="ar" fill="url(#lg)" d="M0 120C60 100 90 110 140 80S230 90 280 60 380 80 430 45 540 55 600 20V150H0Z" />
                  <path className="ln" d="M0 120C60 100 90 110 140 80S230 90 280 60 380 80 430 45 540 55 600 20" />
                </svg>
                {dashboard.rows.map(([a, b, c, tone]) => (
                  <div key={a} className="cr"><span>{a}</span><span className={tone}>{b}</span><span>{c}</span></div>
                ))}
              </main>
            </div>
          </div>
          <div className="phone">
            <div className="scr">
              <small>Incoming call</small><b>JeevaAI · Clinic desk</b>
              <WaveBars /><small>Agent is speaking…</small>
              <div className="end">End call</div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
