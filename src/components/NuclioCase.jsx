import Reveal from './Reveal.jsx';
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
    <section className="nx" aria-labelledby="nx-title">
      <div className="wrap">
        <div className="nx-head">
          <div>
            <Glitch as="h2" className="nx-title" text="nuclio.school" id="nx-title">nuclio<span className="accent">.school</span></Glitch>
            <Reveal as="p" effect="stamp" className="nx-pill label">{t.currentProject}</Reveal>
            <Reveal as="p" className="nx-lead">{nuclio.lead}</Reveal>
          </div>
          <Migration className="nx-mig" aria-label={nuclio.migration} />
        </div>
        <dl className="nx-facts">
          {nuclio.facts.map(({ label, value }) => (
            <Reveal key={label}><dt className="label">{label}</dt><dd>{value}</dd></Reveal>
          ))}
        </dl>
        <div className="nx-media pj-media">
          <BrowserShot tall domain="nuclio.school" src="/assets/img/nuclio-home-despues.jpg" alt={nuclio.fullAlt} />
          <PhoneShot src="/assets/img/nuclio-home-movil-despues.jpg" alt={nuclio.mobileAlt} />
        </div>
        <Reveal as="h3" effect="mask" className="nx-sub">{nuclio.whatIDo}</Reveal>
        <div className="nx-grid">
          {nuclio.tasks.map(({ title, text }) => (
            <Reveal key={title} className="nx-item"><h4>{title}</h4><p>{text}</p></Reveal>
          ))}
          <Reveal className="nx-item nx-featured"><h4>{nuclio.geo.title}</h4><p>{nuclio.geo.text}</p><p className="nx-measured label">{nuclio.geo.measured}</p></Reveal>
        </div>
        <Reveal className="nx-foot">
          <div className="nx-chips label">{tech.map((item) => <span key={item}>{t.terms[item] ?? item}</span>)}</div>
          <a className="btn btn-white" href="https://nuclio.school/" {...external}>{nuclio.visit}</a>
        </Reveal>
      </div>
    </section>
  );
}
