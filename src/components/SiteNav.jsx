import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { TextLink } from "../design-system/index.js";
import { modes, person } from "../content.js";
import { STORY_PATH, StoryArt } from "../flamingo/index.js";
import ContactFlamingo from "./ContactFlamingo.jsx";

// The site header. It uses the design system's NavBar markup and classes (kw-nav…), and adds
// menus, which NavBar doesn't support. "Work" and "About" aren't pages of their own: each opens
// a menu of its sub-pages, on hover (mouse) or on click/tap/Enter (any device).

const LINKS = [
  { label: "Home", href: "/" },
  {
    label: "Work",
    section: "/work",
    menu: Object.values(modes).map((m) => ({ label: m.label, href: `/work/${m.id}` })),
  },
  {
    label: "About",
    section: "/about",
    menu: [
      { label: "About Me", href: "/about/me" },
      { label: "CV", href: "/about/cv" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

function NavMenu({ label, items, active, pathname }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  const toggle = useRef(null);
  const hovering = useRef(false);
  const menuId = `${label.toLowerCase()}-menu`;

  // Close on page change, and on a click anywhere outside the menu.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (!wrap.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  return (
    <div
      ref={wrap}
      className={`nav-item nav-item--menu${open ? " is-open" : ""}`}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = true;
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = false;
        setOpen(false);
      }}
      onBlur={(e) => {
        if (!wrap.current.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current.focus();
        }
      }}
    >
      <button
        ref={toggle}
        type="button"
        className={`kw-link kw-nav__link nav-toggle${active ? " is-active" : ""}`}
        aria-expanded={open}
        aria-controls={menuId}
        // With a mouse the menu is already open from hovering, so a click keeps it open;
        // on touch and keyboard a click/tap/Enter toggles it.
        onClick={() => (hovering.current ? setOpen(true) : setOpen((o) => !o))}
      >
        {label}
      </button>
      <ul className="nav-menu" id={menuId}>
        {items.map((item) => (
          <li key={item.href}>
            <TextLink
              href={item.href}
              active={pathname === item.href || pathname.startsWith(item.href + "/")}
              className="nav-menu__link"
            >
              {item.label}
            </TextLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SiteNav() {
  const { pathname } = useLocation();
  const section = "/" + (pathname.split("/")[1] || "");

  // On Work pages the project head bar sits right below and draws its own rule.
  const onWorkHeads = /^\/work\/(textile|fashion)\/?$/.test(pathname);

  // The header stays on screen; once the page has scrolled, a thin rule separates it from the content.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // On Home, About Me, Contact and the flamingo's story page, once scrolled, the header shows its own piece
  // of the page's painting. Moving it with the scroll keeps the two lined up, while the header
  // still hides the text beneath it.
  const path = pathname.replace(/(.)\/$/, "$1"); // ignores a "/" at the end
  const isStory = path === STORY_PATH;
  const washClass = { "/": "page-wash", "/about/me": "page-wash page-wash--about", "/contact": "contact-wash-layer", [STORY_PATH]: "story-wash" }[path];
  const hasWash = Boolean(washClass);
  const wash = useRef(null);
  useLayoutEffect(() => {
    if (!hasWash) return;
    const onScroll = () => {
      wash.current.style.transform = `translateY(${-Math.max(window.scrollY, 0)}px)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hasWash]);

  return (
    <header className={`kw-nav site-nav${hasWash ? " site-nav--wash" : ""}${scrolled && !onWorkHeads ? " is-scrolled" : ""}`}>
      {hasWash && (
        <div className="nav-wash" aria-hidden="true">
          <div ref={wash} className={washClass}>
            {isStory && <StoryArt alt="" />}
            {path === "/contact" && <ContactFlamingo />}
          </div>
        </div>
      )}
      <span className="kw-nav__brand">{person.name}</span>
      <nav className="kw-nav__links" aria-label="Primary">
        {LINKS.map((l) =>
          l.menu ? (
            <NavMenu key={l.label} label={l.label} items={l.menu} active={l.section === section} pathname={pathname} />
          ) : (
            <TextLink key={l.label} href={l.href} active={l.href === section} className="kw-nav__link">{l.label}</TextLink>
          )
        )}
      </nav>
    </header>
  );
}
