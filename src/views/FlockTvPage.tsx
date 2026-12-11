import type { Video } from '../lib/content';
import { YOUTUBE_ICON } from '../components/Button';
import HeroVideo, { SLOMO_REVERSE } from '../components/HeroVideo';
import Icon from '../components/Icon';
import VideoCard from '../components/VideoCard';

export default function FlockTvPage({ videos }: { videos: Video[] }) {
  return (
    <>
      <section className="section padding-top-xl">
        <header className="container flex-centered">
          <h1 className="hero-title">Flock. TV</h1>
        </header>
        <div className="container">
          <div>
            <div role="list" className="grid-2-col">
              {videos.map((video) => (
                <div key={video.id} role="listitem" className="video-item"><VideoCard video={video} /></div>
              ))}
            </div>
          </div>
        </div>
        <HeroVideo src={SLOMO_REVERSE} />
      </section>
      <section className="section">
        <div className="container small">
          <div className="join">
            <h3 className="animate-in">Abonneer op ons kanaal</h3>
            <p className="hero-paragraph wider animate-in"><br />om niks te missen!</p>
            <a href="https://www.youtube.com/channel/UCDYeplQF72BqZuPLD57o-3Q" target="_blank" className="button custom">
              <div className="button-content">
                <div className="text-button">Naar Youtube</div>
                <img src={YOUTUBE_ICON} loading="lazy" alt="" className="y-small" />
                <Icon name="arrow-small" className="arrow-small" />
              </div>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
