import type { GallerySlide as Slide } from '../lib/content';
import CarouselControls from '../components/CarouselControls';
import { GalleryCountSlide } from '../components/Gallery';
import HeroVideo, { SLOMO_REVERSE } from '../components/HeroVideo';
import Img from '../components/Img';
import YouTube from '../components/YouTube';

const CORE_VALUES = [
  { title: 'Lef', text: 'Omdat wij de juiste mix van kennis en karakter hebben, durven we (bijna) alles aan. Wij denken altijd mee, nemen initiatief en leiding waar nodig.' },
  { title: 'Samen', text: 'Het doel van een community is om elkaars ideeën te versterken en elkaar te helpen groeien. Samen maakt Flock. Community een wereld van verschil op de IT-planeet. ' },
  { title: 'Inspireren', text: 'Wij inspireren elkaar en worden graag door anderen geïnspireerd. Meet-ups, trainingen, conferenties, hack-weken en dagen zijn bij Flock. de norm. ' },
  { title: 'Vertrouwen', text: "Wij werken op basis van vertrouwen tussen collega's, klanten en partners. Geen dikke contracten en voorwaarden. Met de goede intentie samenwerken. Keep it simple!" },
];

const GROUP_PHOTOS = [
  '/assets/images/69144289953bc11464884567_flock-samengestelde_groepsfoto-laag_1 (1).jpg',
  '/assets/images/69144299fdaaadc70aa8755e_flock-samengestelde_groepsfoto-laag_2 (1).jpg',
];

// The original page wraps its sections in a (non-standard) <root> element; the CSS relies on it.
const Root = 'root' as unknown as 'div';

