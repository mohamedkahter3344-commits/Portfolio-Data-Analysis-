import { useEffect, useState } from "react";
import { animate as animateNumber } from "motion/react";

export function useCountUp(value: string, isInView: boolean, reduceMotion: boolean) {
  const [displayed, setDisplayed] = useState(value);

  useEffect(() => {
    const match = /^([^\d]*)([\d,]+)(.*)$/.exec(value);
    if (!isInView || reduceMotion || !match) {
      setDisplayed(value);
      return;
    }

    const [, prefix, rawNumber, suffix] = match;
    const target = Number(rawNumber.replaceAll(",", ""));
    if (!Number.isFinite(target)) {
      setDisplayed(value);
      return;
    }

    setDisplayed(`${prefix}0${suffix}`);
    const controls = animateNumber(0, target, {
      duration: 1.05,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (current) => {
        setDisplayed(`${prefix}${Math.round(current).toLocaleString()}${suffix}`);
      },
    });
    return () => controls.stop();
  }, [isInView, reduceMotion, value]);

  return displayed;
}
