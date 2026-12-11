export type Check = { text: string; class?: string };

/** Row of checkmarked claims */
export default function Checkboxes({ checks }: { checks: Check[] }) {
  return (
    <div className="container small">
      <div className="checkbox-wrapper">
        {checks.map((check) => (
          <div key={check.text} className="checkbox animate-in">
            <img src="/assets/images/60e40e9c242bc41f4dd84f9c_Checkmark.svg" loading="lazy" alt="" className="checkmark" />
            <h4 className={check.class || 'checkbox-text'}>{check.text}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}
