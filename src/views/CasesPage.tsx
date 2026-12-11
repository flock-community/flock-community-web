import type { Case } from '../lib/content';
import { CaseItem } from '../components/CaseCards';
import Checkboxes from '../components/Checkboxes';
import HeroVideo, { SLOMO_REVERSE } from '../components/HeroVideo';

const CHECKS = [{ text: 'Frontrunners in technologie' }, { text: 'altijd het beste resultaat' }, { text: 'Alle kennis in huis' }];

export default function CasesPage({ cases }: { cases: Case[] }) {
  return (
    <section className="section padding-top-xl">
      <HeroVideo src={SLOMO_REVERSE} />
      <div className="container flex-centered">
        <h1 className="hero-title">Frontrunners</h1>
        <div className="intro-wrapper">
          <p className="hero-paragraph wider animate-in">Optimale oplossingen voor complexe vraagstukken<br />&zwj;<br />React, Vue, Angular, Java, Web Components, Scala, Zio, Springboot, Kotlin<br /><br /> You name it, we know it!</p>
        </div>
      </div>
      <Checkboxes checks={CHECKS} />
      <div className="container">
        <div className="_100-width">
          <div role="list" className="_100-width">
            {cases.map((item) => <CaseItem key={item.id} item={item} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
