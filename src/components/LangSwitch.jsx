import { LANGS, langHref, useLang, useT } from '../i18n/index.jsx';

// Selector de idioma. `hash`: parte de la web que se está viendo, para seguir en ella al cambiar
export default function LangSwitch({ hash }) {
  const lang = useLang();
  const t = useT();
  return (
    <nav className="langs" aria-label={t('Idioma')}>
      {LANGS.map(({ code, name }) => (
        <a
          key={code}
          href={code === lang ? `#${hash}` : `${langHref(lang, code)}#${hash}`}
          hrefLang={code}
          lang={code}
          aria-label={`${code.toUpperCase()}, ${name}`}
          aria-current={code === lang ? 'true' : undefined}
        >
          {code.toUpperCase()}
        </a>
      ))}
    </nav>
  );
}
