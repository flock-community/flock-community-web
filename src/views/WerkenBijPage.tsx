import type { Case, GallerySlide as Slide, Person } from '../lib/content';
import CarouselControls from '../components/CarouselControls';
import { FeaturedCase } from '../components/CaseCards';
import { GallerySlide } from '../components/Gallery';
import Icon from '../components/Icon';
import Team from '../components/Team';
import YouTube from '../components/YouTube';

type Props = {
  team: Person[];
  mobileTeam: Person[];
  gallery: Slide[];
  featuredCases: Case[];
};

export default function WerkenBijPage({ team, mobileTeam, gallery, featuredCases }: Props) {
  return (
    <>
      <section className="section werken-bij">
        <div className="werken-bij-wrap">
          <div className="container flex-centered">
            <h1 className="hero-title">join flock.</h1>
          </div>
          <div className="container">
            <figure className="play-icon">
              <Icon name="play" className="play-video-icon _100" />
              <Icon name="play-round" className="play-video-icon _100 mobile" />
            </figure>
            <YouTube id="vNFqJgd9Igc" title="FLOCK JAAROVERZICHT 2022 | REWIND" ratio={0.5617021276595745} className="video-2 animate-in" />
          </div>
          <h2 className="heading-10 animate-in">wij zijn op zoek naar</h2>
          <div className="vacatures">
            <div className="columns-2 animate-in">
              <div className="column-3 hide" />
              <div className="column-3">
                <div className="gallery-box-full-stack-engineer">
                  <h1 className="heading-8"><strong className="boxtag-long-blue">ENTHOUSIASTE ENGINEERS</strong></h1>
                  <p className="paragraph-2"><strong className="bold-text-7"><br />Wil jij je technisch en persoonlijk blijven ontwikkelen? Jezelf uitdagen en samen met gelijkgestemden elke dag een beetje beter worden? Dan is Flock. de werkgever voor jou! Wij zijn een community van gepassioneerde software engineers die elkaar naar grotere hoogten brengen. Kennis delen en elkaar inspireren staat centraal bij Flock.<br /><br />Elke twee weken organiseren we de Flock. Dag, waar we samenwerken aan innovatieve projecten. Op deze dag delen toonaangevende tech leads en software architecten uit de markt hun kennis. We houden het niet voor onszelf: we delen graag met elkaar en met engineers buiten Flock. op een meetup of door middel van een blogpost. Werk je op de Flock. dag aan een project en heb je meer tijd nodig, dan kun je een hack week inplannen. Dit betekent samen met een collega een week werken aan een opensource project of een talk voorbereiden voor een conferentie.<br /><br />Regelmatig bezoeken we conferenties of we trekken onszelf terug op een mooie locatie om een aantal dagen met elkaar te hacken. En omdat we van gezelligheid houden staan Flock. borrels bekend als dé plek om de beste engineers te ontmoeten onder het genot van een drankje of meer (meestal meer).<br /><br />Vanuit ons kantoor in Utrecht werken we aan opdrachten en projecten voor onze klanten. Flock. engineers tonen lef en werken samen met de klant aan de juiste technische oplossing. We staan bij onze klanten bekend dat we de leiding nemen en met creatieve oplossingen komen voor complexe vraagstukken. Het is dan ook geen verrassing dat meerdere klanten expliciet naar Flock. engineers vragen. Wij maken het verschil op de IT-planeet.<br /><br />Bij Flock. hebben we altijd plek voor gepassioneerde software engineers. De meeste engineers zijn full stack en hebben een specialisme in front-end, backend of test automation. Ben jij een software engineer en wil jij je snel ontwikkelen en het verschil maken, kom gerust langs voor een kop koffie en ga weer naar huis met een te gekke Flock. zonnebril op.</strong></p>
                  <a href="/contact" className="button-copy">Neem contact op</a>
                </div>
              </div>
              <div className="column-3 hide" />
            </div>
          </div>
          <div className="team_wrapper-werken-bij animate-in">
            <Team team={team} mobile={mobileTeam} />
          </div>
          <div className="container small">
            <div className="join">
              <h3 className="animate-in">Fly Higher with us?</h3>
              <p className="hero-paragraph wider animate-in"><br />Ben jij toe aan de volgende stap in je carrière?</p>
              <a href="/contact" className="button animate-in no-margin-tablet">Neem contact op</a>
            </div>
          </div>
        </div>
      </section>
      <div className="desktop-gallery-section comdays-page">
        <div className="container">
          <h2 className="text-centered animate-in">Deel jij dezelfde passie?</h2>
        </div>
        <div className="gallery-wrapper">
          <div className="swiper" data-carousel="">
            <div role="list" className="swiper-wrapper">
              {gallery.map((slide, i) => <GallerySlide key={slide.id} slide={slide} n={i + 1} total={gallery.length} />)}
            </div>
          </div>
          <CarouselControls className="com-days werken-bij" />
        </div>
      </div>
      <section className="section">
        <div className="container">
          <h2 className="animate-in">Uitgelichte cases</h2>
          <div>
            <div role="list" className="flexbox-content_parent">
              {featuredCases.map((item) => <FeaturedCase key={item.id} item={item} />)}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
