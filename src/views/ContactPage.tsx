import SocialIcons from '../components/SocialIcons';

export default function ContactPage() {
  return (
    <section className="section padding-top-xl">
      <header className="container flex-centered">
        <h1 className="hero-title">Drop us a line</h1>
        <div className="intro-wrapper">
          <p className="paragraph-5">Heb je een te gekke opdracht voor ons? <br />Ben je benieuwd naar onze Flock. Days en andere events? <br />Bel of mail ons gerust.</p>
        </div>
      </header>
      <div className="container small margin">
        <div className="flexbox-content_parent justify-center animate-in">
          <a href="tel:+31614227453" className="button margin no-margin">
            <div className="button-content">
              <img src="/assets/images/60e43d20abc342cbe0709cc9_tel.svg" loading="lazy" alt="" className="icon-button phone" />
              <div className="text-button">+31(0)610039982</div>
            </div>
          </a>
          <a href="mailto:info@flock.community" className="button margin yellow no-margin">
            <div className="button-content">
              <img src="/assets/images/60e43d206048dd6c4e69c3f3_Vector.svg" loading="lazy" alt="" className="icon-button" />
              <div className="text-button">info@flock.community</div>
            </div>
          </a>
          <SocialIcons />
        </div>
        <div className="box-top animate-in">
          <div className="boxtag-long">Adres</div>
        </div>
        <div className="plateau animate-in">
          <address className="contact">
            <h2 className="no-margins">HQ Flock.</h2>
            <div className="space-top-small">
              <p>Lange Viestraat 2B<br />3511 BK Utrecht</p>
            </div>
            <a href="https://goo.gl/maps/bukP2UK6igHatdxV9" target="_blank" className="link">Open in Google Maps</a>
          </address>
        </div>
      </div>
    </section>
  );
}
