import type { ReactNode } from 'react';
import Icon from './Icon';
import platformIcons from '../data/platformIcons.json';

export type Platform = keyof typeof platformIcons;

type Props = {
  href: string;
  label: string;
  className?: string;
  color?: string;
  external?: boolean;
  /** small platform logos (LinkedIn, Medium, Meetup) after the label */
  platforms?: Platform[];
  /** show the small arrow icon */
  arrow?: boolean;
  /** extra content after the label (e.g. a YouTube logo) */
  children?: ReactNode;
};

/** The site's standard button link: <a class="button"><div class="button-content">…</div></a> */
export default function Button({ href, label, className = 'button', color, external, platforms = [], arrow, children }: Props) {
  return (
    <a href={href} target={external ? '_blank' : undefined} style={color ? { backgroundColor: color } : undefined} className={className}>
      <div className="button-content">
        <div className="text-button">{label}</div>
        {platforms.map((p) => <img key={p} src={platformIcons[p]} loading="lazy" alt="" className="m-small" />)}
        {children}
        {arrow && <Icon name="arrow-small" className="arrow-small" />}
      </div>
    </a>
  );
}

export const YOUTUBE_ICON = '/assets/images/62cfcd5261dae945f48c4aea_youtube-icon%201.svg';
