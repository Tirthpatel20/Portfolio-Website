"use client";

import { useEffect, useState, useRef, type ReactNode, type PointerEvent } from "react";
import { AnimatePresence, MotionConfig, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { projects, email, composeUrl, links, type Project } from "../lib/projects";
import { ProjectArt } from "./project-art";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];
const sections = [{id:"work", label:"Selected work"},{id:"about",label:"About"},{id:"contact",label:"Let's talk"}];

function Reveal({children, className, delay=0}: {children: ReactNode; className?: string; delay?:number}) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced?false:{opacity:0,y:26}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.12}} transition={{duration:0.75,delay:reduced?0:delay,ease}}>{children}</motion.div>;
}
function Wordmark(){return <a className="wordmark" href="#home" aria-label="Tirth Patel, home"><span className="wordmark-mark" aria-hidden="true">T<span>.</span></span><span className="wordmark-name">TIRTH PATEL</span></a>}
function Orbit(){
  const reduced=useReducedMotion();
  const x=useMotionValue(0), y=useMotionValue(0);
  const rotateY=useSpring(x,{stiffness:140,damping:24}), rotateX=useSpring(y,{stiffness:140,damping:24});
  function move(e:PointerEvent<HTMLDivElement>){if(reduced||e.pointerType!=="mouse")return;const b=e.currentTarget.getBoundingClientRect();x.set(((e.clientX-b.left)/b.width-.5)*16);y.set(-((e.clientY-b.top)/b.height-.5)*16)}
  return <motion.div className="hero-art" aria-hidden="true" onPointerMove={move} onPointerLeave={()=>{x.set(0);y.set(0)}} style={{rotateX,rotateY,transformPerspective:900}}>
    
            <motion.div className="orbit orbit-one" initial={false} animate={reduced?{rotate:-35}:{rotate:325}} transition={reduced?{duration:0}:{duration:30,repeat:Infinity,ease:"linear"}} />
            <motion.div className="orbit orbit-two" initial={false} animate={reduced?{rotate:38}:{rotate:-322}} transition={reduced?{duration:0}:{duration:38,repeat:Infinity,ease:"linear"}} />
            <div className="orbit orbit-three"></div>
            <div className="orbit-core"><span>TP</span></div>
            <span className="orbit-label orbit-label-top">CREATIVE<br />DEVELOPMENT</span>
            <span className="orbit-label orbit-label-bottom">EST. WITH INTENT</span>
            <span className="orbit-spark spark-one">✳</span>
            <span className="orbit-spark spark-two">✳</span>
    <motion.span className="orbit-signal" animate={reduced?{opacity:1}:{opacity:[0.4,1,0.4]}} transition={reduced?{duration:0}:{duration:3,repeat:Infinity}}>SYSTEM ONLINE</motion.span>
  </motion.div>
}
function ProjectCard({project,index}:{project:Project;index:number}){
  const [open,setOpen]=useState(false);
  const reduced=useReducedMotion();
  return <article className={"project-card project-"+project.id}>
    <Reveal delay={index===1?.12:0}>
      <motion.div className="art-frame" whileHover={reduced?undefined:{scale:1.015}} transition={{duration:.45,ease}}><ProjectArt id={project.id}/><span className="art-label">CONCEPT VISUAL / {project.index}</span></motion.div>
      <div className="project-info"><div className="min-w-0">
      <p className="project-type">{project.index} / {project.category}</p>
      <h3>{project.name}<span className="project-arrow" aria-hidden="true">↗</span></h3>
      <p className="project-description">{project.description}</p></div></div>
      <div className="flex flex-wrap gap-2 mt-4">{project.tags.map(tag=><span className="tech-tag" key={tag}>{tag}</span>)}</div>
      <div className="project-actions flex flex-wrap items-center gap-x-5 gap-y-3 mt-5">
        <a href={project.demo} target="_blank" rel="noreferrer" className="project-live">Live project <span aria-hidden="true">↗</span></a>
        <a href={project.source} target="_blank" rel="noreferrer" className="text-link">Source code <span aria-hidden="true">↗</span></a>
        <button className="text-link detail-button" type="button" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-controls={"details-"+project.id}>{open?"Less detail":"Engineering details"} <span aria-hidden="true">{open?"−":"+"}</span></button>
      </div>
      <div id={"details-"+project.id}>
      <AnimatePresence initial={false}>{open&&<motion.div initial={reduced?false:{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:reduced?0:.35,ease}} className="overflow-hidden"><ul className="detail-list">{project.features.map(feature=><li key={feature}>{feature}</li>)}</ul></motion.div>}</AnimatePresence>
      </div>
    </Reveal>
  </article>
}
function Contact(){
  const [copied,setCopied]=useState(false);
  const [copyError,setCopyError]=useState(false);
  async function copy(){try{await navigator.clipboard.writeText(email);setCopied(true);setCopyError(false)}catch{setCopyError(true)}}
  useEffect(()=>{if(!copied)return;const timer=setTimeout(()=>setCopied(false),2200);return()=>clearTimeout(timer)},[copied]);
  return <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-title">
    <Reveal><p className="eyebrow"><span className="status-dot"/> OPEN TO FULL-STACK &amp; BACKEND OPPORTUNITIES</p><div className="contact-content"><h2 id="contact-title">Got a good one?<br/><span>Let’s make it real.</span></h2><motion.a whileHover={{y:-3}} whileTap={{scale:.97}} className="contact-button" href={composeUrl} target="_blank" rel="noreferrer">Say hello <span aria-hidden="true">↗</span></motion.a></div>
    <div className="contact-links flex flex-wrap items-center gap-4 mt-8"><a href={composeUrl} className="contact-email" target="_blank" rel="noreferrer">{email}</a><button type="button" onClick={copy} className="copy-button">{copied?"Copied ✓":"Copy email"}</button><a href={links.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></div><span className="sr-only" aria-live="polite">{copied?"Email copied":copyError?"Clipboard unavailable; select the email address to copy it.":""}</span>{copyError&&<p className="mt-3 text-sm">Clipboard unavailable — select the email address to copy it.</p>}</Reveal>
    <div className="contact-decoration" aria-hidden="true">✳</div>
  </section>
}
export default function Portfolio(){
  const [menu,setMenu]=useState(false), [active,setActive]=useState("home");
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll();
  const progress=useSpring(scrollYProgress,{stiffness:150,damping:32,restDelta:.001});
  const hero=useRef<HTMLElement>(null);
  const {scrollYProgress:heroProgress}=useScroll({target:hero,offset:["start start","end start"]});
  const heroY=useTransform(heroProgress,[0,1],[0,65]);
  useEffect(()=>{const ids=["home","work","about","contact"];const onScroll=()=>{let current="home";for(const id of ids){const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<=window.innerHeight*.35)current=id}if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-10)current="contact";setActive(current)};onScroll();window.addEventListener("scroll",onScroll,{passive:true});window.addEventListener("resize",onScroll);return()=>{window.removeEventListener("scroll",onScroll);window.removeEventListener("resize",onScroll)}},[]);
  useEffect(()=>{if(!menu)return;function key(e:KeyboardEvent){if(e.key==="Escape"){setMenu(false);document.getElementById("menu-toggle")?.focus()}}document.addEventListener("keydown",key);return()=>document.removeEventListener("keydown",key)},[menu]);
  const enter=(delay:number)=>({initial:reduced?false:{opacity:0,y:22},animate:{opacity:1,y:0},transition:{duration:.75,delay:reduced?0:delay,ease}});
  return <MotionConfig reducedMotion="user"><div className="page-shell">
    <a className="skip-link" href="#work">Skip to selected work</a>
    <motion.div className="scroll-progress" style={{scaleX:reduced?scrollYProgress:progress}} aria-hidden="true"/>
    <header className="site-header"><Wordmark/><button id="menu-toggle" className="menu-toggle" type="button" aria-expanded={menu} aria-controls="primary-navigation" aria-label={menu?"Close navigation":"Open navigation"} onClick={()=>setMenu(v=>!v)}><span/><span/></button>
      <nav className={"navigation "+(menu?"is-open":"")} id="primary-navigation" aria-label="Main navigation">{sections.map(s=><a key={s.id} href={"#"+s.id} className={s.id==="contact"?"nav-contact":""} aria-current={active===s.id?"location":undefined} onClick={()=>setMenu(false)}>{s.label}{s.id==="contact"&&<span aria-hidden="true">↗</span>}</a>)}</nav>
    </header>
    <main>
      <section ref={hero} className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-copy"><motion.p {...enter(0)} className="eyebrow"><span className="status-dot"/> FULL-STACK DEVELOPER <span className="eyebrow-divider">/</span> BIT MESRA</motion.p>
          <h1 id="hero-title"><span className="headline-mask"><motion.span {...enter(.08)}>Ideas into</motion.span></span><span className="headline-mask"><motion.span {...enter(.17)} className="headline-accent">interfaces.</motion.span></span></h1>
          <motion.p {...enter(.27)} className="hero-description">Hey, I’m Tirth — I build thoughtful digital products, from the interface you see to the systems that make it work.</motion.p>
          <motion.div {...enter(.36)} className="hero-actions"><motion.a whileHover={{y:-3}} whileTap={{scale:.98}} className="button button-primary" href="#work">Explore my work <span aria-hidden="true">↓</span></motion.a><a className="text-link" href="#about">A bit about me <span aria-hidden="true">↗</span></a></motion.div>
        </div>
        <motion.div className="hero-art-wrap" style={reduced?undefined:{y:heroY}}><motion.div className="w-full grid place-items-center" {...enter(.2)}><Orbit/></motion.div></motion.div>
        <div className="hero-meta"><span>DESIGN-MINDED. SYSTEMS-DRIVEN.</span><a className="scroll-hint" href="#work">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a></div><div className="hero-index" aria-hidden="true">01 — 03</div>
      </section>
      <div className="stack-strip" aria-label="Core technologies"><span>TOOLKIT /</span><span>Next.js</span><span>TypeScript</span><span>PostgreSQL</span><span>Redis</span><span>Node.js</span><span>React</span></div>
      <section className="work-section section-wrap" id="work" aria-labelledby="work-title">
        <Reveal className="section-heading"><div><p className="eyebrow">A FEW THINGS I’VE BEEN MAKING</p><h2 id="work-title">Selected <span>work</span><sup>03</sup></h2></div><p className="section-note">Real products. Thoughtful interfaces.<br/>Interesting engineering underneath.</p></Reveal>
        <div className="project-grid">{projects.map((project,index)=><ProjectCard key={project.id} project={project} index={index}/>)}</div>
      </section>
      <section className="about-section section-wrap" id="about" aria-labelledby="about-title">
        <Reveal className="about-kicker"><span className="about-number">02</span><span>THE PERSON BEHIND THE PIXELS</span></Reveal>
        <div className="about-content"><Reveal><h2 id="about-title">Good work starts<br/>with <span>good questions.</span></h2></Reveal><Reveal className="about-copy" delay={.1}><p>I’m a Mathematics &amp; Computing student at BIT Mesra, interested in full-stack development and the decisions behind dependable backend systems.</p><p>I enjoy turning ideas into products, digging into caching, queues, database integrity, and real-time communication. Right now I’m exploring system design and retrieval-augmented generation.</p><a className="text-link" href="#contact">Let’s connect <span aria-hidden="true">↗</span></a></Reveal></div>
        <div className="about-orbit" aria-hidden="true">CURIOSITY &nbsp;·&nbsp; CRAFT &nbsp;·&nbsp; CARE &nbsp;·&nbsp;</div>
      </section>
      <Contact/>
    </main>
    <footer className="site-footer"><Wordmark/><p>MADE WITH INTENTION © {new Date().getFullYear()}</p><a href="#home" className="back-to-top">BACK TO TOP <span aria-hidden="true">↑</span></a></footer>
  </div></MotionConfig>
}
