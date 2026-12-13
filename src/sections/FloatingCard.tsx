import type { ReactNode } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";

interface FloatingCardProps {
  children: ReactNode;
  className: string;
  aosDelay: number;
  phaseDelay: number;
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
  strength: number;
  reduceMotion: boolean;
}

export function FloatingCard({
  children,
  className,
  aosDelay,
  phaseDelay,
  parallaxX,
  parallaxY,
  strength,
  reduceMotion,
}: FloatingCardProps) {
  const x = useTransform(parallaxX, (value) => value * strength);
  const y = useTransform(parallaxY, (value) => value * strength);

  return (
    <div
      className={`hero-float-reveal ${className}`}
      data-aos="fade-up"
      data-aos-delay={aosDelay}
      data-aos-duration="900"
      data-aos-offset="0"
    >
      <motion.div className="hero-float-parallax" style={{ x, y }}>
        <motion.div
          className="hero-skill-card"
          animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
          transition={reduceMotion ? undefined : { duration: 5.6, ease: "easeInOut", repeat: Infinity, delay: phaseDelay }}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
