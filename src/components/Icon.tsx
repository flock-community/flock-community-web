// Inline SVG icons from src/icons
import arrow from '../icons/arrow.svg?raw';
import arrowSmall from '../icons/arrow-small.svg?raw';
import github from '../icons/github.svg?raw';
import instagram from '../icons/instagram.svg?raw';
import linkedin from '../icons/linkedin.svg?raw';
import medium from '../icons/medium.svg?raw';
import play from '../icons/play.svg?raw';
import playRound from '../icons/play-round.svg?raw';

const icons = { arrow, 'arrow-small': arrowSmall, github, instagram, linkedin, medium, play, 'play-round': playRound };

export type IconName = keyof typeof icons;

/** A <div> holding the inline SVG icon */
export default function Icon({ name, className }: { name: IconName; className: string }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: icons[name] }} />;
}
