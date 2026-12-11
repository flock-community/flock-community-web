import type { Case, Post } from '../lib/content';
import { caseUrl } from '../lib/content';
import Button, { type Platform } from './Button';
import Img from './Img';
import TechIcons from './TechIcons';

const SIZES = '(max-width: 479px) 96vw, (max-width: 767px) 97vw, (max-width: 991px) 98vw, 33vw';

export type FeaturedEvent = { title: string; image: string; host: string; text: string; link: string; platforms: Platform[] };

function Tag({ label }: { label: string }) {
  return <div className="box-top"><div className="boxtag-long">{label}</div></div>;
}

/** Homepage "Event" column (content from the page's front matter) */
export function FeaturedEventCard({ event: e }: { event: FeaturedEvent }) {
  return (
    <div role="listitem" className="_100-width">
      <Tag label="Event" />
      <div className="event-homepage-2">
        <h3>{e.title}</h3>
        <Img src={e.image} className="case-image_home" sizes={SIZES} />
        <div className="flex-wrapper">
          <p>Hosted by</p>
          <Img src={e.host} className="event-logo" sizes={SIZES} />
        </div>
        <p className="paragraph-7">{e.text}</p>
        <Button href={e.link} external className="button no-margin" label="Meer info" platforms={e.platforms} arrow />
      </div>
    </div>
  );
}

/** Homepage "Case" column */
export function FeaturedCaseCard({ item }: { item: Case }) {
  const { title, thumbnail, intro, technologies } = item.data;
  return (
    <div role="listitem" className="_100-width">
      <Tag label="Case" />
      <div className="event-homepage">
        <h3>{title}</h3>
        <Img src={thumbnail} className="case-image_home" sizes={SIZES} />
        <p>{intro}</p>
        <h4>Technologieën</h4>
        <div className="button-block">
          <div className="div-block-9">
            <div className="_100-width">
              <TechIcons ids={technologies} className="technologie-icon_wrapper" />
            </div>
          </div>
          <Button href={caseUrl(item)} className="button green no-margin" label="Bekijk deze case" />
        </div>
      </div>
    </div>
  );
}

/** Homepage "blog" column: the latest post */
export function LatestPostCard({ post }: { post: Post }) {
  const p = post.data;
  return (
    <div role="listitem" className="_100-width">
      <Tag label="blog" />
      <div className="event-homepage-3">
        <div className="_100-width justify-center">
          <h3>{p.title}</h3>
        </div>
        <Img src={p.image} alt={p.imageAlt || p.title} className="case-image_home" sizes={SIZES} />
        <p>{p.excerpt}</p>
      </div>
      <div className="button-block minus animate-in">
        <Button href={p.url} external className="button no-margin" label="Lees verder" arrow />
      </div>
    </div>
  );
}
