"use client";

import { Fragment, type RefObject, useRef, useState } from "react";
import { alphaXiv, cv, publications, socialLinks } from "@/lib/profile";

type Entry = {
  group: string;
  label: string;
  href?: string;
  theme?: string;
  keywords?: string;
};

const entries: Entry[] = [
  { group: "Navigation", label: "About", href: "/" },
  { group: "Navigation", label: "Publications", href: "/publications/", keywords: "research" },
  { group: "Navigation", label: "CV", href: cv, keywords: "curriculum vitae" },
  { group: "Navigation", label: "Background", href: "/about/", keywords: "experience education" },
  { group: "Navigation", label: "Achievements", href: "/achievements/", keywords: "awards talks teaching" },
  ...socialLinks.filter(link => link.href !== cv).map(link => ({ ...link, group: "Socials" })),
  { group: "Socials", label: "SNU email", href: "mailto:jinmo.lee@snu.ac.kr" },
  { group: "Socials", label: "alphaXiv", href: alphaXiv },
  { group: "Theme", label: "Change theme to light", theme: "light" },
  { group: "Theme", label: "Change theme to dark", theme: "dark" },
  { group: "Theme", label: "Use system default theme", theme: "system" },
  ...publications.map(p => ({
    group: "Publications",
    label: p.title,
    href: "/publications/#" + p.id,
    keywords: [p.keywords, p.authors.join(" "), p.venue, p.badge, p.year].join(" "),
  })),
];

export function SiteSearch({ dialog, onTheme }: {
  dialog: RefObject<HTMLDialogElement>;
  onTheme: (theme: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const terms = query.trim().toLowerCase().split(/\s+/);
  const matches = entries.filter(entry => {
    const text = [entry.label, entry.keywords, entry.href].join(" ").toLowerCase();
    return terms.every(term => text.includes(term));
  });

  function reset(text: string) {
    setQuery(text);
    setIndex(0);
    list.current?.scrollTo(0, 0);
  }

  function choose(entry: Entry) {
    dialog.current?.close();
    if (entry.theme) onTheme(entry.theme);
    if (entry.href) window.location.assign(entry.href);
  }

  return (
    <dialog ref={dialog} aria-label="Site search" onClose={() => reset("")}
      onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
      <div className="search-box">
        <input role="combobox" aria-label="Search" aria-controls="results" aria-expanded="true"
          aria-activedescendant={matches.length ? "item-" + index : undefined}
          value={query} placeholder="Type to start searching" autoComplete="off"
          onChange={e => reset(e.target.value)}
          onKeyDown={e => {
            if (!matches.length || e.nativeEvent.isComposing) return;
            if (e.key === "Enter") choose(matches[index]);
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              const next = (index + (e.key === "ArrowDown" ? 1 : -1) + matches.length) % matches.length;
              setIndex(next);
              document.getElementById("item-" + next)?.scrollIntoView({ block: "nearest" });
            }
          }} />
        <button className="close-search" onClick={() => dialog.current?.close()} aria-label="Close search">×</button>
        <div id="results" ref={list} role="listbox" aria-label="Search results">
          {matches.map((entry, i) => (
            <Fragment key={entry.group + entry.label}>
              {entry.group !== matches[i - 1]?.group && <div className="group-label">{entry.group}</div>}
              <button id={"item-" + i} role="option" aria-selected={i === index} tabIndex={-1}
                onMouseMove={() => setIndex(i)} onClick={() => choose(entry)}>{entry.label}</button>
            </Fragment>
          ))}
          {!matches.length && <p role="status">No results found.</p>}
        </div>
        <div className="hints">↵ to select　 ↑ ↓ to navigate　 esc to close</div>
      </div>
    </dialog>
  );
}
