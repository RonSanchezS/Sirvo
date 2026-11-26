import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { WhatsAppCta } from "./Cta";

const LINKS = [
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#equipos", label: "Equipos" },
  { href: "#preguntas", label: "Preguntas" },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__row">
        <a href="#inicio" className="site-header__home" aria-label="Sirvo, ir al inicio">
          <Logo width={112} eager />
        </a>
        <nav aria-label="Principal" className="site-nav">
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <WhatsAppCta location="header" className="site-header__cta">
          Agenda una demo
        </WhatsAppCta>
        <details className="mnav" data-mnav>
          <summary className="mnav__toggle">
            <Icon name="menu" size={24} className="mnav__open" />
            <Icon name="close" size={24} className="mnav__close" />
            <span>Menú</span>
          </summary>
          <nav aria-label="Principal, móvil" className="mnav__panel">
            <ul>
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
            <WhatsAppCta location="header">Agenda una demo</WhatsAppCta>
          </nav>
        </details>
      </div>
    </header>
  );
}
