// import React from 'react'
import { MotionConfig } from "motion/react";
import LeftColumn from "./LeftColumn";
import RightColumn from "./RightColumn";
import Blob from "../components/blob/Blob";
function Container() {
  return (
    // reducedMotion="user": Motion animations skip movement for visitors
    // whose device asks for reduced motion (e.g. the waving hand).
    <MotionConfig reducedMotion="user">
    <Blob/>
    <div className="max-w-screen-xl min-h-screen gap-5 px-6 py-16 mx-auto antialiased lg:flex lg:justify-between md:px-12 md:py-20 lg:py-0 text-slate-50">
      <LeftColumn />
      <RightColumn />
    </div>
    </MotionConfig>
  );
}

export default Container;
