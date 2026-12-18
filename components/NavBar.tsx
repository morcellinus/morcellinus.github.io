"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cv } from "@/lib/profile";
import { SiteSearch } from "./SiteSearch";

export function NavBar() {
  const path = usePathname().replace(/\/$/, "") || "/";
  const [expanded, setExpanded] = useState(false);
  const [shortcut, setShortcut] = useState("ctrl k");
  const progress = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLDialogElement>(null);

  function openSearch() {
    setExpanded(false);
    search.current?.showModal();
    search.current?.querySelector("input")?.focus();
  }

  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform)) setShortcut("⌘ k");
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (search.current?.open) search.current.close();
        else openSearch();
      }
      if (event.key === "Escape") setExpanded(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setExpanded(false);
    search.current?.close();
    function update() {
      const height = document.documentElement.scrollHeight - innerHeight;
      const ratio = height > 0 ? Math.min(1, Math.max(0, scrollY / height)) : 0;
      if (progress.current) progress.current.style.transform = "scaleX(" + ratio + ")";
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [path]);

  function cycleTheme() {
    const mode = document.documentElement.dataset.theme;
    const dark = matchMedia("(prefers-color-scheme: dark)").matches;
    const next = mode === "light" ? (dark ? "dark" : "system") :
      mode === "dark" ? (dark ? "system" : "light") : (dark ? "light" : "dark");
    setTheme(next);
  }

  return (
    <>
      <header className="site-header">
        <nav className="site-container" aria-label="Main navigation">
          {path !== "/" && <Link className="brand" href="/"><b>Jinmo</b> Lee</Link>}
          <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={expanded}
            aria-controls="menu" onClick={() => setExpanded(!expanded)}>
            <i className={expanded ? "fa-solid fa-xmark" : "fa-solid fa-bars"} aria-hidden="true" />
          </button>
          <div className="navigation" id="menu" data-expanded={expanded}>
            <Link href="/" onClick={() => setExpanded(false)}
              aria-current={path === "/" || path === "/about" ? "page" : undefined}>About</Link>
            <Link href="/publications/" onClick={() => setExpanded(false)}
              aria-current={path === "/publications" || path === "/research" ? "page" : undefined}>Publications</Link>
            <a href={cv}>CV</a>
            <button onClick={openSearch} title="Search" aria-label="Open search" aria-keyshortcuts="Meta+K Control+K">
              {shortcut} <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
            </button>
            <button onClick={cycleTheme} className="theme" aria-label="Change color theme" title="Change theme">
              <i className="fa-solid fa-circle-half-stroke" aria-hidden="true" />
              <i className="fa-solid fa-moon" aria-hidden="true" />
              <i className="fa-solid fa-sun" aria-hidden="true" />
            </button>
          </div>
        </nav>
        <div ref={progress} className="reading-progress" />
      </header>
      <SiteSearch dialog={search} onTheme={setTheme} />
    </>
  );
}

function setTheme(theme: string) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem("theme", theme); } catch { /* Storage may be disabled. */ }
}
