import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FaGithub, FaLinkedin, FaEnvelope, FaChessKnight, FaCloud, FaDatabase, FaCode, FaJs, FaExternalLinkAlt, FaTimes, FaCalendarAlt, FaArrowDown } from 'react-icons/fa';
import { Link } from 'react-scroll';
import emailjs from '@emailjs/browser';

// YOUR IMAGE
import profilePic from './assets/profile.jpg'; 

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const form = useRef();

  // --- 1. SCROLL PROGRESS BAR SETUP ---
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const personalInfo = {
    name: "Shaik Babapeer",
    // We removed the static title to use the Typewriter instead
    contact: {
      email: "babapeer63012@gmail.com", 
      linkedin: "https://www.linkedin.com/in/shaik-babapeer-4b7a16290/",
      github: "github.com/ShaikBabapeer"
    }
  };

  const skills = [
    { name: "JavaScript", icon: <FaJs />, level: "Advanced" },
    { name: "Java Full Stack", icon: <FaCode />, level: "Advanced" },
    { name: "MERN Stack", icon: <FaDatabase />, level: "Advanced" },
    { name: "Cloud (AWS/OCI)", icon: <FaCloud />, level: "Intermediate" },
    { name: "DSA & SQL", icon: <FaCode />, level: "Core" }
  ];

  const projects = [
    {
      title: "Stay Square",
      desc: "A full-stack PG & Hostel Listing Platform using MERN stack. Features secure JWT auth and an owner dashboard.",
      tags: ["MongoDB", "Express", "React", "Node.js"],
      link: "https://pg-and-hostel-booking-application.vercel.app/"
    },
    {
      title: "Smart Surveillance System",
      desc: "Real-time Multi-Threat Detection using Edge Computing. Optimized local processing to reduce cloud latency.",
      tags: ["Edge Computing", "IoT", "Python", "Cloud"],
      link: null 
    }
  ];

  const experience = [
    {
      role: "AWS Intern",
      company: "NSIC, Hyderabad",
      date: "Apr - May 2025",
      desc: "Gained hands-on experience with EC2, S3, and IAM. Explored cloud deployment models."
    },
    {
      role: "Python Full Stack Trainee",
      company: "CodeWorks Edutech",
      date: "Jan - Mar 2024",
      desc: "Built end-to-end applications focusing on backend logic and database management."
    }
  ];

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs.sendForm('service_zrxx5oo', 'template_rlwkz9d', form.current, 'WpWCwDG_40wE3GDRf')
      .then((result) => {
          alert(`Success! Appointment request sent to ${personalInfo.contact.email}`);
          setIsModalOpen(false);
          e.target.reset();
      }, (error) => {
          alert("Failed to send message.");
      });
  };

  return (
    <div className="bg-primary min-h-screen font-sans text-slate-200 selection:bg-accent selection:text-primary relative overflow-x-hidden">
      
      {/* --- SCROLL PROGRESS BAR --- */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-secondary origin-left z-50"
        style={{ scaleX }}
      />

      {/* --- NAVBAR --- */}
      <nav className="fixed w-full z-40 bg-primary/90 backdrop-blur-sm border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }} 
            animate={{ opacity: 1, x: 0 }}
            className="text-lg md:text-xl font-bold bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent tracking-wide"
          >
            SHAIK BABAPEER.
          </motion.h1>
          <div className="flex gap-6 text-sm font-medium items-center">
            {['About', 'Skills', 'Projects', 'Experience'].map((item) => (
              <Link key={item} to={item.toLowerCase()} smooth={true} className="cursor-pointer hover:text-accent transition-colors hidden md:block">
                {item}
              </Link>
            ))}
            <button onClick={() => setIsModalOpen(true)} className="text-primary bg-accent font-bold px-4 py-2 rounded hover:bg-white hover:scale-105 transition-all shadow-lg shadow-accent/20">
              Contact Me
            </button>
          </div>
        </div>
      </nav>

      {/* --- CONTACT MODAL --- */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 50 }} 
              animate={{ scale: 1, y: 0 }} 
              exit={{ scale: 0.9, y: 50 }}
              className="bg-slate-900 border border-slate-700 p-8 rounded-2xl w-full max-w-md relative shadow-2xl"
            >
              <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white"><FaTimes size={24} /></button>
              <h2 className="text-2xl font-bold mb-2 text-white">Book an Appointment</h2>
              <p className="text-slate-400 mb-6 text-sm">Notify me at <span className="text-accent">{personalInfo.contact.email}</span></p>
              <form ref={form} onSubmit={sendEmail} className="space-y-4">
                <div><label className="block text-xs font-bold text-slate-500 uppercase mb-1">Your Name</label><input type="text" name="user_name" required className="w-full bg-slate-800 border border-slate-700 rounded p-3 text-white focus:border-accent outline-none" /></div>
                <div><label className="block text-xs font-bold text-slate-500 uppercase mb-1">Your Email</label><input type="email" name="user_email" required className="w-full bg-slate-800 border border-slate-700 rounded p-3 text-white focus:border-accent outline-none" /></div>
                <div><label className="block text-xs font-bold text-slate-500 uppercase mb-1">Date</label><div className="relative"><FaCalendarAlt className="absolute left-3 top-3.5 text-slate-500"/><input type="datetime-local" name="appointment_time" required className="w-full bg-slate-800 border border-slate-700 rounded p-3 pl-10 text-white focus:border-accent outline-none calendar-picker" /></div></div>
                <div><label className="block text-xs font-bold text-slate-500 uppercase mb-1">Message</label><textarea name="message" rows="3" className="w-full bg-slate-800 border border-slate-700 rounded p-3 text-white focus:border-accent outline-none"></textarea></div>
                <button type="submit" className="w-full bg-gradient-to-r from-accent to-secondary text-white font-bold py-3 rounded-lg hover:opacity-90 transition-opacity">Confirm Appointment</button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- HERO SECTION --- */}
      <section id="about" className="min-h-screen flex items-center justify-center pt-16 relative">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12 z-10">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-1 text-center md:text-left"
          >
            <h2 className="text-accent text-lg mb-4 font-mono">Hi, I am</h2>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white leading-tight">
              {personalInfo.name}
            </h1>
            
            {/* --- TYPEWRITER EFFECT --- */}
            <div className="text-2xl md:text-3xl text-slate-400 mb-8 h-12">
              <TypeAnimation
                sequence={[
                  'Java Full Stack Developer',
                  1000,
                  'MERN Stack Developer',
                  1000,
                  'Cloud Enthusiast (AWS/OCI)',
                  1000,
                  'Best Chess Player',
                  1000
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-slate-300 font-bold"
              />
            </div>

            <p className="text-slate-400 mb-10 leading-relaxed max-w-lg mx-auto md:mx-0">
              Dedicated MCA student building scalable applications and innovative Cloud Computing systems. 
              Passionate about solving real-world problems with code.
            </p>
            
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-6 text-2xl mb-10">
              <a href={`https://${personalInfo.contact.github}`} target="_blank" rel="noreferrer" className="hover:text-accent transition-transform hover:-translate-y-1"><FaGithub /></a>
              <a href={personalInfo.contact.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent transition-transform hover:-translate-y-1"><FaLinkedin /></a>
              <a href={`mailto:${personalInfo.contact.email}`} className="flex items-center gap-2 hover:text-accent transition-transform hover:-translate-y-1 text-base border border-slate-700 px-4 py-2 rounded-full bg-slate-800/50">
                <FaEnvelope className="text-xl" /> <span>{personalInfo.contact.email}</span>
              </a>
            </div>

            <div className="flex justify-center md:justify-start gap-4">
               <a href="/Babapeer-Resume.pdf" download className="px-8 py-3 rounded-full bg-gradient-to-r from-accent to-secondary text-white font-bold shadow-lg shadow-accent/20 hover:shadow-accent/40 transition-all">
                 Download Resume
               </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex-1 flex justify-center relative"
          >
             <div className="absolute inset-0 bg-gradient-to-r from-accent to-secondary blur-[100px] opacity-20 rounded-full animate-pulse"></div>
             <img 
               src={profilePic} 
               alt="Shaik Babapeer" 
               className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-4 border-slate-800 shadow-2xl shadow-accent/20 relative z-10"
             />
          </motion.div>
        </div>

        {/* --- BOUNCING SCROLL INDICATOR --- */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-accent text-2xl"
        >
          <FaArrowDown />
        </motion.div>
      </section>

      {/* --- SKILLS SECTION --- */}
      <section id="skills" className="py-20 bg-slate-900/50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center"><span className="border-b-4 border-accent">Tech Stack</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {skills.map((skill, index) => (
              <motion.div key={index} whileHover={{ scale: 1.1, rotate: 2 }} className="p-6 bg-slate-800 rounded-xl border border-slate-700 hover:border-accent transition-all hover:shadow-xl hover:shadow-accent/10">
                <div className="text-4xl text-accent mb-4">{skill.icon}</div>
                <h3 className="text-xl font-bold mb-2">{skill.name}</h3>
                <p className="text-slate-400">{skill.level}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {["JavaScript", "Java", "HTML/CSS", "Bootstrap", "React.js", "Node.js", "Express", "MongoDB", "AWS Core", "Oracle Cloud (OCI)", "MySQL"].map((tech) => (
              <span key={tech} className="px-4 py-2 bg-slate-800 rounded-full text-sm font-mono text-accent">{tech}</span>
            ))}
          </div>
        </div>
      </section>

      {/* --- PROJECTS SECTION --- */}
      <section id="projects" className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div key={index} initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} whileHover={{ y: -10 }} className="group relative bg-slate-800 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-accent/10 transition-all flex flex-col h-full">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-secondary"></div>
                <div className="p-8 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold group-hover:text-accent transition-colors">{project.title}</h3>
                    {project.link && (<a href={project.link} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-accent text-xl"><FaExternalLinkAlt /></a>)}
                  </div>
                  <p className="text-slate-400 mb-6 flex-grow">{project.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-6">{project.tags.map(tag => (<span key={tag} className="text-xs font-bold px-2 py-1 bg-slate-900 text-slate-300 rounded">{tag}</span>))}</div>
                  {project.link && (<a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-slate-700 hover:bg-accent hover:text-primary transition-all font-bold">View Live Project <FaExternalLinkAlt className="text-sm" /></a>)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- EXPERIENCE --- */}
      <section id="experience" className="py-20 bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Experience & Education</h2>
          <div className="space-y-8 relative border-l-2 border-slate-700 ml-4 pl-8 pb-4">
            {experience.map((exp, index) => (
              <div key={index} className="relative">
                <span className="absolute -left-[41px] top-0 h-5 w-5 rounded-full bg-accent border-4 border-slate-900"></span>
                <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                <h4 className="text-accent mb-2">{exp.company} <span className="text-slate-500 text-sm">| {exp.date}</span></h4>
                <p className="text-slate-400">{exp.desc}</p>
              </div>
            ))}
             <div className="relative pt-8">
                <span className="absolute -left-[41px] top-8 h-5 w-5 rounded-full bg-secondary border-4 border-slate-900"></span>
                <h3 className="text-xl font-bold text-white">Master of Computer Applications (MCA)</h3>
                <h4 className="text-secondary mb-2">MITS, Madanapalle <span className="text-slate-500 text-sm">| 2024-2026</span></h4>
             </div>
          </div>
        </div>
      </section>

      {/* --- INTERESTS --- */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold mb-8">Achievements & Interests</h2>
            <div className="flex flex-wrap justify-center gap-8">
                <motion.div whileHover={{ scale: 1.05 }} className="p-6 bg-slate-800 rounded-lg flex items-center gap-4 border border-transparent hover:border-secondary transition-colors">
                    <FaChessKnight className="text-3xl text-secondary" />
                    <div className="text-left"><h4 className="font-bold">Best Chess Player</h4><p className="text-xs text-slate-400">Strategic Thinker</p></div>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} className="p-6 bg-slate-800 rounded-lg flex items-center gap-4 border border-transparent hover:border-secondary transition-colors">
                    <FaCloud className="text-3xl text-secondary" />
                    <div className="text-left"><h4 className="font-bold">OCI 2025 Certified</h4><p className="text-xs text-slate-400">Developer Professional</p></div>
                </motion.div>
            </div>
        </div>
      </section>

      <footer className="py-8 text-center text-slate-500 text-sm border-t border-slate-800"><p>© {new Date().getFullYear()} Shaik Babapeer. Built with React & Tailwind.</p></footer>
    </div>
  );
};

export default App;