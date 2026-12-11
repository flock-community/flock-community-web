import navigation from '../data/navigation.json';
import SocialIcons from './SocialIcons';

const MARQUEE_REPEAT = 29;

/** Site footer; `path` is the clean URL of the current page */
export default function Footer({ path }: { path: string }) {
  return (
    <div className="footer">
      <img src="/assets/images/60e2a6b1efdd50847360dace_line2.svg" loading="lazy" alt="" className="line-footer" />
      <div className="rotated">
        <div className="footer-nav">
          <div className="container">
            <div className="footer-nav_wrapper">
              <div className="footer-nav_content animate-in">
                {navigation.footer.map((item) => (
                  <a key={item.url} href={item.url} className="footer-nav-link" aria-current={item.url === path ? 'page' : undefined}>{item.title}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
        {['marque', 'marque-mobile'].map((variant) => (
          <div key={variant} className={variant} data-marquee="">
            {Array.from({ length: MARQUEE_REPEAT }, (_, i) => <div key={i} className="footer_text-yellow">Join Flock. </div>)}
          </div>
        ))}
      </div>
      <div className="container footer">
        <div className="footer-bottom-row">
          <div className="footer-column _1 animate-in">
            <div className="footer-content_1">
              <div className="head-wrapper_onpage">
                <img
                  src="/assets/images/60e6b1f72ced6d57182ae332_60e5bd8fd2822a5c6f9735a2_flock-brandshoot-20210702_206.jpeg"
                  loading="lazy"
                  sizes="(max-width: 1500px) 100vw, 1500px"
                  srcSet="/assets/images/60e6b1f72ced6d57182ae332_60e5bd8fd2822a5c6f9735a2_flock-brandshoot-20210702_206-p-500.jpeg 500w, /assets/images/60e6b1f72ced6d57182ae332_60e5bd8fd2822a5c6f9735a2_flock-brandshoot-20210702_206.jpeg 1500w"
                  alt=""
                  className="head-img"
                />
              </div>
              <div className="flex-vertical_align-left">
                <div className="footer-title">Meer weten?<br />Ik sta voor je klaar!</div>
                <div className="footerflex">
                  <p className="cap-head in-footer">Maureen van der Sluis</p>
                  <img src="/assets/images/60e2a82e7616f6b5b273b9f9_small-line.svg" loading="lazy" alt="" className="small-line" />
                  <p className="margin-bottom-xs">Founder Flock.</p>
                </div>
                <a href="mailto:maureen.vander.sluis@flock.community" className="footer-link_schuin link_no-underline">maureen.vander.sluis@flock.community</a>
                <a href="tel:+31610039982" className="footer-link_schuin link_no-underline">06 100 399 82</a>
              </div>
            </div>
          </div>
          <div className="footer-column _2 animate-in">
            <div className="footer-title">HQ Flock.</div>
            <p>Lange Viestraat 2B<br />3511 BK Utrecht</p>
            <a href="https://goo.gl/maps/bukP2UK6igHatdxV9" target="_blank" className="footer-link_schuin link_no-underline">Open in Google Maps</a>
          </div>
          <div className="footer-column animate-in">
            <div className="footer-title">Volg ons</div>
            <div>
              <SocialIcons />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
