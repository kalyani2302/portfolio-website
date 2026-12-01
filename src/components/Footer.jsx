import { useLocation } from "react-router-dom";
import { TextLink } from "../design-system/index.js";
import { person } from "../content.js";
import { emailLink } from "../email.js";

export default function Footer() {
  const isHome = useLocation().pathname === "/";

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p className="site-footer__brand">{person.name}</p>
        <ul className="site-footer__links">
          <li><TextLink {...emailLink}>{person.email}</TextLink></li>
          <li><TextLink href={`tel:${person.phone.tel}`}>{person.phone.display}</TextLink></li>
          {person.socials.filter((s) => s.href).map((s) => (
            <li key={s.label}>
              <TextLink href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</TextLink>
            </li>
          ))}
        </ul>
        <p className="site-footer__note">© {new Date().getFullYear()} {person.name}</p>
      </div>
      {/* Home only: painted water and lotuses along the bottom edge of the page */}
      {isHome && <div className="footer-water" aria-hidden="true" />}
    </footer>
  );
}
