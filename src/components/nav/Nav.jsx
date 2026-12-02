// import React from 'react'
import { Link } from "react-scroll";
import { useState } from "react";

const SECTIONS = [
  { id: "about", label: "ABOUT ME" },
  { id: "experience", label: "EXPERIENCES" },
  { id: "projects", label: "PROJECTS" },
];

// The indicator line is always 75px wide and is scaled down to 15px (0.2)
// when inactive, so it grows with a transform instead of a width change.
// The label is shifted left by the same 60px and slides back as the line
// grows, so at rest it looks exactly like the old 15px line + label.
const LINK_TRANSITION =
  "[transition:color_200ms_ease,transform_160ms_cubic-bezier(0.23,1,0.32,1)]";
const MOVE_TRANSITION =
  "motion-safe:transition-[transform,background-color] motion-reduce:transition-colors duration-200 ease-out-strong";

function Nav() {
  const [activeSection, setActiveSection] = useState("");

  return (
    <nav className="hidden mt-10 lg:block">
      <ul className="flex flex-col gap-3 w-fit">
        {SECTIONS.map(({ id, label }) => {
          const isActive = activeSection === id;
          return (
            <li key={id} className="group">
              <Link
                to={id}
                spy={true}
                smooth={true}
                offset={-100}
                duration={0}
                onSetActive={() => setActiveSection(id)}
                className={`flex items-center cursor-pointer origin-left ${LINK_TRANSITION} motion-safe:active:scale-[0.97] ${
                  isActive ? "text-slate-50" : "text-slate-500"
                } group-hover:text-slate-50`}
              >
                <span
                  className={`inline-block mr-2 h-px w-[75px] origin-left ${MOVE_TRANSITION} ${
                    isActive ? "bg-slate-50 scale-x-100" : "bg-slate-500 scale-x-[0.2]"
                  } group-hover:bg-slate-50 group-hover:scale-x-100`}
                ></span>
                <span
                  className={`font-sans text-base font-medium tracking-wider ${MOVE_TRANSITION} ${
                    isActive ? "translate-x-0" : "-translate-x-[60px]"
                  } group-hover:translate-x-0`}
                >
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default Nav;