export default function OverOnsPage({ gallery }: { gallery: Slide[] }) {
  return (
    <>
      <header className="header over-ons">
        <div className="container flex-centered">
          <div className="intro-wrapper animate-in">
            <h1 className="hero-title">Flock of birds</h1>
            <p className="hero-paragraph">We zijn Flock. – een community van software engineering consultants met kennis, passie en visie. Wij bouwen niet alleen: we begrijpen, adviseren en ontwerpen. Onze ambitie? Echte vooruitgang in de IT-markt, door techniek te koppelen aan inzicht en strategie. </p>
          </div>
        </div>
      </header>
      <div>
        <HeroVideo src={SLOMO_REVERSE} />
        {GROUP_PHOTOS.map((src) => <Img key={src} src={src} alt="Flock teamfoto" className="groepsfoto" sizes="(max-width: 1600px) 100vw, 1600px" />)}
        <div className="mouse-left" />
        <div className="mouse-right" />
      </div>
      <Root>
        <section className="section">
          <div className="container medium">
            <div className="flexbox-content_parent mobile-reverse">
              <div className="flexbox-child _50 text-left justify-center">
                <div className="animate-in">
                  <h2 className="titles animate-in span_color">Onze missie</h2>
                  <div>
                    <p>Durven, elkaar inspireren, samen steeds beter worden – dit is ons credo. Daarom zijn onze klanten, net zoals onze briljante software engineering consultants, een essentieel deel van de Flock. Community. De juiste mensen, kennis en motivatie bij elkaar – dat maakt een wereld van verschil. </p>
                    <p>&zwj;</p>
                  </div>
                </div>
              </div>
              <div className="flexbox-child _50 animate-in">
                <div className="wrapper-img mobile-margin-bottom animate-in">
                  <YouTube id="_I1hOz7sFmw" title="HOE FLOCK IS ONTSTAAN - DE KEY ACHTER EEN GEZOND BEDRIJF" ratio={0.5617021276595745} className="youtube" />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section light">
          <div className="container">
            <h2 className="text-centered margin-bottom animate-in">Wat wij doen</h2>
            <div className="section_box">
              <div className="flexbox-content_parent justify-center">
                <div className="flexbox-child _50 mobile-margin-bottom_m">
                  <div className="wrapper-img animate-in"><Img src="/assets/images/6706c77362dcd2f8195b2723_Elisabeth Van Lent Photography - Flock Community-98.jpg" className="image_cover" sizes="(max-width: 1600px) 100vw, 1600px" /></div>
                </div>
                <div className="flexbox-child _50 text-right">
                  <h2 className="titles animate-in">Superslimme<br /><span className="span_color">engineers</span></h2>
                  <div className="animate-in">
                    <p>Drive, talent en kennis zijn bij Flock. de basisingrediënten. Wij zijn ervan overtuigd dat werken <strong><em>met</em></strong> en niet <strong><em>voor</em></strong> de klant leidt tot de beste resultaten. Iedereen in ons team beschikt over excellente communicatieve vaardigheden. Deze combinatie maakt onze software engineering consultants onmisbaar bij complexe en uitdagende projecten.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section light no-padding-top-bottom">
          <div className="container">
            <div className="section_box">
              <div className="flexbox-content_parent mobile-reverse justify-center">
                <div className="flexbox-child _50 text-left">
                  <h2 className="titles animate-in">unieke<span className="span_color">Community</span></h2>
                  <div className="animate-in">
                    <p>Onze community bestaat uit software engineering consultants, klanten en andere professionals die zich verbonden voelen met Flock.</p>
                    <p>Elke twee weken komen we samen om kennis te delen, elkaar uit te dagen en te inspireren.</p>
                    <p>Dat zijn de — inmiddels befaamde — Flock. Dagen: de events waarop je de kracht van een hechte community écht ervaart.</p>
                    <p>&zwj;</p>
                  </div>
                </div>
                <div className="flexbox-child _50 mobile-margin-bottom_m animate-in">
                  <div className="wrapper-img animate-in"><Img src="/assets/images/6706c7d326e229534b55db53_Elisabeth Van Lent Photography - Flock Community-79.jpg" className="image_cover" sizes="(max-width: 1600px) 100vw, 1600px" /></div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section light">
          <div className="container">
            <div className="section_box">
              <div className="flexbox-content_parent justify-center">
                <div className="flexbox-child _50 mobile-margin-bottom_m">
                  <div className="wrapper-img"><Img src="/assets/images/6706c8a4ec248d88d2959464_CommunityDay-feb-57.jpg" className="image_cover" sizes="100vw" /></div>
                </div>
                <div className="flexbox-child _50 text-right">
                  <h2 className="titles animate-in">Innovatieve <span className="span_color">projecten</span></h2>
                  <div className="animate-in full-height">
                    <p>Op het gebied van software engineering hebben wij alle expertise in huis – zo kun je bij ons terecht voor de meest complexe vraagstukken, van een mobile app tot het ontwikkelen van een volledige IT omgeving. Wij helpen onze klanten maximale &quot;business value&quot; te creëren door middel van software engineering. We zijn onderdeel van jouw team, wij nemen leiding in jouw project of fungeren als consultants – wat er voor jouw situatie nodig is.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="container small">
            <h2 className="text-centered margin-bottom animate-in">Kernwaarden</h2>
            <div className="faq-container">
              <div role="list" className="_100-width space-between">
                {CORE_VALUES.map((value) => (
                  <div key={value.title} role="listitem" className="kernwaarde animate-in">
                    <div className="close-trigger">
                      <div className="faq-icon-2">-</div>
                    </div>
                    <div className="kernwaarden_title-box">
                      <h3 className="faq-heading">{value.title}</h3>
                    </div>
                    <div className="faq-body">
                      <div className="faq-body-cont">
                        <p className="text-centered larger">{value.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Root>
      <div className="desktop-gallery-section comdays-page">
        <h2 className="text-centered animate-in">Achter de schermen</h2>
        <div className="gallery-wrapper">
          <div className="swiper behind" data-carousel="">
            <div role="list" className="swiper-wrapper behind">
              {gallery.map((slide, i) => <GalleryCountSlide key={slide.id} slide={slide} n={i + 1} total={gallery.length} />)}
            </div>
          </div>
          <CarouselControls className="com-days" />
        </div>
      </div>
    </>
  );
}
