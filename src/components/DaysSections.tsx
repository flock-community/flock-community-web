import type { ReactNode } from 'react';
import type { DaySlide as Slide, Edition } from '../lib/content';
import CarouselControls from './CarouselControls';
import { DaySlide, EditionCard } from './Days';
import HeroVideo, { SLOMO_REVERSE } from './HeroVideo';
import Img from './Img';

const TAG_CLASSES = ['tag green page', 'tag yellow page', 'tag page'];

export type SummaryItem = { title: string; image: string; sizes: string; text: string };

export const PATTERN = <img src="/assets/images/60e2dca9460a6273046e82d4_Pattern2.svg" loading="lazy" alt="" className="pattern-dark-lines" />;

/** "Kort samengevat": three numbered cards */
export function Summary({ items, sectionClass }: { items: SummaryItem[]; sectionClass: string }) {
  return (
    <section className={sectionClass}>
      <div className="container">
        <h2 className="text-centered animate-in">Kort samengevat</h2>
        <div className="flexbox-content_parent com-days">
          {items.map((item, i) => (
            <div key={item.title} className="flexbox-child com-days">
              <div className="content animate-in">
                <div className="box_tag-top">
                  <div className={TAG_CLASSES[i]}>{i + 1}</div>
                </div>
                <div className="box box-dark">
                  <h3 className="text-centered">{item.title}</h3>
                  <div className="thumbnail-image_parent-small"><Img src={item.image} alt="Alt Text" className="image_cover" sizes={item.sizes} /></div>
                  <p className="text-centered larger-center">{item.text}<br /></p>
                </div>
                {i === items.length - 1 && <div className="box_button-footer" />}
              </div>
            </div>
          ))}
        </div>
      </div>
      {PATTERN}
    </section>
  );
}

/** "Impressie vorige edities" carousel */
export function Impressions({ slides }: { slides: Slide[] }) {
  return (
    <div className="desktop-gallery-section comdays-page">
      <h2 className="text-centered animate-in">iMPRESSIE <br />VORIGE EDITIES</h2>
      <div className="gallery-wrapper">
        <div className="swiper" data-carousel="">
          <div role="list" className="swiper-wrapper">
            {slides.map((slide, i) => <DaySlide key={slide.id} slide={slide} n={i + 1} />)}
          </div>
        </div>
        <CarouselControls className="com-days" />
      </div>
    </div>
  );
}

/** "Volgende editie" (none planned) and "Vorige edities" */
export function Editions({ editions }: { editions: Edition[] }) {
  return (
    <section className="section-com-days_edition light">
      <div className="container medium">
        <div className="com-days_edition-wrap">
          <h2 className="text-centered animate-in">volgende editie</h2>
          <div className="_100-width">
            <div className="no-events">
              <div>Op dit moment zijn er geen aankomende events.</div>
            </div>
          </div>
        </div>
      </div>
      <div className="container medium">
        <div className="_100-width space-top-medium">
          <h2 className="text-centered animate-in">Vorige edities</h2>
          <div className="content-wrap">
            <div role="list" className="content-half is-past-events">
              {editions.map((edition) => <EditionCard key={edition.id} edition={edition} />)}
            </div>
          </div>
        </div>
      </div>
      {PATTERN}
    </section>
  );
}

/** Hero of the Community Days, Flock. Days and Netwerk pages; `article` fills the box below the intro */
export function DaysHeader({ className, title, intro, article }: { className: string; title: ReactNode; intro: string; article: ReactNode }) {
  return (
    <header className={className}>
      <HeroVideo src={SLOMO_REVERSE} className="com-days-hero" />
      <div className="container flex-centered">
        <h1 className="hero-title">{title}</h1>
        <div className="com_days-wrapper">
          <p className="hero-paragraph home">{intro}<br /></p>
        </div>
      </div>
      <div className="container">
        <div className="container small margin">
          <div className="_100-width">
            {article}
          </div>
        </div>
      </div>
    </header>
  );
}
