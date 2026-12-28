import Reveal, { CountUp } from './Reveal.jsx';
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
        <p className="mono rd-kick">nuclio.school</p>
        <Reveal as="h2" effect="mask" className="h2" id="rd-title">{redesign.title[0]}<br />{redesign.title[1]}</Reveal>
        <Reveal as="p" className="rd-lead">{redesign.lead}</Reveal>
        <ol className="rd-steps">
          {redesign.steps.map(({ title, text }, i) => (
            <Reveal as="li" key={title}>
              {/^\d+$/.test(marks[i])
                ? <span className="rd-n"><CountUp>{marks[i]}</CountUp></span>
                : <span className="rd-n" aria-hidden="true">{marks[i]}</span>}
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal as="p" effect="wipe" className="rd-result">
          <strong><CountUp>+20%</CountUp></strong> <span>{redesign.result}</span>
        </Reveal>
        <Reveal as="p" className="rd-hint">{redesign.hint}</Reveal>
        {redesign.comparisons.map((item, i) => <Comparison key={item.title} {...item} captures={captures[i]} />)}
      </div>
    </section>
  );
}

function Comparison({ title, desktop, mobile, changes, link, captures: { href, ...shots } }) {
  const { redesign } = useText();
  return (
    <>
      <Reveal as="h3" effect="mask" className="rd-sub">{title}</Reveal>
      <div className="rd-pair">
        <DesktopShot subject={desktop.subject} caption={desktop.before} {...shots.desktop.before} />
        <DesktopShot after subject={desktop.subject} caption={desktop.after} {...shots.desktop.after} />
      </div>
      <div className="rd-detail">
        <div>
          <h4>{redesign.whatChanges}</h4>
          <ul className="rd-list">{changes.map((change) => <Reveal as="li" key={change}>{change}</Reveal>)}</ul>
          <VisitLink href={href}>{link}</VisitLink>
        </div>
        <div className="rd-phones">
          <MobileShot subject={mobile.subject} {...shots.mobile.before} />
          <MobileShot after subject={mobile.subject} {...shots.mobile.after} />
          <Reveal as="p" className="rd-cap">{mobile.caption}</Reveal>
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
        <Reveal as="span" effect="stamp" className="rd-tag">{after ? redesign.after : redesign.before}</Reveal>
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
