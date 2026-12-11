export type PageTagProps = {
  label?: string;
  class?: string;
  wrapperClass?: string;
  /** wrap the tag in an extra <div> */
  nested?: boolean;
  /** render before the nav instead of after it */
  beforeNav?: boolean;
  /** coloured links instead of a single label (homepage) */
  links?: { label: string; url: string; color: string }[];
};

/** Small label strip at the top of a page */
export default function PageTag({ tag }: { tag: PageTagProps }) {
  const label = <div className={`tag ${tag.class ?? ''}`}>{tag.label}</div>;
  return (
    <div className={tag.wrapperClass ? `page-tag ${tag.wrapperClass}` : 'page-tag'}>
      {tag.links ? (
        <div role="list" className="flex-wrapper">
          {tag.links.map((link) => (
            <div key={link.url} role="listitem">
              <div className="tag margin-right-m"><a href={link.url} style={{ color: link.color }} className="tag-link">{link.label}</a></div>
            </div>
          ))}
        </div>
      ) : tag.nested ? <div>{label}</div> : label}
    </div>
  );
}
