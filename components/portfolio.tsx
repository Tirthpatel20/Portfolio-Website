"use client";

import { useEffect, useState, useRef, type ReactNode, useSyncExternalStore } from "react";
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { projects, type Project } from "../lib/projects";
import { ProjectArt } from "./project-art";

import { Sculpture } from "./sculpture";
import { Toolkit } from "./toolkit";
import { About } from "./about";
import { Contact, ContactFooter } from "./contact";

type HeroCopy = {
  eyebrow: readonly [string, string];
  name: readonly [string, string];
  tagline: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
  scrollCue: { label: string; href: string };
};

const heroCopy: HeroCopy = {
  eyebrow: ["FULL-STACK DEVELOPER", "BIT MESRA"],
  name: ["Tirth", "Patel."],
  tagline: "I build full-stack web apps and the systems behind them, from live click analytics to an AI-powered academic dashboard.",
  ctaPrimary: { label: "Explore my work", href: "#work" },
  ctaSecondary: { label: "About me", href: "#about" },
  scrollCue: { label: "SCROLL TO EXPLORE", href: "#toolkit" },
};

const motionQuery = "(prefers-reduced-motion: reduce)";
function subscribeMotion(update: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

function useReducedMotion() {
  return useSyncExternalStore(subscribeMotion, () => matchMedia(motionQuery).matches, () => false);
}

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];
const sections = [{id:"toolkit",label:"Toolkit"},{id:"work", label:"Work"},{id:"about",label:"About"},{id:"contact",label:"Let's talk"}];

function Reveal({children, className, delay=0}: {children: ReactNode; className?: string; delay?:number}) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced?false:{opacity:0,y:26}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.12}} transition={{duration:0.75,delay:reduced?0:delay,ease}}>{children}</motion.div>;
}
function Wordmark(){return <a className="wordmark" href="#home" aria-label="Tirth Patel, home"><span className="wordmark-mark" aria-hidden="true">T<span>.</span></span><span className="wordmark-name">TIRTH PATEL</span></a>}
function ScrollRuler() {
  const reduced = useReducedMotion();
  const range = useRef<HTMLInputElement>(null);
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 330, damping: 38 });
  const position = reduced ? scrollYProgress : smooth;
  const top = useTransform(position, [0, 1], ["0%", "100%"]);
  const ticks = useTransform(position, [0, 1], ["0%", "-50%"]);
  const label = useTransform(position, value => Math.round(Math.min(1, Math.max(0, value)) * 100) + "%");

  useEffect(() => {
    const sync = (value: number) => {
      if (range.current) range.current.value = String(Math.round(value * 100));
    };
    sync(scrollYProgress.get());
    return scrollYProgress.on("change", sync);
  }, [scrollYProgress]);

  return <div className="scroll-ruler">
    <div className="ruler-window" aria-hidden="true">
      <motion.div className="ruler-ticks" style={{y: reduced ? 0 : ticks}}/>
    </div>
    <motion.div className="ruler-mark" aria-hidden="true" style={{top}}>
      <motion.span>{label}</motion.span>
    </motion.div>
    <input ref={range} aria-label="Page position in percent" type="range" min="0" max="100"
      defaultValue="0" onInput={event => {
        const distance = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        window.scrollTo({top: distance * event.currentTarget.valueAsNumber / 100, behavior:"instant"});
      }}/>
  </div>;
}

