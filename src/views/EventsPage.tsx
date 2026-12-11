import type { Event } from '../lib/content';
import Checkboxes, { type Check } from '../components/Checkboxes';
import EventCard from '../components/EventCard';
import HeroVideo, { SLOMO_REVERSE } from '../components/HeroVideo';

const CHECKS: Check[] = [
  { text: 'Blijf op de hoogte van de laatste ontwikkelingen', class: 'heading-12' },
  { text: 'Leer met elkaar en van elkaar', class: 'heading-13' },
  { text: 'Mooi netwerk van mensen met passie', class: 'heading-14' },
];

export default function EventsPage({ events }: { events: Event[] }) {
  return (
    <section className="section padding-top-xl">
      <HeroVideo src={SLOMO_REVERSE} />
      <div className="container flex-centered">
        <h1 className="hero-title">kennis delen</h1>
        <div className="intro-wrapper">
          <p className="hero-paragraph wider animate-in">Bij Flock. delen wij graag onze kennis. Daarom organiseren wij regelmatig events waar gelijkgestemden samen komen om elkaar te inspireren, van elkaar te leren en gezamenlijk impact te maken. Wees welkom op een van onze:<br /> <a href="/flock-community-days">Community Days </a><br /><a href="/flock-hack-days">Flock. Days</a></p>
        </div>
      </div>
      <Checkboxes checks={CHECKS} />
      <article className="container small margin">
        <h2 className="text-centered animate-in">Aankomende events</h2>
        <div className="_100-width">
          <div role="list" className="_100-width">
            {events.map((item) => <EventCard key={item.id} item={item} />)}
          </div>
        </div>
      </article>
    </section>
  );
}
