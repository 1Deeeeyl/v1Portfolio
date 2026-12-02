// import React from 'react'

import ToolsUsed from "../toolsUsed/ToolsUsed";

import tech from "../../json/tech.json";

import {
  CssSVG,
  FigmaSVG,
  GitSVG,
  HtmlSVG,
  JSSVG,
  NextJSSVG,
  ReactSVG,
  TailwindSVG,
  TsSVG,
  FramerSVG,
  SupabaseSVG,
} from "../../assets/svg/icon/index.js";

// One entry per tool, keyed by the `logo` id in tech.json (not the display
// title), so a title can be renamed without losing its hover colour.
// Each accent uses the main colour of that tool's logo SVG. Class strings must
// stay written out in full here so Tailwind can generate them.
const toolStyles = {
  ReactLogo: {
    logo: ReactSVG,
    accent:
      "hover:border-[#58C4DC] hover:shadow-[0_25px_50px_-12px_rgba(88,196,220,0.3)]",
  },
  NextJSLogo: {
    logo: NextJSSVG,
    accent:
      "hover:border-[#F8FAFC] hover:shadow-[0_25px_50px_-12px_rgba(248,250,252,0.3)]",
  },
  TsLogo: {
    logo: TsSVG,
    accent:
      "hover:border-[#1976d2] hover:shadow-[0_25px_50px_-12px_rgba(25,118,210,0.3)]",
  },
  FramerLogo: {
    logo: FramerSVG,
    accent:
      "hover:border-[#ffffff] hover:shadow-[0_25px_50px_-12px_rgba(255,255,255,0.3)]",
  },
  GitLogo: {
    logo: GitSVG,
    accent:
      "hover:border-[#F4511E] hover:shadow-[0_25px_50px_-12px_rgba(244,81,30,0.3)]",
  },
  FigmaLogo: {
    logo: FigmaSVG,
    accent:
      "hover:border-[#66bb6a] hover:shadow-[0_25px_50px_-12px_rgba(102,187,106,0.3)]",
  },
  TailwindLogo: {
    logo: TailwindSVG,
    accent:
      "hover:border-[#00acc1] hover:shadow-[0_25px_50px_-12px_rgba(0,172,193,0.3)]",
  },
  CssLogo: {
    logo: CssSVG,
    accent:
      "hover:border-[#039BE5] hover:shadow-[0_25px_50px_-12px_rgba(3,155,229,0.3)]",
  },
  HtmlLogo: {
    logo: HtmlSVG,
    accent:
      "hover:border-[#FF6D00] hover:shadow-[0_25px_50px_-12px_rgba(255,109,0,0.3)]",
  },
  JSLogo: {
    logo: JSSVG,
    accent:
      "hover:border-[#ffd600] hover:shadow-[0_25px_50px_-12px_rgba(255,214,0,0.3)]",
  },
  SupabaseLogo: {
    logo: SupabaseSVG,
    accent:
      "hover:border-[#3ECF8E] hover:shadow-[0_25px_50px_-12px_rgba(62,207,142,0.3)]",
  },
};

function Technologies() {
  return (
    <ul className="flex flex-col gap-5 lg:flex-row lg:flex-wrap">
      {tech.map((item) => {
        const style = toolStyles[item.logo];
        return (
          <ToolsUsed
            key={item.logo}
            title={item.title}
            description={item.description}
            logo={style?.logo}
            accent={style?.accent ?? ""}
          />
        );
      })}
    </ul>
  );
}

export default Technologies;
