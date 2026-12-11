import navigation from '../data/navigation.json';
import Icon, { type IconName } from './Icon';

/** LinkedIn / GitHub / Instagram / Medium links */
export default function SocialIcons() {
  return (
    <div className="social">
      {navigation.social.map((item) => (
        <a key={item.icon} href={item.url} target="_blank" className="footer-icon_box" aria-label={item.title}>
          <Icon name={item.icon as IconName} className="techno-icon" />
        </a>
      ))}
    </div>
  );
}
