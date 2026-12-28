import { Fragment } from 'react';
import Reveal from '../components/Reveal.jsx';
import Photo from '../components/Photo.jsx';
import { Burst, Checks } from '../components/Banner.jsx';
import { Ghost, Glitch } from '../components/Titles.jsx';
import { CvButton, MailButton, external } from '../components/Links.jsx';
import { LINKEDIN } from '../data/contact.js';
import { stack } from '../data/stack.js';
import { useText } from '../texts/index.js';

export default function Curriculum() {
  const t = useText();
  const { cv } = t;
  return (
    <>
      <div className="hero cv-intro">
        <Photo src="/assets/img/nuria-ruiz-grande.jpg" alt={t.portrait} width="800" height="800" caption="UI Developer" />
        <div className="hero-type grid">
          <h1>
            <Reveal as="span" effect="mask" className="word">Núria<Burst spin className="word-burst" /></Reveal>{' '}
            <Glitch as="span" className="word accent" text="Ruiz Font" loop />
          </h1>
          <Ghost size="word" reveal>Ruiz Font</Ghost>
          <Reveal as="p" effect="mask" className="cv-role shout">{cv.role}</Reveal>
          <Reveal as="p" className="cv-bio">{cv.bio}</Reveal>
          <Reveal as="p" className="cv-bio2">{cv.bio2}</Reveal>
          <Reveal className="ctas">
            <CvButton look="primary" />
            <MailButton look="ghost">{cv.write}</MailButton>
          </Reveal>
        </div>
      </div>

      <Checks className="to-light" />
      <Section title={cv.experience} tone="light">
        <div>
          {cv.jobs.map(({ tasks, ...job }) => (
            <Entry key={job.org} {...job}>
              <ul>{tasks.map((task) => <li key={task}>{task}</li>)}</ul>
            </Entry>
          ))}
        </div>
      </Section>

      <Section title={cv.education} tone="fog">
        <div>
          <Entry when="2025 – 2026" org={cv.master.name} position={cv.master.school}>
            <p>{cv.master.text}</p>
          </Entry>
          <Entry when="2022 – 2024" org={cv.daw.name} position={cv.daw.school}>
            <div>
              <p>{cv.daw.text}</p>
              <p><strong>{cv.daw.erasmus}</strong> {cv.daw.erasmusText}</p>
            </div>
          </Entry>
        </div>
      </Section>

      <Section title={cv.languages} tone="light">
        <div>
          <Reveal as="p" className="cv-langs">
            {cv.languageList.split(' · ').map((item, i) => (
              <Fragment key={item}>{i > 0 && ' · '}<span>{item}</span></Fragment>
            ))}
          </Reveal>
        </div>
      </Section>

      <Section title={cv.technologies}>
        <div className="stack">
          {stack.map((items, i) => (
            <Reveal key={cv.areas[i]} className="row">
              <p>{cv.areas[i]}</p>
              <div className="chips mono">{items.map((item) => <span key={item}>{item}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </Section>

      <section className="band">
        <div className="wrap">
          <Reveal as="h2" effect="mask">{t.letsTalk}</Reveal>
          <div className="ctas">
            <MailButton as={Reveal} />
            <CvButton as={Reveal} />
            <Reveal as="a" className="btn btn-ghost" href={LINKEDIN} {...external}>LinkedIn</Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function Section({ title, tone, children }) {
  return (
    <section className={tone ? `${tone} sec` : 'sec'}>
      <div className="wrap cv-sec">
        <Reveal as="h2" effect="mask" className="h2">{title}</Reveal>
        {children}
      </div>
    </section>
  );
}

// Un trabajo o unos estudios
function Entry({ when, org, position, place, children }) {
  return (
    <Reveal className="job">
      <div>
        <p className="when mono">{when}</p>
        <p className="org">{org}</p>
        <p className="pos">{position}</p>
        {place && <p className="loc">{place}</p>}
      </div>
      {children}
    </Reveal>
  );
}
