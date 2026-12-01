import { useLocation } from "react-router-dom";
import { TextLink } from "../design-system/index.js";
import { person } from "../content.js";
import { emailLink } from "../email.js";
import { Flamingo } from "../flamingo/index.js";

function FooterLinks() {
  return (
    <ul className="site-footer__links">
      <li><TextLink {...emailLink}>{person.email}</TextLink></li>
      <li><TextLink href={`tel:${person.phone.tel}`}>{person.phone.display}</TextLink></li>
      {person.socials.filter((s) => s.footer !== false).map((s) => (
        <li key={s.label}>
          <TextLink href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</TextLink>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  const pathname = useLocation().pathname.replace(/(.)\/$/, "$1"); // ignores a "/" at the end

  // Home: just the contact links and the flamingo, set in painted water along the bottom edge of the page.
  if (pathname === "/") {
    return (
      <footer className="water-footer">
        <FooterLinks />
        <Flamingo />
      </footer>
    );
  }

  // About Me: just its own painted water, which is only decoration.
  if (pathname === "/about/me") return <div className="about-water" aria-hidden="true" />;

  // Every other page: a trail of flamingo footprints as the divider (in site.css), the contact links
  // and the copyright line. Contact leaves out the links, as the page already lists them.
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        {pathname !== "/contact" && <FooterLinks />}
        <p className="site-footer__note">© {new Date().getFullYear()} {person.name}</p>
      </div>
    </footer>
  );
}
