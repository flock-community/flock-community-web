import type { Person } from '../lib/content';
import Img from './Img';

/** Team member face with name overlay (hover-face interaction) */
export function TeamMember({ person }: { person: Person }) {
  return (
    <div className="hero-team_member" data-hover-face="">
      <Img src={person.data.photo} alt={person.data.name} className="head-img" sizes="100vw" />
      <div className="name-overlay">
        <div className="name">{person.data.name}</div>
      </div>
    </div>
  );
}

/** Team faces: the whole team (shuffled client-side, 7 kept, see modules/team.js) and,
 *  for small screens, a hand-picked list. */
export default function Team({ team, mobile }: { team: Person[]; mobile: Person[] }) {
  return (
    <div className="team">
      <div className="hero-team_collection-wrapper">
        <div role="list" className="hero-team_collection-list" data-team-shuffle="7">
          {team.map((person) => (
            <div key={person.id} role="listitem" className="hero-team_collection-item"><TeamMember person={person} /></div>
          ))}
        </div>
      </div>
      <div className="smallerscreens">
        <div role="list" className="hero-team_collection-list">
          {mobile.map((person) => (
            <div key={person.id} role="listitem" className="hero-team_collection-item_smallerscreens animate-in"><TeamMember person={person} /></div>
          ))}
        </div>
      </div>
    </div>
  );
}
