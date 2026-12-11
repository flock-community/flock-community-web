import type { Event } from '../lib/content';
import { dmy } from '../lib/format';
import { encodePath } from '../lib/images';
import Button from './Button';

/** Event card on /events */
export default function EventCard({ item }: { item: Event }) {
  const e = item.data;
  return (
    <div role="listitem" className="event-item animate-in">
      <div className="box-top">
        {e.label && <div className="boxtag-long">{e.label}</div>}
        <div className="boxtag-long yellow">{dmy(e.date)}</div>
      </div>
      <div className="event-homepage">
        <h3>{e.title}</h3>
        {e.image && <img src={encodePath(e.image)} loading="lazy" alt="" className="case-image_home" />}
        <div className="flex-wrapper">
          <p>Hosted by</p>
          {e.host && <img src={encodePath(e.host)} loading="lazy" alt="" className="event-logo" />}
        </div>
        {e.summary && <p className="margin-bottom_m">{e.summary}</p>}
        {e.link && <Button href={e.link} external label="Meer info" platforms={e.platforms} arrow />}
      </div>
    </div>
  );
}
