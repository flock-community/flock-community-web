import type { DaySlide, Edition } from '../lib/content';
import Button, { YOUTUBE_ICON } from '../components/Button';
import { DaysHeader, Editions, Impressions, Summary, type SummaryItem } from '../components/DaysSections';
import Icon from '../components/Icon';
import Img from '../components/Img';
import YouTube from '../components/YouTube';

const LINKEDIN_ICON = '/assets/images/613235e03bfb63e46ec2e04d_linkedin.svg';

const SUMMARY: SummaryItem[] = [
  {
    title: 'Samenwerken',
    image: '/assets/images/63dd234cc2e60b07132007c6_FLOCK-kleurensessie-2023-27.jpg',
    sizes: '(max-width: 2048px) 100vw, 2048px',
    text: ' Kennis is een van de weinige dingen die groeit wanneer je het deelt - daarom staat samenwerken bij ons centraal. We brengen problemen in waar onze klanten mee worstelen. We brainstormen over de oplossingen. We proberen de nieuwste AI uit of bedenken een andere aanpak. ',
  },
  {
    title: 'Persoonlijke ontwikkeling',
    image: '/assets/images/66b51ace08afa1e90a7e1d09_Beach.png',
    sizes: '(max-width: 817px) 100vw, 817px',
    text: 'We houden er niet van om stil te zitten. In ons vakgebied is dat geen goed idee - als je je vaardigheden niet ontwikkelt, zal de technologie je vroeg of laat te slim af zijn. Daarom zijn alle engineers bij Flock. altijd enthousiast om te leren en nieuwe dingen te ontdekken.',
  },
  {
    title: 'Focus',
    image: '/assets/images/66b0ba723dcc2fdb453b0378_13.jpg',
    sizes: '(max-width: 3840px) 100vw, 3840px',
    text: 'Eén Flock.er en een laptop kunnen wonderen verrichten. Maar wat dacht je van een paar? Onze aanpak is maximale focus - daarom komen we twee dagen achter elkaar samen en zetten al onze inspanningen in om echte problemen op te lossen.',
  },
];

function ProjectCard({ tag, title, className, media, button }: { tag: string; title: string; className: string; media: React.ReactNode; button: React.ReactNode }) {
  return (
    <div className={className}>
      <div className="content animate-in">
        <div className="box_tag-top">
          <div className="tag">{tag}</div>
        </div>
        <div className="box box-dark">
          <h3 className="text-centered">{title}</h3>
          <div className="hackdays-projecten-img-wrap">{media}</div>
        </div>
        <div className="box_tag-bottom">{button}</div>
      </div>
    </div>
  );
}

export default function HackDaysPage({ slides, editions }: { slides: DaySlide[]; editions: Edition[] }) {
  return (
    <>
      <DaysHeader
        className="header com-days"
        title={<>Flock. Days<br /></>}
        intro={`Elke twee weken komen we een dag samen om te doen wat we het liefste doen: hacken, hacken en nog meer hacken. Het is "fun for fun's sake", maar we leren ook veel en lossen daadwerkelijke problemen op.`}
        article={<article className="content-com-days_header animate-in" />}
      />
      <Summary items={SUMMARY} sectionClass="section-com-days_sum light" />
      <section className="section">
        <div className="container">
          <h2 className="animate-in">Hack days.<br />Projecten</h2>
          <div className="flexbox-content_parent com-days">
            <ProjectCard
              className="flexbox-child"
              tag="Blog"
              title="Separating IAM from Business Logic with Ory"
              media={<Img src="/assets/images/66b4f0825b65ffede7b47239_Ory.png" alt="Alt Text" className="image_cover" />}
              button={
                <Button href="https://medium.com/flock-community/a-case-study-on-separating-iam-from-business-logic-with-ory-6ecbe3626069" external className="button no-margin" label="Lees verder" arrow>
                  <img src={LINKEDIN_ICON} loading="lazy" alt="" className="m-small" />
                </Button>
              }
            />
            <ProjectCard
              className="flexbox-child _33"
              tag="Case"
              title="WIRESPEC - THE ALTERNATIVE TO OPEN API SPECS"
              media={<Img src="/assets/images/66b4eef6e38f1db9587e14d2_WIRESPEC.png" alt="Alt Text" className="image_cover" sizes="(max-width: 1115px) 100vw, 1115px" />}
              button={
                <Button href="/cases/wirespec" external className="button no-margin" label="Lees verder" arrow>
                  <img src={LINKEDIN_ICON} loading="lazy" alt="" className="m-small" />
                </Button>
              }
            />
            <ProjectCard
              className="flexbox-child _33"
              tag="Video"
              title="Hack-Days 2023"
              media={<YouTube id="_x3TibVmAHY" title="WELCOME TO OUR FLOCK-MEETUPS!" ratio={0.5617021276595745} />}
              button={
                // the arrow sits outside .button-content here, as in the original
                <a href="https://www.youtube.com/watch?v=_x3TibVmAHY" target="_blank" className="button no-margin">
                  <div className="button-content">
                    <div className="text-button">KIJK verder</div>
                    <img src={YOUTUBE_ICON} loading="lazy" alt="" className="m-small" />
                  </div>
                  <Icon name="arrow-small" className="arrow-small" />
                </a>
              }
            />
          </div>
        </div>
      </section>
      <Impressions slides={slides} />
      <Editions editions={editions} />
    </>
  );
}
