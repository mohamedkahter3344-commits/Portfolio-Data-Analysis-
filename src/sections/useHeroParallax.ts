import { useEffect } from "react";
import { useMotionValue, useSpring } from "motion/react";

export function useHeroParallax(reduceMotion: boolean) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 72, damping: 22, mass: 0.42 });
  const y = useSpring(pointerY, { stiffness: 72, damping: 22, mass: 0.42 });

  useEffect(() => {
    if (reduceMotion) {
      pointerX.set(0);
      pointerY.set(0);
      return;
    }

    const desktop = window.matchMedia("(min-width: 1021px) and (pointer: fine)");
    const reset = () => {
      pointerX.set(0);
      pointerY.set(0);
    };
    const handlePointerMove = (event: PointerEvent) => {
      if (!desktop.matches || event.pointerType === "touch") return;
      const normalizedX = event.clientX / Math.max(window.innerWidth, 1) - 0.5;
      const normalizedY = event.clientY / Math.max(window.innerHeight, 1) - 0.5;
      pointerX.set(normalizedX * 18);
      pointerY.set(normalizedY * 14);
    };
    const handleMediaChange = () => {
      if (!desktop.matches) reset();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("blur", reset);
    desktop.addEventListener("change", handleMediaChange);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", reset);
      desktop.removeEventListener("change", handleMediaChange);
      reset();
    };
  }, [pointerX, pointerY, reduceMotion]);

  return { x, y };
}
