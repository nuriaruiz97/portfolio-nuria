import { BrowserShot, PhoneShot } from './Shots.jsx';
import { VisitLink } from './Links.jsx';
import { captures, marks } from '../data/redesign.js';
import { useText } from '../texts/index.js';

// Rediseño de páginas de nuclio.school: antes y después
export default function NuclioRedesign() {
  const { redesign } = useText();
  return (
    <section className="rd light" id="rediseno-nuclio" aria-labelledby="rd-title">
      <div className="wrap">
        <h2 className="h2" id="rd-title">{redesign.title[0]}<br /><span className="hollow">{redesign.title[1]}</span></h2>
        <p className="rd-lead">{redesign.lead}</p>
        <ol className="rd-steps">
          {redesign.steps.map(({ title, text }, i) => (
            <li key={title}>
              <span className="rd-n" aria-hidden={/^\d+$/.test(marks[i]) ? undefined : true}>{marks[i]}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <p className="rd-result">
          <strong>+20%</strong> <span>{redesign.result}</span>
        </p>
        <p className="rd-hint">{redesign.hint}</p>
        {redesign.comparisons.map((item, i) => <Comparison key={item.title} {...item} captures={captures[i]} />)}
      </div>
    </section>
  );
}

function Comparison({ title, desktop, mobile, changes, link, captures: { href, ...shots } }) {
  const { redesign } = useText();
  return (
    <>
      <h3 className="rd-sub">{title}</h3>
      <div className="rd-pair">
        <DesktopShot subject={desktop.subject} caption={desktop.before} {...shots.desktop.before} />
        <DesktopShot after subject={desktop.subject} caption={desktop.after} {...shots.desktop.after} />
      </div>
      <div className="rd-detail">
        <div>
          <h4>{redesign.whatChanges}</h4>
          <ul className="rd-list">{changes.map((change) => <li key={change}>{change}</li>)}</ul>
          <VisitLink href={href}>{link}</VisitLink>
        </div>
        <div className="rd-phones">
          <MobileShot subject={mobile.subject} {...shots.mobile.before} />
          <MobileShot after subject={mobile.subject} {...shots.mobile.after} />
          <p className="rd-cap">{mobile.caption}</p>
        </div>
      </div>
    </>
  );
}

function Shot({ after, caption, children }) {
  const { redesign } = useText();
  return (
    <figure className={after ? 'rd-shot rd-new' : 'rd-shot'}>
      <figcaption>
        <span className="rd-tag">{after ? redesign.after : redesign.before}</span>
        {caption && <span>{caption}</span>}
      </figcaption>
      {children}
    </figure>
  );
}

const describe = (t, subject, after, device) => `${subject} ${after ? t.redesign.afterAlt : t.redesign.beforeAlt}, ${device}`;

function DesktopShot({ after, subject, caption, src, ...size }) {
  const t = useText();
  return (
    <Shot after={after} caption={caption}>
      <BrowserShot domain="nuclio.school" src={`/assets/img/${src}`} alt={describe(t, subject, after, t.onDesktop)} {...size} />
    </Shot>
  );
}

function MobileShot({ after, subject, src, ...size }) {
  const t = useText();
  return (
    <Shot after={after}>
      <PhoneShot src={`/assets/img/${src}`} alt={describe(t, subject, after, t.onMobile)} {...size} />
    </Shot>
  );
}
