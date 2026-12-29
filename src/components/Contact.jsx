import { BulgeBoard, WarpLine } from './Warp.jsx';
import { external } from './Links.jsx';
import { EMAIL, LINKEDIN } from '../data/contact.js';
import { useText } from '../texts/index.js';

// Cierre de cada página. `intro`: la frase de encima; `children`: botones debajo del correo
export default function Contact({ id, intro, children }) {
  const t = useText();
  const [user, domain] = EMAIL.split('@');
  return (
    <section className="talk" id={id}>
      <p className="loud hollow">{intro}</p>
      <h2><span className="sr">{t.letsTalk}</span><WarpLine text={t.letsTalk} /></h2>
      <a className="loud talk-mail" href={`mailto:${EMAIL}`}>{user}<wbr />@{domain}</a>
      {children && <div className="ctas">{children}</div>}
      <div className="foot label">
        <a href={LINKEDIN} {...external}>LinkedIn: /in/nuriaruizfont</a>
        <span>© 2026 Núria Ruiz</span>
      </div>
      <BulgeBoard shape="strip" />
    </section>
  );
}
