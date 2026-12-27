import {useState} from "react";
import {createRoot} from "react-dom/client";
import {motion,AnimatePresence,MotionConfig,useScroll} from "motion/react";
import emailjs from "@emailjs/browser";
import {projects,services,skills,experience,skillGroups,awards} from "./data";
import "./style.css";
import {ServiceCards,Floating,ThemeToggle,whatsapp,twitter} from "./Extras";

const up={hidden:{opacity:0,y:40},show:{opacity:1,y:0,transition:{duration:.7,ease:[.2,.7,.2,1]}}};

function Projects(){
  const [filter,setFilter]=useState("All");
  const list=projects.filter(p=>filter==="All"||p.type===filter);
  return <section id="projects"><h2>Selected work</h2>
    <div className="filters">{["All","Full-stack","Frontend"].map(f=>
      <button key={f} aria-pressed={f===filter} onClick={()=>setFilter(f)}>{f}</button>)}</div>
    <AnimatePresence mode="popLayout">{list.map(p=>
      <motion.article layout key={p.name} initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
        <div className="shot">{p.image?<img src={p.image} alt={p.name+" screenshot"} loading="lazy"/>:<span>{p.name}</span>}</div>
        <div><h3>{p.name}</h3><p>{p.text}</p><p className="muted">{p.stack}</p>
          <p className="links">{p.live&&<a href={p.live} target="_blank" rel="noreferrer">Live demo</a>}
          <a href={p.code} target="_blank" rel="noreferrer">Code</a>
          {p.api&&<a href={p.api} target="_blank" rel="noreferrer">API code</a>}</p></div>
      </motion.article>)}</AnimatePresence></section>;
}

function Contact(){
  const [status,setStatus]=useState("");
  async function send(e){
    e.preventDefault(); const form=e.target; setStatus("Sending…");
    const data={...Object.fromEntries(new FormData(form)),time:new Date().toLocaleString("en-GB")};
    try{await emailjs.send("service_zy15pvt","template_2fox0k2",data,{publicKey:"aehSICVieptMLRzUd"});
      form.reset();setStatus("Message sent.");}
    catch{setStatus("Message not sent. Please email me directly.");}
  }
  return <section id="contact"><h2>Let’s work together</h2>
    <p>Open to freelance projects and full-time roles.</p>
    <form onSubmit={send}>
      <input name="name" placeholder="Your name" aria-label="Your name" required/>
      <input name="email" type="email" placeholder="Your email" aria-label="Your email" required/>
      <textarea name="message" rows="5" placeholder="About your project" aria-label="Message" required/>
      <button className="btn" disabled={status==="Sending…"}>Send message</button>
      <p role="status">{status}</p>
    </form>
    <p className="links"><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a><a href="mailto:habeebabdulazeez310@gmail.com">Email</a><a href="https://github.com/Habeeb124680">GitHub</a><a href={twitter} target="_blank" rel="noreferrer">X</a><a href="https://www.linkedin.com/in/habeeb-abdulazeez-6166363a4/">LinkedIn</a></p>
  </section>;
}

function App(){
  const {scrollYProgress}=useScroll();
  return <MotionConfig reducedMotion="user">
    <motion.div className="progress" style={{scaleX:scrollYProgress}}/>
    <nav><a href="#top">Habeeb</a><span><a href="#about">About</a><a href="#services">Services</a><a href="#stack">Stack</a><a href="#projects">Work</a><a href="#experience">Experience</a><a href="#contact">Contact</a><ThemeToggle/></span></nav>
    <main id="top">
      <motion.header initial="hidden" animate="show" transition={{staggerChildren:.12}}>
        <div>
          <motion.h1 variants={up}>Abdulazeez Habeeb Lolade</motion.h1>
          <motion.p variants={up}>Full-stack software engineer and AI enthusiast, building responsive web apps that solve real problems.</motion.p>
          <motion.p variants={up}><a className="btn" href="#projects">See my work</a></motion.p>
        </div>
        <motion.img variants={up} src="/images/habeeb.webp" alt="Abdulazeez Habeeb"/>
      </motion.header>
      <div className="marquee" aria-hidden="true"><motion.div animate={{x:["0%","-50%"]}} transition={{duration:30,ease:"linear",repeat:Infinity}}>
        {[...skills,...skills].map((s,i)=><span key={i}>{s}</span>)}</motion.div></div>
      <section id="about"><h2>About</h2>
        <p className="lead">I turn ideas into working digital products. I care about maintainable code, attention to detail and learning by building real things.</p>
        </section>
      <section id="services"><h2>Services</h2>
        <p className="muted">What I can build for you.</p>
        <ServiceCards/></section>
      <section id="stack"><h2>Tech stack</h2>
        <p className="muted">The tools I use to build it.</p>
        <ul className="services">{skillGroups.map(([t,d])=><li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul></section>
      <section id="experience"><h2>Experience and education</h2>
        <ul className="services">{experience.map(([t,when,d])=><li key={t}><div><h3>{t}</h3><p className="muted">{when}</p></div><p>{d}</p></li>)}</ul>
        <h3>Certification and awards</h3>{awards.map(a=><p key={a}>{a}</p>)}</section>
      <Projects/><Contact/>
    </main>
    <footer>© {new Date().getFullYear()} Abdulazeez Habeeb</footer>
    <Floating/>
  </MotionConfig>;
}
createRoot(document.getElementById("root")).render(<App/>);