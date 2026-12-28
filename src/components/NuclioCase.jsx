import Reveal from './Reveal.jsx';
import Migration from './Migration.jsx';
import { BrowserShot, PhoneShot } from './Shots.jsx';
import { Glitch } from './Titles.jsx';
import { external } from './Links.jsx';
import { useFile, useT } from '../i18n/index.jsx';
import { facts, tasks, tech } from '../data/nuclio.js';

// Caso nuclio.school, el proyecto actual
export default function NuclioCase() {
  const t = useT();
  const file = useFile();
  return (
    <section className="nx" aria-labelledby="nx-title">
      <div className="wrap">
        <div className="nx-head">
          <div>
            <Reveal as="p" effect="stamp" className="nx-pill mono">{t('Proyecto actual')}</Reveal>
            <Glitch as="h2" className="nx-title" text="nuclio.school" id="nx-title">nuclio<span className="accent">.school</span></Glitch>
            <Reveal as="p" className="nx-lead">{t('Desarrollo y mantenimiento de la web de Nuclio Digital School. Tras años sobre WordPress, la hemos migrado a Astro: código 100% a medida, build con Vite, control de versiones con Git y despliegue en Vercel.')}</Reveal>
          </div>
          <Migration className="nx-mig" aria-label={t('De WordPress a Astro')} />
        </div>
        <dl className="nx-facts">
          {facts.map(({ label, value }) => (
            <Reveal key={label}><dt className="mono">{t(label)}</dt><dd>{t(value)}</dd></Reveal>
          ))}
        </dl>
        <div className="nx-media pj-media">
          <BrowserShot tall domain="nuclio.school" src={file('assets/img/nuclio-home-despues.jpg')} alt={t('Web de Nuclio Digital School completa')} />
          <PhoneShot src={file('assets/img/nuclio-home-movil-despues.jpg')} alt={t('Web de Nuclio Digital School en móvil')} />
        </div>
        <Reveal as="h3" effect="mask" className="nx-sub">{t('Qué hago')}</Reveal>
        <div className="nx-grid">
          {tasks.map(({ title, text, featured }) => (
            <Reveal key={title} className={featured ? 'nx-item nx-featured' : 'nx-item'}><h4>{t(title)}</h4><p>{t(text)}</p></Reveal>
          ))}
        </div>
        <Reveal className="nx-foot">
          <div className="nx-chips mono">{tech.map((item) => <span key={item}>{t(item, { same: true })}</span>)}</div>
          <a className="btn btn-white" href="https://nuclio.school/" {...external}>{t('Visitar nuclio.school')}</a>
        </Reveal>
      </div>
    </section>
  );
}
