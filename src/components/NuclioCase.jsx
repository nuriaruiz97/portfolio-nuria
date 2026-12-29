import Migration from './Migration.jsx';
import { BrowserShot, PhoneShot } from './Shots.jsx';
import { Glitch } from './Titles.jsx';
import { external } from './Links.jsx';
import { tech } from '../data/nuclio.js';
import { useText } from '../texts/index.js';

// Caso nuclio.school, el proyecto actual
export default function NuclioCase() {
  const t = useText();
  const { nuclio } = t;
  return (
    <section className="nx" id="proyecto-nuclio-school" aria-labelledby="nx-title">
      <div className="wrap">
        <div className="nx-head">
          <div>
            <Glitch as="h2" className="nx-title" text="nuclio.school" id="nx-title">nuclio<span className="accent">.school</span></Glitch>
            <p className="tag now label">{t.currentProject}</p>
            <p className="nx-lead">{nuclio.lead}</p>
          </div>
          <Migration className="nx-mig mig" aria-label={nuclio.migration} />
        </div>
        <dl className="nx-facts">
          {nuclio.facts.map(({ label, value }) => (
            <div key={label}><dt className="label">{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <div className="nx-media pj-media">
          <BrowserShot tall domain="nuclio.school" src="/assets/img/nuclio-home-despues.webp" alt={nuclio.fullAlt} />
          <PhoneShot src="/assets/img/nuclio-home-movil-despues.webp" alt={nuclio.mobileAlt} />
        </div>
        <h3 className="nx-sub">{nuclio.whatIDo}</h3>
        <div className="nx-grid">
          {nuclio.tasks.map(({ title, text }) => (
            <div key={title} className="nx-item"><h4>{title}</h4><p>{text}</p></div>
          ))}
          <div className="nx-item nx-featured"><h4>{nuclio.geo.title}</h4><p>{nuclio.geo.text}</p><p className="nx-measured label">{nuclio.geo.measured}</p></div>
        </div>
        <div className="nx-foot">
          <div className="nx-chips label">{tech.map((item) => <span key={item}>{t.terms[item] ?? item}</span>)}</div>
          <a className="btn btn-white" href="https://nuclio.school/" {...external}>{nuclio.visit}</a>
        </div>
      </div>
    </section>
  );
}
