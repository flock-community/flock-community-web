export const SLOMO = 'https://www.dropbox.com/s/muoasdsq8dz1fl6/flock-video-slomo.mp4?raw=1&autoplay=1';
export const SLOMO_REVERSE = 'https://www.dropbox.com/s/z3nhmwiawd05pth/flock-video-slomo-reverse-compressed.mp4?raw=1&autoplay=1';

/** Looping background video */
export default function HeroVideo({ src = SLOMO, className }: { src?: string; className?: string }) {
  // React drops the `muted` attribute when rendering to HTML, and browsers only autoplay
  // muted videos, so the <video> element is written as an HTML string.
  const video = `<video autoplay loop muted playsinline><source src="${src.replace(/&/g, '&amp;')}" type="video/mp4">Your browser does not support the video tag.</video>`;
  return <div className={className ? `header-hero-bg-video ${className}` : 'header-hero-bg-video'} dangerouslySetInnerHTML={{ __html: video }} />;
}
