import type { DaySlide, Edition } from '../lib/content';
import { DaysHeader, Editions, Impressions, Summary, type SummaryItem } from '../components/DaysSections';
import Img from '../components/Img';
import YouTube from '../components/YouTube';

const SUMMARY: SummaryItem[] = [
  {
    title: 'Werkplek',
    image: '/assets/images/66a38a78813db0f2240d9713_CommunityDay-feb-24.webp',
    sizes: '(max-width: 479px) 94vw, (max-width: 767px) 76vw, (max-width: 991px) 78vw, 23vw',
    text: 'Verlaat je gebruikelijke werkplek, breng wat variatie in je werkdag en kom naar ons kantoor in het centrum van Utrecht. Je krijgt koffie, een werkplek, samen met anderen of helemaal alleen (als je dat liever hebt), en als bonus helpen we je (bijna) al je problemen op te lossen.',
  },
  {
    title: 'Inspiratie',
    image: '/assets/images/66acad5228542a0995d8ef19_9.jpg',
    sizes: '(max-width: 479px) 94vw, (max-width: 767px) 76vw, (max-width: 991px) 78vw, 23vw',
    text: 'Aan het einde van de dag houden we een talk door een expert. Dus als je niet de hele dag kunt komen - geen zorgen, je bent welkom voor de talk alleen. De onderwerpen variëren van Generative AI en Functional Programming tot Cybersecurity. Kom en laat je inspireren!',
  },
  {
    title: 'Kruisbestuiving',
    image: '/assets/images/66acac9a4e5fa593d6c51b13_18.jpg',
    sizes: '(max-width: 479px) 94vw, (max-width: 767px) 76vw, (max-width: 991px) 78vw, 24vw',
    text: 'We onderschatten goede gesprekken, toevallige ontmoetingen en serendipiteit nooit: we weten dat de meest briljante ideeën vaak ontstaan bij de koffiemachine of aan de bar. En dat is nog een reden waarom we zo van onze Community Days houden.',
  },
];

type Quote = { photo: string; photoSizes?: string; youtube?: string; text: string; name: string; role: string };

const QUOTES: Quote[] = [
  {
    photo: '/assets/images/66b399ed74076a401485fe63_1694507979324.jpeg',
    youtube: '_x3TibVmAHY',
    text: 'Wat me heel erg aanspreekt in de Community Dag is dat kennisdeling centraal staat. En het kennisniveau bij Flock. is vrij hoog, waar wij wel veel profijt van hebben binnen DHL.',
    name: 'Aard KNOL',
    role: 'Lead Recruiter bij DHL.',
  },
  {
    photo: '/assets/images/66b39b393754be88bead7aec_1683131559028.jpeg',
    photoSizes: '82px',
    text: 'Ik vind het heel prettig om weer even te connecten, problemen te overleggen en soms komt er dan heel snel een oplossing bij waar je zelf als team niet aan had gedacht.',
    name: 'CHIARA VAN VLIET',
    role: 'Data Support bij Wagenparkbeheerders.',
  },
  {
    photo: '/assets/images/66b39df14496d4b274ca0a33_Doeke.png',
    text: 'Flock. biedt een mogelijkheid aan om een keer per maand hier aan het werk te gaan met hen en daar maken we graag gebruik van. Dat vinden we leuk!',
    name: 'DOEKE LEZWIJN',
    role: 'Applicatiespecialist bij Hubble Fleet.',
  },
];

function QuoteItem({ quote: q }: { quote: Quote }) {
  return (
    <div className="comdays_faces-item">
      <div className="comdays_faces-img-wrap animate-in">
        <Img src={q.photo} className="head-img" sizes={q.photoSizes} />
        {q.youtube && (
          // opens the video in a lightbox (src/scripts/modules/lightbox.js)
          <a href="#" className="comdays_faces-ply-wrap" data-lightbox-youtube={q.youtube} aria-label="Bekijk de video">
            <img src="/assets/images/66963b9386f5944659908122_play.svg" loading="lazy" alt="" className="comdays-play-bttn" />
          </a>
        )}
      </div>
      <div className="comdays_faces-txt-wrap animate-in">
        <div>
          <p>{`"${q.text}"`}</p>
        </div>
        <p className="comdays_faces-name">{q.name}</p>
        <div className="flex-wrapper">
          <img src="/assets/images/60e2a82e7616f6b5b273b9f9_small-line.svg" loading="lazy" alt="" className="small-line" />
          <p className="p-50">{q.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function CommunityDaysPage({ slides, editions }: { slides: DaySlide[]; editions: Edition[] }) {
  return (
    <>
      <DaysHeader
        className="header com-days _2"
        title={<>Flock.<br />Community Days<br /></>}
        intro="De kracht van Flock. is de kracht van de Community. Twee keer per jaar nodigen we onze partners, collega's en klanten uit om een dag samen te werken in ons kantoor, om anderen te inspireren en zelf geïnspireerd te raken. "
        article={
          <article className="content-com-days_header min-margin">
            <div className="box-com-days_header animate-in">
              <div className="_100-width relative-flex" />
              <YouTube id="HxcXG6r8SBM" title="FLOCK Community Day Film 2024" ratio={0.5617021276595745} className="video-com-days" />
            </div>
            <div>
              <div className="hide-empty-state" />
            </div>
          </article>
        }
      />
      <Summary items={SUMMARY} sectionClass="section-com-days_sum light big-marg" />
      <section className="section">
        <div className="container small">
          <h2 className="text-left margin-bottom animate-in">Inspirerende inzichten</h2>
          <div className="comdays_faces-wrapper">
            {QUOTES.map((quote) => <QuoteItem key={quote.name} quote={quote} />)}
          </div>
        </div>
      </section>
      <Impressions slides={slides} />
      <Editions editions={editions} />
    </>
  );
}
