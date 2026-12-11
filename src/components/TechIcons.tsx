import tech from '../data/tech.json';
import { encodePath } from '../lib/images';

const lookup = (id: string) => (tech as Record<string, { name: string; icon: string }>)[id] ?? { name: id, icon: '' };

type Props = {
  ids: string[];
  /** class of the role="list" element */
  className: string;
  /** use the technology name as alt text */
  named?: boolean;
};

/** Row of technology logos */
export default function TechIcons({ ids, className, named = true }: Props) {
  return (
    <div role="list" className={className}>
      {ids.map((id) => (
        <div key={id} role="listitem" className="technologie-icon_box">
          <img src={encodePath(lookup(id).icon)} loading="lazy" alt={named ? lookup(id).name : ''} className="techno-icon" />
        </div>
      ))}
    </div>
  );
}
