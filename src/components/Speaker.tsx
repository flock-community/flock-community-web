import type { Speaker } from '../lib/content';
import { escapeHtml } from '../lib/format';
import Button, { YOUTUBE_ICON } from './Button';
import Img from './Img';

const PLUS = '/assets/images/668d3bf1a0eb9b71525ad0e9_plus.svg';

function CloseButton({ className }: { className: string }) {
  return (
    <div className={`partners-pop-up_close ${className}`} role="button" tabIndex={0} aria-label="Sluiten">
      <img src={PLUS} loading="lazy" alt="" className="partners-pop-up_open-icon" />
    </div>
  );
}

/** Speaker card with its pop-up (/netwerk). `bio` is the rendered markdown body. */
export default function SpeakerCard({ speaker, bio }: { speaker: Speaker; bio: string }) {
  const s = speaker.data;
  // the bio sits next to the name and role, without a wrapper element
  const text = `<h3 class="pop-up-heading">${escapeHtml(s.name)}</h3><p>${escapeHtml(s.role)}</p>${bio}`;
  return (
    <div role="listitem" className="speaker-item">
      <div className="slider-content swip-slid">
        <div className="partners-box">
          <div className="boxtag-long boxtag-slider">
            <div className="flex-wrapper"><div>{s.company}</div></div>
          </div>
          <div className="partners-pop-up_open" role="button" tabIndex={0} aria-label={`Meer over ${s.name}`} aria-haspopup="dialog">
            <img src={PLUS} loading="lazy" alt="" className="partners-pop-up_open-icon" />
          </div>
          <div className="partners-slide_pop-up" role="dialog" aria-modal="true" aria-label={s.name}>
            <div className="partners-slide_pop-up-wrap">
              <div className="partners-slide_pop-up-left">
                <Img src={s.popupPhoto} className="partners-slide_pop-up-left-img" sizes="100vw" />
                <div className="partners-slide_pop-up-left-txt" dangerouslySetInnerHTML={{ __html: text }} />
                <CloseButton className="hide-desktop" />
              </div>
              <div className="partners-slide_pop-up-right">
                <div className="slide-popup-right-tag-self">Latest talk</div>
                <h3 className="pop-up-heading _2">{s.talk}</h3>
                {s.talkImage && <Img src={s.talkImage} className="partners-slide_pop-up-right-img" sizes="100vw" />}
                <div className="box_tag-bottom popup-morebutton">
                  <Button href={s.talkUrl} external className="button no-margin" label="Bekijk talk" arrow>
                    <img src={YOUTUBE_ICON} loading="lazy" alt="" className="m-small" />
                  </Button>
                </div>
              </div>
              <CloseButton className="hide-tablet" />
            </div>
          </div>
          <div className="speaker-pic">
            <Img src={s.photo} className="image_cover" sizes="(max-width: 479px) 58vw, (max-width: 767px) 57vw, (max-width: 991px) 36vw, 18vw" />
          </div>
          <div>
            <h3>{s.name}</h3>
            <p>{s.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
