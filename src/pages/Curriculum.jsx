import { Fragment } from 'react';
import Photo from '../components/Photo.jsx';
import { Burst } from '../components/Banner.jsx';
import { BulgeBoard } from '../components/Warp.jsx';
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
        <div className="hero-type">
          <h1>
            <span className="word">Núria<Burst spin className="word-burst" /></span>{' '}
            <Glitch as="span" className="word accent" text="Ruiz Font" />
          </h1>
          <Ghost size="word">Ruiz Font</Ghost>
          <p className="cv-role shout">{cv.role}</p>
          <p className="cv-bio">{cv.bio}</p>
          <p className="cv-bio2">{cv.bio2}</p>
          <div className="ctas">
            <CvButton look="primary" />
            <MailButton look="ghost">{cv.write}</MailButton>
          </div>
        </div>
      </div>

      <BulgeBoard shape="strip" />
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
          <p className="cv-langs">
            {cv.languageList.split(' · ').map((item, i) => (
              <Fragment key={item}>{i > 0 && ' · '}<span>{item}</span></Fragment>
            ))}
          </p>
        </div>
      </Section>

      <BulgeBoard shape="strip" />
      <Section title={cv.technologies}>
        <div className="stack">
          {stack.map((items, i) => (
            <div key={cv.areas[i]} className="row">
              <p>{cv.areas[i]}</p>
              <div className="chips label">{items.map((item) => <span key={item}>{item}</span>)}</div>
            </div>
          ))}
        </div>
      </Section>

      <section className="band">
        <div className="wrap">
          <h2>{t.letsTalk}</h2>
          <div className="ctas">
            <MailButton />
            <CvButton />
            <a className="btn btn-ghost" href={LINKEDIN} {...external}>LinkedIn</a>
          </div>
        </div>
      </section>
      <BulgeBoard shape="strip" />
    </>
  );
}

function Section({ title, tone, children }) {
  return (
    <section className={tone ? `${tone} sec` : 'sec'}>
      <div className="wrap cv-sec">
        <h2 className="h2">{title}</h2>
        {children}
      </div>
    </section>
  );
}

// Un trabajo o unos estudios
function Entry({ when, org, position, place, children }) {
  return (
    <div className="job">
      <div>
        <p className="org">{org}</p>
        <p className="pos">{position}</p>
        {place && <p className="loc">{place}</p>}
        <p className="when label">{when}</p>
      </div>
      {children}
    </div>
  );
}
