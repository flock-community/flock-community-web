import type { Case, ClientCase, Organisation, Speaker } from '../lib/content';
import { DaysHeader, PATTERN } from '../components/DaysSections';
import { ClientCaseCard, LogoItem } from '../components/Network';
import SpeakerCard from '../components/Speaker';

/** Speakers shown before "Load more" */
const FIRST_SPEAKERS = 4;

type Props = {
  /** speakers with their rendered bio */
  speakers: { speaker: Speaker; bio: string }[];
  /** clients with their featured case and rendered description */
  clientCases: { client: ClientCase; caseItem: Case; description: string }[];
  clients: Organisation[];
  partners: Organisation[];
};

export default function NetwerkPage({ speakers, clientCases, clients, partners }: Props) {
  const speakerCards = speakers.map(({ speaker, bio }) => <SpeakerCard key={speaker.id} speaker={speaker} bio={bio} />);
  return (
    <>
      <DaysHeader
        className="header com-days"
        title="Netwerk"
        intro="Ons netwerk bestaat uit klanten, partners en sprekers die bijeenkomen om kennis te delen, relaties te versterken en samen betere resultaten te behalen."
        article={<article className="content-com-days_header animate-in" />}
      />
      <section className="section-com-days_sum light">
        <div className="container">
          <h2 className="text-centered">Sprekers</h2>
          <div className="speakers-p-wrap">
            <p className="text-centered">Onze sprekers zijn echte experts op hun vakgebied. Regelmatig nodigen wij hen uit om tijdens een Flock. Community Day hun kennis te delen. <br /></p>
          </div>
          <div>
            <div role="list" className="speakers-wrap" id="speakers">
              {speakerCards.slice(0, FIRST_SPEAKERS)}
            </div>
            {speakerCards.length > FIRST_SPEAKERS && (
              <>
                {/* moved into the list by "Load more" (src/scripts/modules/load-more.js) */}
                <template data-load-more-items="speakers">{speakerCards.slice(FIRST_SPEAKERS)}</template>
                <div role="navigation" aria-label="List" className="pagination">
                  <a href="?8d5d7c79_page=2" aria-label="Next Page" className="button speakers-pagination" data-load-more="speakers">
                    <div className="text-button">Load more</div>
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
        {PATTERN}
      </section>
      <section className="section klanten-cases">
        <div className="container">
          <h2 className="animate-in">Klanten</h2>
          <p className="text-centered">Technisch gezien zijn ze onze klanten, maar in werkelijkheid -- een onmisbaar onderdeel van de Flock. Community.<br /></p>
        </div>
        <div className="container">
          <div className="_100-width">
            <div role="list" className="_100-width grid-4">
              {clientCases.map(({ client, caseItem, description }) => (
                <ClientCaseCard key={client.id} client={client} caseItem={caseItem} description={description} />
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section-partners-logos">
        <div className="container medium">
          <div className="partners-logos-wrap">
            <div className="partners-logos-rigt">
              <div role="list" className="partners-logos-cont">
                {clients.map((org) => <LogoItem key={org.id} org={org} />)}
              </div>
            </div>
            <div className="partners-logos-left">
              <h2>Klanten</h2>
              <p>Flock. werkt samen met klanten als strategisch partner in software engineering. We luisteren, adviseren en vertalen complexe uitdagingen naar duurzame oplossingen. Van architectuur tot implementatie: onze consultants denken mee over de juiste richting, en bouwen die ook.<br /></p>
            </div>
          </div>
        </div>
      </section>
      <section className="section-partners-logos light">
        <div className="container medium">
          <div className="partners-logos-wrap">
            <div className="partners-logos-left">
              <h2>Partners</h2>
              <p>Met onze partners vormen we een ecosysteem van kennis en expertise. Samen ontwikkelen we visie, delen we best practices en creëren we waardevolle oplossingen voor onze klanten. Onze samenwerking is gebouwd op vertrouwen, vakmanschap en een gedeelde ambitie om te blijven innoveren.<br /></p>
            </div>
            <div className="partners-logos-rigt">
              <div role="list" className="partners-logos-cont">
                {partners.map((org) => <LogoItem key={org.id} org={org} />)}
              </div>
            </div>
          </div>
        </div>
        {PATTERN}
      </section>
    </>
  );
}
