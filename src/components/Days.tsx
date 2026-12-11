import type { DaySlide as Slide, Edition } from '../lib/content';
import { longDate } from '../lib/format';
import Button from './Button';
import Img from './Img';
import YouTube from './YouTube';

/** Carousel slide: a YouTube video or an image. The "/6" counter is fixed text in the original. */
export function DaySlide({ slide, n }: { slide: Slide; n: number }) {
  const s = slide.data;
  const community = s.series === 'community-days';
  return (
    <div role="listitem" className="swiper-slide">
      <div className={community ? 'slide' : 'com-days-slide'}>
        <div className="slider-content swip-slid">
          <div className="gallery-box com-days">
            <div className="boxtag-long boxtag-slider com-days">
              <div className="flex-wrapper"><div>{n}</div><div>/6</div></div>
            </div>
            <div className="gallery-pic">
              {s.youtube && <YouTube id={s.youtube} ratio={0.5620608899297424} className="video-com-days" />}
              {s.image && (
                <Img src={s.image} alt={s.imageAlt || s.title} className="image_cover"
                  sizes={community ? '(max-width: 479px) 81vw, (max-width: 767px) 85vw, (max-width: 991px) 40vw, 33vw' : '100vw'} />
              )}
            </div>
            <div className={community ? 'div-block-11' : undefined}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
            {community && <img src="/assets/images/60e2dca9460a6273046e82d4_Pattern2.svg" loading="lazy" alt="" className="pattern-dark-lines" />}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Past edition card */
export function EditionCard({ edition }: { edition: Edition }) {
  const e = edition.data;
  return (
    <div role="listitem" className="event-half">
      <div className="box_tag-top">
        <div className="tag yellow length">{longDate(e.date)}</div>
      </div>
      <div className="box box-dark comdays-box-lastedition">
        <h3>{e.title}</h3>
        <div className="edition_hosted-wrap no-marg">
          <p className="hosted-by-txt">Hosted by</p>
          {e.hosts.map((host) => <Img key={host} src={host} className="hosted-by_img" sizes="(max-width: 767px) 28px, 38px" />)}
        </div>
        <div className="edition-txt-wrap left">
          {e.link && <Button href={e.link} external className="button allign-left" label="Meer info" platforms={e.platforms} arrow />}
        </div>
      </div>
    </div>
  );
}
