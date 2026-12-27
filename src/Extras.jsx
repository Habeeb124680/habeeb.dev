import {useState,useEffect} from "react";
import {motion,AnimatePresence,useScroll,useMotionValueEvent} from "motion/react";
import {FaGithub,FaLinkedinIn,FaWhatsapp,FaEnvelope,FaCode,FaServer,FaDesktop,FaArrowUp,FaArrowRight,FaXmark,FaXTwitter,FaSun,FaMoon} from "react-icons/fa6";
import {services} from "./data";
import "./extras.css";

export const whatsapp="https://wa.me/2349167663574";
export const twitter="https://x.com/lolade_web_dev";
const socials=[
  ["WhatsApp",whatsapp,FaWhatsapp,"#1f9d55"],
  ["LinkedIn","https://www.linkedin.com/in/habeeb-abdulazeez-6166363a4/",FaLinkedinIn,"#2563eb"],
  ["X",twitter,FaXTwitter,"#000"],
  ["GitHub","https://github.com/Habeeb124680",FaGithub,"#1f2937"],
  ["Email","mailto:habeebabdulazeez310@gmail.com",FaEnvelope,"#e5333f"],
];
const extras=[[FaCode,"Full stack"],[FaServer,"Backend"],[FaDesktop,"Frontend"]];

function initialTheme(){
  try{const t=localStorage.getItem("theme");if(t)return t;}catch{}
  return window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
}
export function ThemeToggle(){
  const [theme,setTheme]=useState(initialTheme);
  useEffect(()=>{document.documentElement.dataset.theme=theme;
    try{localStorage.setItem("theme",theme);}catch{}},[theme]);
  const dark=theme==="dark";
  return <button className="theme" aria-label={dark?"Switch to light mode":"Switch to dark mode"} onClick={()=>setTheme(dark?"light":"dark")}>{dark?<FaSun/>:<FaMoon/>}</button>;
}

export function ServiceCards(){
  return <div className="cards">{services.map(([title,text],i)=>{
    const [Icon,label]=extras[i%extras.length];
    return <motion.article className="card" key={title} whileHover={{y:-8}}>
      <Icon className="card-icon" aria-hidden="true"/>
      <small>{label}</small><h3>{title}</h3><p>{text}</p>
      <a href="#projects">View projects <FaArrowRight aria-hidden="true"/></a>
    </motion.article>;})}</div>;
}

export function Floating(){
  const {scrollY,scrollYProgress}=useScroll();
  const [scrolled,setScrolled]=useState(false);
  const [closed,setClosed]=useState(false);
  useMotionValueEvent(scrollY,"change",y=>setScrolled(y>500));
  return <div className="floating">
    <AnimatePresence>{scrolled&&!closed&&
      <motion.aside className="follow" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:20}}>
        <button className="close" aria-label="Close" onClick={()=>setClosed(true)}><FaXmark/></button>
        <h3>Follow me</h3><p>Let’s stay connected</p>
        <div>{socials.map(([name,href,Icon,color])=>
          <a key={name} href={href} aria-label={name} title={name} target="_blank" rel="noreferrer" style={{background:color}}><Icon/></a>)}</div>
      </motion.aside>}</AnimatePresence>
    {scrolled&&<button className="top" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>
      <svg viewBox="0 0 60 60" aria-hidden="true"><motion.circle cx="30" cy="30" r="28" style={{pathLength:scrollYProgress}}/></svg>
      <FaArrowUp/></button>}
  </div>;
}