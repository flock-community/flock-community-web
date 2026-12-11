import HeroVideo from '../components/HeroVideo';

const CONTENT = `<img src="/assets/images/page-not-found.211a85e40c.svg" alt="" class="_404"><h2>Page Not Found</h2><div class="span_color">The page you are looking for doesn't exist or has been moved</div>`;

export default function NotFoundPage() {
  return (
    <div className="utility-page-wrap">
      {/* written as HTML: React would add a <link rel="preload"> for the (non-lazy) image */}
      <div className="utility-page-content" dangerouslySetInnerHTML={{ __html: CONTENT }} />
      <HeroVideo />
    </div>
  );
}
