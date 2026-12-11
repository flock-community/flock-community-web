import type { GallerySlide as Slide } from '../lib/content';
import Img from './Img';

function Counter({ n, total }: { n: number; total: number }) {
  return <div className="flex-wrapper"><div>{n}</div><div>{`/${total}`}</div></div>;
}

/** Gallery carousel slide with title and text (/werken-bij) */
export function GallerySlide({ slide, n, total }: { slide: Slide; n: number; total: number }) {
  const s = slide.data;
  return (
    <div role="listitem" className="swiper-slide">
      <div className="slide">
        <div className="slider-content swip-slid">
          <div className="gallery-box">
            <div className="boxtag-long dark werken-bij"><Counter n={n} total={total} /></div>
            <div className="gallery-pic">
              <Img src={s.image} alt={s.imageAlt || s.title} className="image_cover" sizes="(max-width: 479px) 87vw, (max-width: 767px) 85vw, (max-width: 991px) 40vw, 32vw" />
            </div>
            <div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Gallery slide with a centered counter (/over-ons) */
export function GalleryCountSlide({ slide, n, total }: { slide: Slide; n: number; total: number }) {
  const s = slide.data;
  return (
    <div role="listitem" className="swiper-slide">
      <div className="slide">
        <div className="slider-content swip-slid">
          <div className="gallery-box com-days">
            <div className="justify-center">
              <div className="boxtag-long count"><Counter n={n} total={total} /></div>
            </div>
            <div className="gallery-pic"><Img src={s.image} className="image_cover" sizes="100vw" /></div>
            <div>
              <h3 className="heading">{s.title}</h3>
              <p className="larger">{s.text}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
