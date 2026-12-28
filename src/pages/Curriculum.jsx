import Reveal from '../components/Reveal.jsx';
import Photo from '../components/Photo.jsx';
import { Burst, Checks } from '../components/Banner.jsx';
import { Ghost, Glitch } from '../components/Titles.jsx';
import { CvButton, MailButton, external } from '../components/Links.jsx';
import { LINKEDIN } from '../data/contact.js';
import { jobs, stack } from '../data/cv.js';
import { useFile, useT } from '../i18n/index.jsx';

export default function Curriculum() {
  const t = useT();
  const file = useFile();
  return (
    <>
      <div className="hero cv-intro">
        <Photo src={file('assets/img/nuria-ruiz-grande.jpg')} alt={t('Retrato de Núria Ruiz')} width="800" height="800" caption="UI Developer" />
        <div className="hero-type grid">
          <h1>
            <Reveal as="span" effect="mask" className="word">Núria<Burst spin className="word-burst" /></Reveal>{' '}
            <Glitch as="span" className="word accent" text="Ruiz Font" loop />
          </h1>
          <Ghost size="word" reveal>Ruiz Font</Ghost>
          <Reveal as="p" effect="mask" className="cv-role shout">{t('Desarrolladora web, UI/UX')}</Reveal>
          <Reveal as="p" className="cv-bio">{t('Desarrolladora web y diseñadora UX/UI con experiencia en la creación de aplicaciones y sitios web modernos, accesibles y orientados a conversión. Especializada en frontend, maquetación responsive y diseño centrado en el usuario.')}</Reveal>
          <Reveal as="p" className="cv-bio2">{t('He trabajado en entornos ágiles con clientes reales, en proyectos end-to-end: desde la conceptualización en Figma hasta la implementación final. Perfil híbrido técnico–creativo con fuerte orientación a producto, experiencia de usuario y optimización SEO.')}</Reveal>
          <Reveal className="ctas">
            <CvButton look="primary" />
            <MailButton look="ghost">{t('Escribirme')}</MailButton>
          </Reveal>
        </div>
      </div>

      <Checks className="to-light" />
      <Section title={t('Experiencia')} tone="light">
        <div>
          {jobs.map(({ tasks, ...job }) => (
            <Entry key={job.org} {...job}>
              <ul>{tasks.map((task) => <li key={task}>{t(task)}</li>)}</ul>
            </Entry>
          ))}
        </div>
      </Section>

      <Section title={t('Formación')} tone="fog">
        <div>
          <Entry when="2025 – 2026" org="Máster en UX UI: Diseño web y app" position="Nuclio Digital School, nota 8">
            <p>{t('UX Research, Design Thinking y Product Strategy. Prototipado avanzado con Figma, user testing y validación de producto, e IAs generativas para la creación de contenido.')}</p>
          </Entry>
          <Entry when="2022 – 2024" org="Desarrollo de Aplicaciones Web (DAW)" position="Escola Pia Santa Anna, nota 8">
            <div>
              <p>{t('Frontend y backend, bases de datos, diseño de interfaces y despliegue en servidores.')}</p>
              <p><strong>{t('Erasmus+ en Leeuwarden, Países Bajos')}</strong> {t('(11/2023 – 05/2024): desarrollo web con WordPress, prototipado en Figma y coordinación cliente-equipo.')}</p>
            </div>
          </Entry>
        </div>
      </Section>

      <Section title={t('Tecnologías')}>
        <div className="stack">
          {stack.map(({ area, items }) => (
            <Reveal key={area} className="row">
              <p>{t(area)}</p>
              <div className="chips mono">{items.map((item) => <span key={item}>{t(item, { same: true })}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </Section>

      <section className="band">
        <div className="wrap">
          <Reveal as="h2" effect="mask">{t('Hablemos.')}</Reveal>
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
  const t = useT();
  return (
    <Reveal className="job">
      <div>
        <p className="when mono">{t(when, { same: true })}</p>
        <p className="org">{t(org, { same: true })}</p>
        <p className="pos">{t(position)}</p>
        {place && <p className="loc">{t(place)}</p>}
      </div>
      {children}
    </Reveal>
  );
}
