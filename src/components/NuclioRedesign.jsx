import Reveal, { CountUp } from './Reveal.jsx';
import { BrowserShot, PhoneShot } from './Shots.jsx';
import { VisitLink } from './Links.jsx';
import { useFile, useT } from '../i18n/index.jsx';
import { comparisons, process } from '../data/redesign.js';

// Rediseño de páginas de nuclio.school: antes y después
export default function NuclioRedesign() {
  const t = useT();
  return (
    <section className="rd light" id="rediseno-nuclio" aria-labelledby="rd-title">
      <div className="wrap">
        <p className="mono rd-kick">nuclio.school</p>
        <Reveal as="h2" effect="mask" className="h2" id="rd-title">{t('Rediseño')}<br />{t('de páginas')}</Reveal>
        <Reveal as="p" className="rd-lead">{t('En Nuclio Digital School también rediseño páginas de la web, como la home y las landings orgánicas de los másters. El objetivo: mejorar la conversión y encajar con la nueva línea visual de la marca.')}</Reveal>
        <ol className="rd-steps">
          {process.map(({ mark, title, text }) => (
            <Reveal as="li" key={title}>
              {/^\d+$/.test(mark)
                ? <span className="rd-n"><CountUp>{mark}</CountUp></span>
                : <span className="rd-n" aria-hidden="true">{mark}</span>}
              <h3>{t(title)}</h3>
              <p>{t(text)}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal as="p" effect="wipe" className="rd-result">
          <strong><CountUp>+20%</CountUp></strong> <span>{t('El rediseño ha mejorado un 20% la conversión de leads.')}</span>
        </Reveal>
        <Reveal as="p" className="rd-hint">{t('Desplázate dentro de cada captura para comparar el antes y el después.')}</Reveal>
        {comparisons.map((item) => <Comparison key={item.title} {...item} />)}
      </div>
    </section>
  );
}

function Comparison({ title, desktop, mobile, changes, link }) {
  const t = useT();
  return (
    <>
      <Reveal as="h3" effect="mask" className="rd-sub">{t(title)}</Reveal>
      <div className="rd-pair">
        <DesktopShot subject={desktop.subject} {...desktop.before} />
        <DesktopShot after subject={desktop.subject} {...desktop.after} />
      </div>
      <div className="rd-detail">
        <div>
          <h4>{t('Qué cambia')}</h4>
          <ul className="rd-list">{changes.map((change) => <Reveal as="li" key={change}>{t(change)}</Reveal>)}</ul>
          <VisitLink href={link.href}>{t(link.label)}</VisitLink>
        </div>
        <div className="rd-phones">
          <MobileShot subject={mobile.subject} {...mobile.before} />
          <MobileShot after subject={mobile.subject} {...mobile.after} />
          <Reveal as="p" className="rd-cap">{t(mobile.caption)}</Reveal>
        </div>
      </div>
    </>
  );
}

function Shot({ after, caption, children }) {
  const t = useT();
  return (
    <figure className={after ? 'rd-shot rd-new' : 'rd-shot'}>
      <figcaption>
        <Reveal as="span" effect="stamp" className="rd-tag">{t(after ? 'Después' : 'Antes')}</Reveal>
        {caption && <span>{t(caption)}</span>}
      </figcaption>
      {children}
    </figure>
  );
}

const describe = (t, subject, after, device) => `${t(subject)} ${t(after ? 'después del rediseño' : 'antes del rediseño')}, ${t(device)}`;

function DesktopShot({ after, subject, caption, src, ...size }) {
  const t = useT();
  const file = useFile();
  return (
    <Shot after={after} caption={caption}>
      <BrowserShot domain="nuclio.school" src={file(`assets/img/${src}`)} alt={describe(t, subject, after, 'en escritorio')} {...size} />
    </Shot>
  );
}

function MobileShot({ after, subject, src, ...size }) {
  const t = useT();
  const file = useFile();
  return (
    <Shot after={after}>
      <PhoneShot src={file(`assets/img/${src}`)} alt={describe(t, subject, after, 'en móvil')} {...size} />
    </Shot>
  );
}
