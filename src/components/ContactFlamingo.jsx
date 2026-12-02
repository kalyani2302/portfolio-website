import flamingo from "../assets/contact-flamingo.webp";

// The flamingo on the Contact page: its neck comes down from the top of the page and its beak ends
// just above "connect" in the heading. SiteNav draws a matching copy inside the header, so the two
// line up as the page scrolls. The layout is in site.css (.contact-wash).
export default function ContactFlamingo({ alt = "" }) {
  return (
    <div className="contact-wash" aria-hidden={alt ? undefined : "true"}>
      <img className="contact-wash__bird" src={flamingo} width="384" height="650" alt={alt} />
    </div>
  );
}
