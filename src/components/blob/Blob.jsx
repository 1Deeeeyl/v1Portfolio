import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

// The glow used to be a 300px circle with `filter: blur(300px)`. The browser
// had to re-blur it on every frame it moved, which dropped frames on slower
// machines. This draws the same soft glow once, as a gradient that matches
// that blur (a Gaussian falloff), on its own GPU layer, so moving it is cheap.
const GLOW_SIZE = 1800; // px; the blurred glow fades out ~900px from its centre
const HALF = GLOW_SIZE / 2;
const START = 150; // glow centre before the cursor first moves (as before)
const GLOW_GRADIENT =
  "radial-gradient(circle closest-side," +
  " rgba(37,219,255,0.1175) 0%," +
  " rgba(37,219,255,0.1045) 16.7%," +
  " rgba(37,219,255,0.0734) 33.3%," +
  " rgba(37,219,255,0.0407) 50%," +
  " rgba(37,219,255,0.0178) 66.7%," +
  " rgba(37,219,255,0.0062) 83.3%," +
  " rgba(37,219,255,0) 100%)";
const SPRING = { stiffness: 100, damping: 20 };

const Blob = () => {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(START - HALF);
  const mouseY = useMotionValue(START - HALF);

  const smoothX = useSpring(mouseX, SPRING);
  const smoothY = useSpring(mouseY, SPRING);

  useEffect(() => {
    // Reduced motion: the glow stays where it is instead of following the cursor.
    if (shouldReduceMotion) return undefined;

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX - HALF);
      mouseY.set(e.clientY - HALF);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY, shouldReduceMotion]);

  return (
    <>
      <div className="fixed w-full h-full top-0 left-0 z-[-1] backdrop-blur-lg"></div>

      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[-2] will-change-transform"
        style={{
          width: GLOW_SIZE,
          height: GLOW_SIZE,
          background: GLOW_GRADIENT,
          x: smoothX,
          y: smoothY,
        }}
      />
    </>
  );
};

export default Blob;
