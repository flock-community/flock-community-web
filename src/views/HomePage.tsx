import type { Case, Organisation, Person, Post, Video } from '../lib/content';
import Button from '../components/Button';
import HeroVideo, { SLOMO_REVERSE } from '../components/HeroVideo';
import { FeaturedCaseCard, FeaturedEventCard, LatestPostCard, type FeaturedEvent } from '../components/HomeCards';
import Img from '../components/Img';
import Team from '../components/Team';
import VideoCard from '../components/VideoCard';

export type Quote = { text: string; source: string; author: Person; role: string };

type Props = {
  team: Person[];
  mobileTeam: Person[];
  clients: Organisation[];
  video: Video;
  quote: Quote;
  event: FeaturedEvent;
  featuredCase: Case;
  latestPost: Post;
};

type Pillar = { tag: string; tagClass: string; title: string; image: string; sizes: string; text: React.ReactNode; href: string; button: string; buttonClass: string; childClass: string };

const PILLARS: Pillar[] = [
  {
    tag: 'Software engineering', tagClass: 'tag green page', title: 'de beste consultants',
    image: '/assets/images/67054efed4a642937dfa8bcd_22.png', sizes: '(max-width: 1200px) 100vw, 1200px',
    text: 'Onze consultants zijn ook ervaren engineers. Super slim, enthousiast en uitstekend in communicatie - en wie zegt dat perfectie niet bestaat?',
    href: '/over-ons', button: 'Over Flock.', buttonClass: 'button green no-margin', childClass: 'flexbox-child',
  },
  {
    tag: 'Community', tagClass: 'tag yellow page', title: 'unieke community ',
    image: '/assets/images/670550ab9ff0f3caaf3a44e9_Elisabeth Van Lent Photography - Flock Community-36.jpg', sizes: '(max-width: 1600px) 100vw, 1600px',
    text: 'Flock. software engineering consultants, klanten en partners vormen samen de Flock. Community: een ecosysteem waar de wildste ideeën werkelijkheid worden.',
    href: '/events', button: 'Onze events', buttonClass: 'button yellow no-margin', childClass: 'flexbox-child _33',
  },
  {
    tag: 'Klanten', tagClass: 'tag page', title: 'echt betrokken ',
    image: '/assets/images/670550e1b4d36ab8f4b11b6f_Elisabeth Van Lent Photography - Flock Community-27.jpg', sizes: '(max-width: 1600px) 100vw, 1600px',
    text: <>Ons doel is niet <em>meer</em>, maar <em>beter</em>: in nauwe samenwerking met onze klanten bedenken wij altijd de optimale oplossingen. We gaan samen voor het beste resultaat.</>,
    href: '/cases', button: 'Onze cases', buttonClass: 'button no-margin', childClass: 'flexbox-child _33',
  },
];

const LINE = <img src="/assets/images/60e2a666df8a0c1bfc443430_line.svg" loading="lazy" alt="" className="_100-width" />;

/** Client logos; rendered twice so the marquee loops seamlessly */
function ClientLogos({ clients }: { clients: Organisation[] }) {
  return (
    <div role="list" className="collection-list">
      {clients.map((org) => <div key={org.id} role="listitem" className="collection-item"><Img src={org.data.logo} className="image" sizes="100vw" /></div>)}
    </div>
  );
}

function Column({ children }: { children: React.ReactNode }) {
  return (
    <div className="col">
      <div className="container small margin">
        <div className="_100-width animate-in">
          <div role="list" className="_100-width">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage({ team, mobileTeam, clients, video, quote, event, featuredCase, latestPost }: Props) {
  return (
    <>
      <header className="header">
        <HeroVideo src={SLOMO_REVERSE} />
        <div className="container flex-centered">
          <h1 className="hero-title">Fly HigH <br />with The Flock.<br /></h1>
          <Team team={team} mobile={mobileTeam} />
          <div className="sub_wrapper">
            <p className="hero-paragraph home">Wat AI niet kan, doen wij wel: luisteren, echt begrijpen, adviseren. Wij zijn een community van software engineering consultants. We bouwen niet alleen - wij denken mee over strategie, architectuur en implementatie. Flock.: elkaar inspireren, risico’s durven nemen en samen steeds (nog) beter worden.</p>
            <a href="/over-ons" className="button">Meer over Flock</a>
          </div>
        </div>
      </header>
      <section className="section light pattern">
        <div className="container">
          <h2 className="text-centered animate-in">Dit is Flock.</h2>
          <div className="flexbox-content_parent com-days">
            {PILLARS.map((p) => (
              <div key={p.tag} className={p.childClass}>
                <div className="content animate-in">
                  <div className="box_tag-top">
                    <div className={p.tagClass}>{p.tag}</div>
                  </div>
                  <div className="box box-dark">
                    <h3 className="text-centered">{p.title}</h3>
                    <div className="thumbnail-image_parent-small"><Img src={p.image} alt="Alt Text" className="image_cover" sizes={p.sizes} /></div>
                    <p className="text-centered larger">{p.text}<br /></p>
                  </div>
                  <div className="box_button-footer"><Button href={p.href} className={p.buttonClass} label={p.button} /></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="clients-section rotated">
        <div className="marque clients">
          <div className="collection-list-wrapper-2">
            <ClientLogos clients={clients} />
          </div>
          <div>
            <ClientLogos clients={clients} />
          </div>
        </div>
      </div>
      <section className="section no-padding-bottom no-padding-sides">
        <div className="container margin">
          <h2 className="text-centered animate-in">What&#x27;s Happening @ Flock.</h2>
          <p className="text-centered margin-bottom_m animate-in larger"><a href="https://www.linkedin.com/company/flockcommunity/?viewAsMember=true" target="_blank" className="link-3">Volg onze nieuwe updates</a></p>
        </div>
        {LINE}
        <div className="container">
          <div className="container small margin">
            <div className="_100-width">
              <div role="list" className="_100-width">
                <div role="listitem" className="_100-width"><VideoCard video={video} alwaysDescription /></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section no-padding-bottom no-padding-sides">
        {LINE}
        <div className="container">
          <div className="collection-list-wrapper-3">
            <div role="list">
              <div role="listitem" className="quote-wrapper animate-in">
                <div className="head-wrapper_onpage animate-in"><Img src={quote.author.data.photo} className="head-img" sizes="100vw" /></div>
                <div className="quote-div animate-in">
                  <div className="quote-max-width">
                    <p className="quote">{quote.text}</p>
                  </div>
                  <p className="cap-head">{quote.source}</p>
                  <div className="flex-wrapper">
                    <img src="/assets/images/60e2a82e7616f6b5b273b9f9_small-line.svg" loading="lazy" alt="" className="small-line" />
                    <p>{`${quote.author.data.name} - ${quote.role}`}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {LINE}
      </section>
      <section className="section">
        <div className="columns-3">
          <Column><FeaturedEventCard event={event} /></Column>
          <Column><FeaturedCaseCard item={featuredCase} /></Column>
          <Column><LatestPostCard post={latestPost} /></Column>
        </div>
      </section>
    </>
  );
}
