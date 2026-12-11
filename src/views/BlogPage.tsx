import type { Person, Post } from '../lib/content';
import HeroVideo, { SLOMO_REVERSE } from '../components/HeroVideo';
import { PostCard, PostCardFiltered } from '../components/PostCards';

export type BlogCategory = 'persoonlijk' | 'technisch';

const TABS: { url: string; label: string; id: BlogCategory }[] = [
  { url: '/blog-technisch', label: 'Technisch', id: 'technisch' },
  { url: '/blog-persoonlijk', label: 'Persoonlijk', id: 'persoonlijk' },
];

/** Blog overview; `category` narrows the list (/blog-persoonlijk, /blog-technisch) */
export default function BlogPage({ posts, people, category }: { posts: Post[]; people: Person[]; category?: BlogCategory }) {
  return (
    <section className="section padding-top-xl">
      <header className="container flex-centered">
        <h1 className="hero-title">Information <br />overload</h1>
        <div className="intro-wrapper">
          <p className="hero-paragraph wider animate-in">Benieuwd naar meer? Lees onze blogs.</p>
        </div>
        <div className="filter-text animate-in">Filter</div>
        <div className="tabs animate-in">
          {TABS.map((tab) => (
            <a key={tab.id} href={tab.url} className="filter" aria-current={tab.id === category ? 'page' : undefined}>{tab.label}</a>
          ))}
        </div>
      </header>
      <div className="container">
        <div>
          <div role="list" className="flexbox-content_parent">
            {category
              ? posts.filter((p) => p.data.category === category).map((post) => (
                <PostCardFiltered key={post.id} post={post} people={people} withSummary={category === 'persoonlijk'} />
              ))
              : posts.map((post) => <PostCard key={post.id} post={post} people={people} />)}
          </div>
        </div>
      </div>
      <HeroVideo src={SLOMO_REVERSE} />
    </section>
  );
}
