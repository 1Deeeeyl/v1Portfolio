// import React from 'react'
import Technologies from "../technologies/Technologies";
import "./AboutMe.css";
function AboutMe() {
  return (
    <section id="about" className="lg:scroll-mt-[100px]">
      <h2 className="sticky top-0 z-20 w-screen px-6 py-[25px] font-sans font-bold  lg:mb-[25px] category -mx-6 backdrop-blur md:-mx-12 md:px-12  lg:static lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0">
        About Me
      </h2>

      <div>
        <p className="font-sans font-normal leading-relaxed tracking-wider text-slate-300 mb-[25px]">
          I’m a&nbsp;
          <span className="font-bold hover:text-[#25DBFF] transition-colors duration-200">
            former UI/UX designer turned full-stack developer
          </span>
          . These days I build web apps end to end, from the interface down to
          the database, and I still care most about how they look and feel.
        </p>

        <p className="font-sans font-normal leading-relaxed tracking-wider text-slate-300 mb-[25px]">
          Away from the keyboard, I like to{" "}
          <span className="font-bold hover:text-[#25DBFF] transition-colors duration-200">
            sketch for fun
          </span>
          ,{" "}
          <span className="font-bold hover:text-[#25DBFF] transition-colors duration-200">
            tinker with my car
          </span>
          , or{" "}
          <span className="font-bold hover:text-[#25DBFF] transition-colors duration-200">
            head outside with my camera
          </span>{" "}
          to capture whatever catches my eye.
        </p>

        <h2 className="font-sans font-bold category mb-[25px]">
          Technologies I Work With
        </h2>
        <Technologies />
      </div>
    </section>
  );
}

export default AboutMe;
