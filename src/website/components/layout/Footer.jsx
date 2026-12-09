import { Link } from 'react-router-dom';
import { Mic } from 'lucide-react';
import Container from './Container';
import { footerColumns } from '../../data/navigationData';

export default function Footer() {
  return (
    <footer>
      <Container>
        <div className="grid w-full gap-10 pb-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <a className="logo" href="#top"><i />JeevaAI</a>
            <p className="mt-4 max-w-xs text-[15px]">Voice AI infrastructure for teams that live on the phone. Build, launch and review human-like voice agents.</p>
            <p className="mt-4 inline-flex items-center gap-2 text-[13px]"><Mic size={14} className="text-[var(--c)]" /> Inbound · Outbound · Web calls</p>
          </div>
          {footerColumns.map((col) => (
            <div key={col.title} className="ft">
              <h4 className="mb-3 font-bold text-[var(--fg)]">{col.title}</h4>
              <ul className="space-y-2 text-[15px]">
                {col.links.map((l) => <li key={l.label}>{l.to ? <Link to={l.to}>{l.label}</Link> : <a href={l.href}>{l.label}</a>}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex w-full flex-wrap justify-between gap-3 border-t border-[var(--line)] pt-6 text-[13px]">
          <span>© {new Date().getFullYear()} JeevaAI. Voice AI infrastructure.</span>
          <span>Agents · Campaigns · Call intelligence</span>
        </div>
      </Container>
    </footer>
  );
}
