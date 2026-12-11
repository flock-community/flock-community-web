import navigation from '../data/navigation.json';

const LOGO = '<img src="/assets/images/60e1f22ee2f4771c5ab683c4_Logo.svg" loading="eager" alt="Flock" class="logo_img">';

const current = (url: string, path: string) => (url === path ? 'page' : undefined);

/** Top navigation; `path` is the clean URL of the current page ("/", "/contact", …) */
export default function Nav({ path }: { path: string }) {
  return (
    <nav className="navbar_wrapper">
      <div className="navbar" role="banner" data-nav="">
        {/* written as HTML: React would add a <link rel="preload"> for this eager image */}
        <a href="/" className="logo" aria-current={current('/', path)} dangerouslySetInnerHTML={{ __html: LOGO }} />
        <nav role="navigation" className="nav-menu" id="nav-menu">
          <div className="nav-items-section">
            {navigation.main.map((item) => (
              <a key={item.title} href={item.url} className={`nav-link ${item.class}`} aria-current={current(item.url, path)}>{item.title}</a>
            ))}
          </div>
          <div className="nav-transparant" data-nav-close="" />
        </nav>
        <div className="menu-button" role="button" tabIndex={0} aria-label="menu" aria-controls="nav-menu" aria-expanded="false" data-nav-toggle="">
          <div className="menu-button_content">
            <img src="/assets/images/60e2bc9ce3e9657c8827c2cd_menu-kruis.svg" loading="lazy" alt="" className="menu_kruis" />
            <div className="menu-button_balken-wrapper">
              {[1, 2, 3].map((i) => <img key={i} src="/assets/images/60e1f6729d6c023faa8ebe17_Rectangle%2098.svg" loading="lazy" alt="" className="menu_balk" />)}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
