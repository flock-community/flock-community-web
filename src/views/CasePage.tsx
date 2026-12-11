import type { Case } from '../lib/content';
import { CaseCard } from '../components/CaseCards';
import HeroVideo from '../components/HeroVideo';
import Img from '../components/Img';
import TechIcons from '../components/TechIcons';

/** A case page; `body` is the rendered markdown, `others` the "Andere cases" */
export default function CasePage({ item, body, others }: { item: Case; body: string; others: Case[] }) {
  const c = item.data;
  return (
    <>
      <section className="section padding-top-xl">
        <div className="container small">
          <h1 className="text-centered animate-in">{c.title}</h1>
          <div className="intro-wrapper">
            <p className="hero-paragraph wider animate-in">{c.intro}</p>
          </div>
        </div>
        <div className="container cases-page">
          <div className="_100-width justify-center">
            <TechIcons ids={c.technologies} className="techno-case-top-icons animate-in" />
          </div>
          <article className="case-box">
            <Img src={c.background} className="casepage_image-background" sizes="(max-width: 479px) 79vw, (max-width: 767px) 84vw, (max-width: 991px) 76vw, 738px" />
            <div className="animate-in richtext" dangerouslySetInnerHTML={{ __html: body }} />
          </article>
        </div>
        <HeroVideo src={c.video} />
      </section>
      <section className="section no-padding-top">
        <div className="container">
          <h2 className="text-centered animate-in">Andere cases</h2>
          <div>
            <div role="list" className="flexbox-content_parent">
              {others.map((other) => <CaseCard key={other.id} item={other} />)}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
