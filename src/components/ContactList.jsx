import { TextLink } from "../design-system/index.js";
import { person } from "../content.js";
import { emailLink } from "../email.js";

// Email, phone and social links — shared by the Home and Contact pages.
// A social without an href (not set up yet) shows as plain text instead of a link.
export default function ContactList({ className = "" }) {
  return (
    <dl className={`contact-list ${className}`}>
      <div>
        <dt>Email</dt>
        <dd><TextLink {...emailLink}>{person.email}</TextLink></dd>
      </div>
      <div>
        <dt>Phone</dt>
        <dd><TextLink href={`tel:${person.phone.tel}`}>{person.phone.display}</TextLink></dd>
      </div>
      {person.socials.map((s) => (
        <div key={s.label}>
          <dt>{s.label}</dt>
          <dd>
            {s.href ? (
              <TextLink href={s.href} target="_blank" rel="noopener noreferrer">{s.handle}</TextLink>
            ) : (
              <span className="contact-list__pending">{s.handle}</span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
