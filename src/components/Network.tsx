import type { Case, ClientCase, Organisation } from '../lib/content';
import { caseUrl } from '../lib/content';
import { escapeHtml } from '../lib/format';
import Button from './Button';
import Img from './Img';

/** Client card with its featured case (/netwerk). `description` is the rendered markdown body. */
export function ClientCaseCard({ client, caseItem, description }: { client: ClientCase; caseItem: Case; description: string }) {
  const c = client.data;
  const url = caseUrl(caseItem);
  return (
    <div role="listitem" className="partners-case-item">
      <div className="partners-case-item-logo-wrap">
        <Img src={c.logo} className="partners-case-item-logo" sizes="100vw" />
        <div className="partners-case-item-bg" />
      </div>
      <div className="partners-case-item_wrap">
        <div className="partners-case-item_top" dangerouslySetInnerHTML={{ __html: `<h3>${escapeHtml(c.name)}</h3>${description}` }} />
        <div className="partners-case-item_bottom">
          <div className="partners-case-item_image"><Img src={c.caseImage} className="partners-case-item_image-full" sizes="100vw" /></div>
          <div className="partners-case-item_intro">
            <p>Case</p>
            <a href={url} className="full-height">
              <h4 className="no-margin">{caseItem.data.title}</h4>
            </a>
            <Button href={url} className="button partners-case" label="Bekijk deze case" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Logo on the client / partner walls */
export function LogoItem({ org }: { org: Organisation }) {
  const o = org.data;
  return (
    <div role="listitem" className="partners-logos-item">
      <a href={o.url} className="partners-logos-item">
        <Img src={o.logo} className={o.kind === 'client' ? 'partners-logos-item-img _2' : 'partners-logos-item-img'} sizes="(max-width: 479px) 17vw, (max-width: 767px) 18vw, (max-width: 991px) 9vw, 8vw" />
      </a>
    </div>
  );
}
