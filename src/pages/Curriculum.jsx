import Photo from '../components/Photo.jsx';
import { Burst } from '../components/Banner.jsx';
import { BulgeBoard, WarpTitle } from '../components/Warp.jsx';
import Contact from '../components/Contact.jsx';
import { CvButton, MailButton } from '../components/Links.jsx';
import { stack } from '../data/stack.js';
import { useText } from '../texts/index.js';

export default function Curriculum() {
  const t = useText();
  const { cv } = t;
  return (
    <>
      <div className="top top-cv">
        <div className="top-text">
          <h1>
            <span className="sr">Núria Ruiz Font</span>
            <WarpTitle lines={[
              { text: 'Núria', size: 1.1 },
              { text: 'Ruiz Font', size: 1, className: 'accent', glitch: true },
            ]} />
          </h1>
          <div>
            <p className="cv-role">{cv.role}</p>
            <p className="cv-bio">{cv.bio}</p>
            <p className="cv-bio2">{cv.bio2}</p>
            <div className="ctas">
              <CvButton look="primary" />
              <MailButton look="ghost">{cv.write}</MailButton>
            </div>
          </div>
        </div>
        <div className="top-photo">
          <Photo src="/assets/img/nuria-ruiz-grande.jpg" alt={t.portrait} width="800" height="800" caption="UI Developer" />
          <Burst spin className="top-burst" />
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

      <Section title={cv.education}>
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

      <Section title={cv.languages} tone="cv-violet">
        <div>
          <p className="cv-langs loud">
            {cv.languageList.split(' · ').map((item) => <span key={item}>{item}</span>)}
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

      <Contact intro={t.home.projectInMind}><CvButton /></Contact>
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
