/* @ds-bundle: {"format":4,"namespace":"Karwaan","components":[{"name":"Button"},{"name":"TextLink"},{"name":"Highlight"},{"name":"ModeSwitch"},{"name":"NavBar"},{"name":"Section"},{"name":"SectionHeader"},{"name":"ProjectCard"},{"name":"CoverCard"}]} */
(function () {
  "use strict";
  function h() { return window.React.createElement.apply(null, arguments); }
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(" "); }
  function omit(o, keys) {
    var r = {};
    for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k) && keys.indexOf(k) < 0) r[k] = o[k];
    return r;
  }
  var MODES = ["textile", "fashion"];
  var MODE_LABELS = { textile: "Textile Design", fashion: "Fashion Communication" };

  function setMode(mode, el) {
    (el || document.documentElement).setAttribute("data-theme", mode);
  }

  function Button(p) {
    var variant = p.variant || "primary";
    var rest = omit(p, ["variant", "className", "children", "href"]);
    var cls = cx("kw-btn", "kw-btn--" + variant, p.className);
    if (p.href) return h("a", Object.assign({}, rest, { href: p.href, className: cls }), p.children);
    return h("button", Object.assign({ type: "button" }, rest, { className: cls }), p.children);
  }

  function TextLink(p) {
    var rest = omit(p, ["active", "className", "children"]);
    return h("a", Object.assign({}, rest, {
      className: cx("kw-link", p.active && "is-active", p.className),
      "aria-current": p.active ? "page" : undefined
    }), p.children);
  }

  function Highlight(p) {
    var rest = omit(p, ["tone", "className", "children"]);
    return h("em", Object.assign({}, rest, {
      className: cx("kw-hl", p.tone === "charcoal" && "kw-hl--charcoal", p.className)
    }), p.children);
  }

  function ModeSwitch(p) {
    var React = window.React;
    var controlled = p.mode != null;
    var st = React.useState(p.defaultMode || "textile");
    var mode = controlled ? p.mode : st[0];
    function pick(m) {
      if (!controlled) st[1](m);
      if (p.onChange) p.onChange(m);
    }
    return h("div", { role: "radiogroup", "aria-label": p.label || "Portfolio mode", className: cx("kw-mode", p.className) },
      MODES.map(function (m, i) {
        return h(React.Fragment, { key: m },
          i ? h("span", { className: "kw-mode__sep", "aria-hidden": "true" }, "/") : null,
          h("button", {
            type: "button", role: "radio", "aria-checked": mode === m,
            className: cx("kw-mode__opt", mode === m && "is-active"),
            onClick: function () { pick(m); }
          }, (p.labels && p.labels[m]) || MODE_LABELS[m]));
      }));
  }

  function NavBar(p) {
    var links = p.links || [];
    return h("header", { className: cx("kw-nav", p.className) },
      h("a", { className: "kw-nav__brand", href: p.homeHref || "/" }, p.logo || "Karwaan"),
      h("nav", { className: "kw-nav__links", "aria-label": "Primary" },
        links.map(function (l) {
          return h(TextLink, { key: l.label, href: l.href, active: l.active, className: "kw-nav__link" }, l.label);
        })),
      p.showModeSwitch === false ? null : h(ModeSwitch, { mode: p.mode, defaultMode: p.defaultMode, onChange: p.onModeChange }));
  }

  function Section(p) {
    var tone = p.tone || "base";
    var rest = omit(p, ["tone", "as", "className", "children"]);
    return h(p.as || "section", Object.assign({}, rest, { className: cx("kw-section", "kw-section--" + tone, p.className) }),
      h("div", { className: "kw-section__inner" }, p.children));
  }

  function SectionHeader(p) {
    return h("div", { className: cx("kw-sh", p.align === "center" && "kw-sh--center", p.className) },
      p.eyebrow ? h("p", { className: "kw-eyebrow" }, p.eyebrow) : null,
      h("h" + (p.level || 2), { className: "kw-sh__title" }, p.title),
      p.intro ? h("p", { className: "kw-sh__intro" }, p.intro) : null);
  }

  function ProjectCard(p) {
    var meta = [p.discipline, p.year].filter(Boolean).join(" · ");
    var tone = p.tone || "sage";
    return h(p.href ? "a" : "article", { className: cx("kw-card", "kw-card--" + tone, !p.image && "kw-card--text", p.className), href: p.href },
      p.image ? h("div", { className: "kw-card__media" },
        h("img", { src: p.image, alt: p.imageAlt || "", loading: "lazy" })) : null,
      h("div", { className: "kw-card__meta" },
        meta ? h("p", { className: "kw-eyebrow" }, meta) : null,
        h("h3", { className: "kw-card__title" }, p.title),
        p.description ? h("p", { className: "kw-card__desc" }, p.description) : null));
  }

  // A wide project card: the whole cover image, with a see-through panel in the bottom-left corner
  // holding the title, subtitle, year and a short description. On hover or keyboard focus, the
  // image zooms in slightly, the title turns terracotta and an arrow appears after it. On phones,
  // the image sits above the panel instead.
  // Props: href, image, imageAlt, imagePosition (CSS object-position), title, subtitle, year,
  // description, tone ("pink" | "sage" | "terracotta", the border colour), level (heading level, default 2).
  function CoverCard(p) {
    var tone = p.tone || "pink";
    return h(p.href ? "a" : "article", { className: cx("kw-cover-card", "kw-cover-card--" + tone, p.className), href: p.href },
      h("img", {
        className: "kw-cover-card__image", src: p.image, alt: p.imageAlt || "", loading: "lazy",
        style: p.imagePosition ? { objectPosition: p.imagePosition } : undefined
      }),
      h("div", { className: "kw-cover-card__panel" },
        h("h" + (p.level || 2), { className: "kw-cover-card__title" },
          h("span", { className: "kw-cover-card__name" },
            p.title, " ", h("span", { className: "kw-cover-card__arrow", "aria-hidden": "true" }, "→")),
          p.subtitle ? h("em", { className: "kw-cover-card__sub" }, p.subtitle) : null),
        p.year ? h("p", { className: "kw-eyebrow" }, p.year) : null,
        p.description ? h("p", { className: "kw-cover-card__desc" }, p.description) : null));
  }

  window.Karwaan = Object.assign(window.Karwaan || {}, {
    Button: Button, TextLink: TextLink, Highlight: Highlight, ModeSwitch: ModeSwitch,
    NavBar: NavBar, Section: Section, SectionHeader: SectionHeader, ProjectCard: ProjectCard,
    CoverCard: CoverCard, setMode: setMode
  });
})();
