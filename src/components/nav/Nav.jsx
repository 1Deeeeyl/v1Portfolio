// import React from 'react'
import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "about", label: "ABOUT ME" },
  { id: "experience", label: "EXPERIENCES" },
  { id: "projects", label: "PROJECTS" },
];

// Real links (`href="#about"`), so they work with the keyboard, open in a new
// tab and scroll smoothly via CSS. Sections carry `scroll-margin-top`, so the
// jump lands 100px below the top, as before.
//
// The active section is tracked with an IntersectionObserver (no scroll
// listener): a section is active while it crosses a band starting 100px from
// the top of the viewport.
const ACTIVE_BAND = "-100px 0px -60% 0px";

// The indicator line is always 75px wide and is scaled down to 15px (0.2)
// when inactive, so it grows with a transform instead of a width change.
// The label is shifted left by the same 60px and slides back as the line
// grows, so at rest it looks exactly like the old 15px line + label.
const LINK_TRANSITION =
  "[transition:color_200ms_ease,transform_160ms_cubic-bezier(0.23,1,0.32,1)]";
const MOVE_TRANSITION =
  "motion-safe:transition-[transform,background-color] motion-reduce:transition-colors duration-200 ease-out-strong";

function useActiveSection(ids) {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const visible = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        // First section (in page order) inside the band wins.
        const first = ids.find((id) => visible.has(id));
        if (first) setActiveId(first);
      },
      { rootMargin: ACTIVE_BAND },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}

const SECTION_IDS = SECTIONS.map((s) => s.id);

function Nav() {
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <nav className="hidden mt-10 lg:block" aria-label="Sections">
      <ul className="flex flex-col gap-3 w-fit">
        {SECTIONS.map(({ id, label }) => {
          const isActive = activeSection === id;
          return (
            <li key={id} className="group">
              <a
                href={`#${id}`}
                aria-current={isActive ? "true" : undefined}
                className={`flex items-center origin-left ${LINK_TRANSITION} motion-safe:active:scale-[0.97] ${
                  isActive ? "text-slate-50" : "text-slate-400"
                } group-hover:text-slate-50`}
              >
                <span
                  className={`inline-block mr-2 h-px w-[75px] origin-left ${MOVE_TRANSITION} ${
                    isActive ? "bg-slate-50 scale-x-100" : "bg-slate-400 scale-x-[0.2]"
                  } group-hover:bg-slate-50 group-hover:scale-x-100`}
                ></span>
                <span
                  className={`font-sans text-base font-medium tracking-wider ${MOVE_TRANSITION} ${
                    isActive ? "translate-x-0" : "-translate-x-[60px]"
                  } group-hover:translate-x-0`}
                >
                  {label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default Nav;
