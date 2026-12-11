import type { Person, Post } from '../lib/content';
import { byIds } from '../lib/content';
import { dmy } from '../lib/format';
import Button, { type Platform } from './Button';
import Img from './Img';

function AuthorHeads({ authors, people, className, centered }: { authors: string[]; people: Person[]; className?: string; centered?: boolean }) {
  return (
    <div className={className ? `_100-width ${className}` : '_100-width'}>
      {authors.length > 0 && (
        <div role="list" className={centered ? 'flexbox-content_parent justify-center' : 'flexbox-content_parent'}>
          {byIds(people, authors).map((person) => (
            <div key={person.id} role="listitem">
              <div className="small-head"><Img src={person.data.photo} className="head-img" sizes="41px" /></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ReadMore({ post, platforms }: { post: Post; platforms: Platform[] }) {
  return (
    <div className="box_button-footer">
      <Button href={post.data.url} external className="button no-margin" label="Lees verder" platforms={platforms} arrow />
    </div>
  );
}

/** Card on /blog (all posts) */
export function PostCard({ post, people }: { post: Post; people: Person[] }) {
  const p = post.data;
  return (
    <div role="listitem" className="flexbox-child _33 more-padding">
      <article className="content animate-in">
        <div className="box_tag-top">
          <div className="tag">{dmy(p.date)}</div>
        </div>
        <div className="box">
          <div className="_100-width">
            <h3 className="text-centered">{p.title}</h3>
          </div>
          <div className="_100-width">
            <div className="thumbnail-image_parent-small">
              <Img src={p.image} alt={p.imageAlt || p.title} className="image_cover" sizes="(max-width: 479px) 79vw, (max-width: 767px) 76vw, (max-width: 991px) 75vw, 21vw" />
            </div>
            <AuthorHeads authors={p.authors} people={people} />
          </div>
        </div>
        <ReadMore post={post} platforms={p.platforms} />
      </article>
    </div>
  );
}

/** Card on /blog-persoonlijk (with summary) and /blog-technisch (without) */
export function PostCardFiltered({ post, people, withSummary }: { post: Post; people: Person[]; withSummary: boolean }) {
  const p = post.data;
  return (
    <div role="listitem" className="flexbox-child _33">
      <article className="content animate-in">
        <div className="box_tag-top">
          <div className="tag">{dmy(p.date)}</div>
        </div>
        <div className="box">
          <div className="title-min-height">
            <h3 className="text-centered">{p.title}</h3>
          </div>
          <div className="thumbnail-image_parent-small">
            <Img src={p.image} alt={p.imageAlt || p.title} className="image_cover" sizes="(max-width: 479px) 79vw, (max-width: 767px) 76vw, (max-width: 991px) 78vw, 23vw" />
          </div>
          {withSummary && p.summary && <p>{p.summary}</p>}
          <AuthorHeads authors={p.authors} people={people} className={withSummary ? 'space-top-small' : undefined} centered />
        </div>
        <ReadMore post={post} platforms={['medium']} />
      </article>
    </div>
  );
}
