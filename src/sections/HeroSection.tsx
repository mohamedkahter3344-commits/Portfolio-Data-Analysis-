import { useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion, useTransform } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight, Database, GraduationCap, Sparkles, Workflow } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { portfolio } from "../data/portfolio";
import { FloatingCard } from "./FloatingCard";
import { useCountUp } from "./useCountUp";
import { useHeroParallax } from "./useHeroParallax";
import { useTypingEffect } from "./useTypingEffect";

function HeroReveal({ children, delay, className = "" }: { children: React.ReactNode; delay: number; className?: string }) {
  return <div className={className} data-aos="fade-up" data-aos-duration="900" data-aos-offset="0" data-aos-delay={delay}>{children}</div>;
}

function AnimatedStat({ value, label, reduceMotion }: { value: string; label: string; reduceMotion: boolean }) {
  const valueRef = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(valueRef, { once: true, amount: 0.75 });
  const displayed = useCountUp(value, isInView, reduceMotion);

  return <div className="hero-stat"><span ref={valueRef} className="hero-stat-value" style={{ minWidth: `${Math.max(value.length, 2)}ch` }}>{displayed}</span><span>{label}</span></div>;
}

export function HeroSection() {
  const portraitRef = useRef<HTMLImageElement | null>(null);
  const reduceMotion = Boolean(useReducedMotion());
  const typedRole = useTypingEffect(portfolio.roles);
  const parallax = useHeroParallax(reduceMotion);
  const blobOneX = useTransform(parallax.x, (value) => value * 0.34);
  const blobOneY = useTransform(parallax.y, (value) => value * 0.34);
  const blobTwoX = useTransform(parallax.x, (value) => value * -0.42);
  const blobTwoY = useTransform(parallax.y, (value) => value * 0.26);
  const blobThreeX = useTransform(parallax.x, (value) => value * 0.2);
  const blobThreeY = useTransform(parallax.y, (value) => value * -0.38);

  useEffect(() => {
    let active = true;
    const aosPromise = import("aos").then(({ default: AOS }) => AOS);
    const refreshAos = () => {
      void aosPromise.then((AOS) => {
        if (active && document.querySelector("[data-aos].aos-init")) AOS.refresh();
      }).catch(() => undefined);
    };
    const portrait = portraitRef.current;
    portrait?.addEventListener("load", refreshAos);
    if (typeof document !== "undefined" && "fonts" in document) void document.fonts.ready.then(refreshAos);
    if (portrait?.complete) refreshAos();

    return () => {
      active = false;
      portrait?.removeEventListener("load", refreshAos);
    };
  }, []);

  const firstName = portfolio.name.split(" ")[0];
  const lastName = portfolio.name.split(" ").slice(1).join(" ");
  const pointerX = useTransform(parallax.x, (value) => value * 0.72);
  const pointerY = useTransform(parallax.y, (value) => value * 0.72);

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-atmosphere" aria-hidden="true">
        <motion.div className="hero-blob hero-blob--teal" style={{ x: blobOneX, y: blobOneY }} />
        <motion.div className="hero-blob hero-blob--violet" style={{ x: blobTwoX, y: blobTwoY }} />
        <motion.div className="hero-blob hero-blob--mint" style={{ x: blobThreeX, y: blobThreeY }} />
        <div className="hero-data-grid" />
        <div className="hero-data-points"><i /><i /><i /><i /><i /><i /></div>
      </div>

      <div className="hero-grid container">
        <div className="hero-copy">
          <HeroReveal delay={0}><div className="demo-pill"><span className="status-dot" /> Demo profile · Data &amp; analytics</div></HeroReveal>
          <HeroReveal delay={100}><p className="hero-greeting">{portfolio.greeting}</p></HeroReveal>
          <HeroReveal delay={200}>
            <h1 id="hero-title">{firstName}{" "}<span className="hero-name-accent">{lastName}<motion.span className="hero-name-sheen" aria-hidden="true" animate={reduceMotion ? undefined : { opacity: [0.08, 0.48, 0.08] }} transition={reduceMotion ? undefined : { duration: 5.8, ease: "easeInOut", repeat: Infinity }}>{lastName}</motion.span></span></h1>
          </HeroReveal>
          <HeroReveal delay={300}>
            <div className="hero-role">
              <span className="hero-role-type" aria-hidden="true"><span className="hero-role-current">{typedRole}</span><i className="hero-typing-cursor" /></span>
              <span className="hero-sr-only">{portfolio.roles.join(", ")}</span>
            </div>
          </HeroReveal>
          <HeroReveal delay={400}><p className="hero-lede">{portfolio.heroStatement} <span>{portfolio.summary}</span></p></HeroReveal>
          <HeroReveal delay={500} className="hero-meta-reveal">
            <div className="hero-meta">
              <span><GraduationCap size={16} /> Information Systems · demo graduate</span>
              <span><Workflow size={15} /> Analytics &amp; data products</span>
            </div>
          </HeroReveal>
          <HeroReveal delay={600} className="hero-actions-reveal">
            <div className="hero-actions">
              <motion.a className="button button--primary" href="#projects" whileHover={reduceMotion ? undefined : { y: -3 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }} transition={{ duration: 0.2 }}>Explore projects <ArrowRight size={16} /></motion.a>
              <motion.a className="button button--quiet" href="#contact" whileHover={reduceMotion ? undefined : { y: -3 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }} transition={{ duration: 0.2 }}>Contact me <ArrowUpRight size={16} /></motion.a>
            </div>
          </HeroReveal>
          <HeroReveal delay={700} className="hero-socials-reveal">
            <div className="hero-socials" aria-label="Demo social links">
              {portfolio.socials.map((social) => <a key={social.name} href={social.url} target="_blank" rel="noreferrer" aria-label={`${social.name} demo destination`} title={`${social.name} · demo destination`}><motion.span aria-hidden="true" whileHover={reduceMotion ? undefined : { rotate: -6, scale: 1.12 }} transition={{ duration: 0.18 }}>{social.name === "GitHub" ? <FaGithub size={17} /> : <FaLinkedinIn size={17} />}</motion.span><span>{social.name}</span></a>)}
              <span className="social-note">Sample links · replace before launch</span>
            </div>
          </HeroReveal>
        </div>

        <div className="hero-visual" aria-label="Fictional portfolio portrait and data skills">
          <motion.div className="hero-blob-parallax" style={{ x: pointerX, y: pointerY }} aria-hidden="true">
            <svg className="hero-ring-svg hero-ring-svg--outer" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle cx="50" cy="50" r="47" fill="none" stroke="var(--violet-soft)" strokeWidth="2" strokeDasharray="6 12" strokeOpacity="0.7" /></svg>
            <svg className="hero-ring-svg hero-ring-svg--inner" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle cx="50" cy="50" r="47" fill="none" stroke="var(--teal-soft)" strokeWidth="2.5" strokeDasharray="12 10" strokeOpacity="0.9" /></svg>
            <div className="hero-ring-glow" />
          </motion.div>
          <div className="hero-portrait-reveal" data-aos="zoom-in" data-aos-duration="900" data-aos-offset="0" data-aos-delay="300">
            <div className="hero-portrait-frame">
              <motion.img ref={portraitRef} src={portfolio.profileImage} alt={`Fictional demo portrait representing ${portfolio.name}`} width="440" height="440" fetchPriority="high" decoding="async" whileHover={reduceMotion ? undefined : { scale: 1.045 }} transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }} onError={(event) => { event.currentTarget.src = "/images/portrait-placeholder.svg"; }} />
              <span className="portrait-badge"><Sparkles size={14} /> Data storyteller</span>
            </div>
          </div>

          <FloatingCard className="hero-float-sql" aosDelay={700} phaseDelay={0} parallaxX={parallax.x} parallaxY={parallax.y} strength={0.75} reduceMotion={reduceMotion}>
            <span className="hero-skill-icon"><Database size={18} /></span><span><b>SQL</b><small>Advanced</small></span><i className="chip-dot" />
          </FloatingCard>
          <FloatingCard className="hero-float-bi" aosDelay={850} phaseDelay={1.9} parallaxX={parallax.x} parallaxY={parallax.y} strength={-0.62} reduceMotion={reduceMotion}>
            <span className="hero-skill-icon hero-skill-icon--violet"><Sparkles size={18} /></span><span><b>Power BI</b><small>Decision-ready</small></span><i className="chip-dot" />
          </FloatingCard>
          <FloatingCard className="hero-float-pipeline" aosDelay={1000} phaseDelay={3.1} parallaxX={parallax.x} parallaxY={parallax.y} strength={0.5} reduceMotion={reduceMotion}>
            <span className="hero-skill-icon"><Workflow size={17} /></span><span><b>Data pipelines</b><small>Reliable by design</small></span>
          </FloatingCard>
          <div className="hero-visual-caption"><span className="caption-line" />A sample profile, built around the work</div>
        </div>
      </div>

      <div className="hero-bottom container">
        <HeroReveal delay={800} className="hero-stats-reveal">
          <div className="hero-stats" aria-label="Sample portfolio highlights">
            {portfolio.stats.map((stat) => <AnimatedStat key={stat.label} value={stat.value} label={stat.label} reduceMotion={reduceMotion} />)}
          </div>
        </HeroReveal>
        <HeroReveal delay={900} className="hero-scroll-reveal">
          <a href="#about" className="scroll-cue"><span>Scroll to explore</span><motion.span className="hero-scroll-icon" aria-hidden="true" animate={reduceMotion ? undefined : { y: [0, 5, 0] }} transition={reduceMotion ? undefined : { duration: 1.8, ease: "easeInOut", repeat: Infinity }}><ArrowDown size={15} /></motion.span></a>
        </HeroReveal>
      </div>
    </section>
  );
}
