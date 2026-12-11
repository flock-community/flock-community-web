import type { Video } from '../lib/content';
import { dmy } from '../lib/format';
import YouTube from './YouTube';

/** Video article (/flock-tv and the homepage) */
export default function VideoCard({ video, alwaysDescription }: { video: Video; alwaysDescription?: boolean }) {
  const v = video.data;
  return (
    <article className="content animate-in">
      <div className="box_tag-top">
        <div className="tag">{dmy(v.date)}</div>
        {v.duration && <div className="tag yellow length">{v.duration}</div>}
      </div>
      <div className="box">
        <div className="video-item-title">
          <h3 className="text-centered">{v.title}</h3>
        </div>
        <div className="_100-width">
          <YouTube id={v.youtube} title={v.title} />
        </div>
        <div className="video-item-p">
          {(alwaysDescription || v.description) && <p className="text-center text-centered">{v.description}</p>}
        </div>
      </div>
    </article>
  );
}
