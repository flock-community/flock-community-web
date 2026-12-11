import type { Case } from '../lib/content';
import { caseUrl } from '../lib/content';
import Button from './Button';
import Img from './Img';
import TechIcons from './TechIcons';

/** Compact case card ("Andere cases" under a case page) */
export function CaseCard({ item }: { item: Case }) {
  const { title, technologies, thumbnail, color } = item.data;
  return (
    <div role="listitem" className="flexbox-child _33">
      <div className="content animate-in">
        <div className="div-block-3">
          <div className="_100-width justify-center">
            <TechIcons ids={technologies} className="techno-case-top-icons" named={false} />
          </div>
        </div>
        <div className="case-small">
          <h3 className="text-centered">{title}</h3>
          <div className="thumbnail-image_parent-small">
            <Img src={thumbnail} alt={title} className="image_cover" sizes="(max-width: 479px) 80vw, (max-width: 767px) 78vw, (max-width: 991px) 79vw, 24vw" />
          </div>
        </div>
        <div className="box_button-footer"><Button href={caseUrl(item)} color={color} className="button no-margin" label="Bekijk deze case" /></div>
      </div>
    </div>
  );
}

/** Featured case card (/werken-bij) */
export function FeaturedCase({ item }: { item: Case }) {
  const { title, technologies, thumbnail, color } = item.data;
  return (
    <div role="listitem" className="flexbox-child _33 more-padding">
      <article className="content animate-in">
        <div className="div-block-3">
          <div className="_100-width justify-center">
            <TechIcons ids={technologies} className="techno-case-top-icons" />
          </div>
        </div>
        <div className="case-small">
          <h3 className="text-centered">{title}</h3>
          <div className="thumbnail-image_parent-small">
            <Img src={thumbnail} alt="Alt Text" className="image_cover" sizes="(max-width: 479px) 80vw, (max-width: 767px) 78vw, (max-width: 991px) 77vw, 22vw" />
          </div>
        </div>
        <div className="box_button-footer"><Button href={caseUrl(item)} color={color} className="button no-margin" label="Bekijk deze case" /></div>
      </article>
    </div>
  );
}

/** Large case card on the /cases overview */
export function CaseItem({ item }: { item: Case }) {
  const { title, technologies, thumbnail, color, summary, intro } = item.data;
  const url = caseUrl(item);
  return (
    <div role="listitem" className="case-item animate-in">
      <div className="box-top">
        <div style={color ? { color } : undefined} className="boxtag-long">Case</div>
      </div>
      <div className="plateau">
        <a href={url} className="case_image cases-page">
          <Img src={thumbnail} className="image_full-width--contain cases-page" sizes="(max-width: 767px) 83vw, (max-width: 991px) 75vw, 49vw" />
        </a>
        <div className="case-intro">
          <a href={url} className="full-height"><h3 className="text-style-left">{title}</h3><p className="larger">{summary || intro}</p></a>
          <div className="technologien">
            <h4>Technologieën</h4>
            <div className="_100-width">
              <TechIcons ids={technologies} className="technologie-icon_wrapper" />
            </div>
          </div>
          <Button href={url} color={color} className="button green left" label="Bekijk deze case" />
        </div>
      </div>
    </div>
  );
}