function WorkPreview({project}: {project: Project}) {
  const frame = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const {scrollYProgress} = useScroll({target:frame, offset:["start 94%", "start 48%"]});
  const edge = useTransform(scrollYProgress, [0, 1], ["8%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0, .08, .94, 1], [0, 1, 1, 0]);
  const clipPath = useTransform(edge, value => "polygon(0 0," + value + " 0," + value + " " + value + ",0 " + value + ")");

  return <div ref={frame} className="work-preview">
    <motion.div className="art-frame" style={reduced ? undefined : {clipPath}}>
      <ProjectArt id={project.id}/>
      <span className="art-label">CONCEPT VISUAL / {project.index}</span>
    </motion.div>
    {!reduced && <motion.div aria-hidden="true" className="selection" style={{width:edge,height:edge,opacity}}>
      <i/><i/><i/>
    </motion.div>}
  </div>;
}

function ProjectCard({project,index}:{project:Project;index:number}){
  const [open,setOpen]=useState(false);
  const reduced=useReducedMotion();
  return <article className={"project-card project-"+project.id}>
    <Reveal delay={index===1?.12:0}>
      <WorkPreview project={project}/>
      <div className="project-info"><div className="min-w-0">
      <p className="project-type">{project.index} / {project.category}</p>
      <h3>{project.name}</h3>
      <p className="project-description">{project.description}</p></div></div>
      <div className="flex flex-wrap gap-2 mt-4">{project.tags.map(tag=><span className="tech-tag" key={tag}>{tag}</span>)}</div>
      <div className="project-actions flex flex-wrap items-center gap-x-5 gap-y-3 mt-5">
        <a href={project.demo} target="_blank" rel="noreferrer" className="project-live">Live project</a>
        <a href={project.source} target="_blank" rel="noreferrer" className="text-link">Source code</a>
        <button className="text-link detail-button" type="button" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-controls={"details-"+project.id}>{open?"Less detail":"Engineering details"} <span aria-hidden="true">{open?"−":"+"}</span></button>
      </div>
      <div id={"details-"+project.id}>
      <AnimatePresence initial={false}>{open&&<motion.div initial={reduced?false:{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:reduced?0:.35,ease}} className="overflow-hidden"><ul className="detail-list">{project.features.map(feature=><li key={feature}>{feature}</li>)}</ul></motion.div>}</AnimatePresence>
      </div>
    </Reveal>
  </article>
}
export default function Portfolio(){
  const [menu,setMenu]=useState(false), [active,setActive]=useState("home");
  const reduced=useReducedMotion();
  const hero=useRef<HTMLElement>(null);
  const {scrollYProgress:heroProgress}=useScroll({target:hero,offset:["start start","end start"]});
  const heroY=useTransform(heroProgress,[0,1],[0,65]);
  useEffect(()=>{const ids=["home", ...sections.map(section => section.id)];const onScroll=()=>{let current="home";for(const id of ids){const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<=window.innerHeight*.35)current=id}if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-10)current="contact";setActive(current)};onScroll();window.addEventListener("scroll",onScroll,{passive:true});window.addEventListener("resize",onScroll);return()=>{window.removeEventListener("scroll",onScroll);window.removeEventListener("resize",onScroll)}},[]);
  useEffect(()=>{if(!menu)return;function key(e:KeyboardEvent){if(e.key==="Escape"){setMenu(false);document.getElementById("menu-toggle")?.focus()}}document.addEventListener("keydown",key);return()=>document.removeEventListener("keydown",key)},[menu]);
  const enter=(delay:number)=>({initial:reduced?false:{opacity:0,y:22},animate:{opacity:1,y:0},transition:{duration:.75,delay:reduced?0:delay,ease}});
  return <MotionConfig reducedMotion="user"><div className="page-shell">
    <a className="skip-link" href="#work">Skip to selected work</a>
    <ScrollRuler/>
    <header className="site-header"><Wordmark/><button id="menu-toggle" className="menu-toggle" type="button" aria-expanded={menu} aria-controls="primary-navigation" aria-label={menu?"Close navigation":"Open navigation"} onClick={()=>setMenu(v=>!v)}><span/><span/></button>
      <nav className={"navigation "+(menu?"is-open":"")} id="primary-navigation" aria-label="Main navigation">{sections.map(s=><a key={s.id} href={"#"+s.id} className={s.id==="contact"?"nav-contact":""} aria-current={active===s.id?"location":undefined} onClick={()=>setMenu(false)}>{s.label}</a>)}</nav>
    </header>
    <main>
      <section ref={hero} className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true"/>
            <span>{heroCopy.eyebrow[0]} / {heroCopy.eyebrow[1]}</span>
          </p>
          <h1 id="hero-title">
            <span>{heroCopy.name[0]}</span>{" "}
            <span className="headline-accent">{heroCopy.name[1]}</span>
          </h1>
          <p className="hero-description">{heroCopy.tagline}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={heroCopy.ctaPrimary.href}>{heroCopy.ctaPrimary.label}</a>
            <a className="hero-secondary" href={heroCopy.ctaSecondary.href}>
              {heroCopy.ctaSecondary.label} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <motion.div className="hero-art-wrap" style={reduced?undefined:{y:heroY}}><motion.div className="w-full grid place-items-center" {...enter(.2)}><Sculpture/></motion.div></motion.div>
        <div className="hero-meta"><a className="scroll-hint" href={heroCopy.scrollCue.href}>{heroCopy.scrollCue.label}</a></div>
      </section>
      <Toolkit reducedMotion={reduced}/>
      <section className="work-section section-wrap" id="work" aria-labelledby="work-title">
        <Reveal className="section-heading"><div><h2 id="work-title">Selected <span>work</span><sup>03</sup></h2></div></Reveal>
        <div className="project-grid">{projects.map((project,index)=><ProjectCard key={project.id} project={project} index={index}/>)}</div>
      </section>
      <About reducedMotion={reduced}/>
      <Contact reducedMotion={reduced}/>
    </main>
    <ContactFooter/>
  </div></MotionConfig>
}
