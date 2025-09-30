/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useEffect, useState, useRef } from 'react';
import ReactDOM from 'react-dom/client';
// FIX: Import `Variants` type from framer-motion to correctly type animation objects.
import { motion, useInView, Variants } from 'framer-motion';
import Lenis from 'lenis';

// --- Animation Variants ---
// FIX: Explicitly type `fadeIn` with `Variants` to fix type inference issues with the `ease` property.
const fadeIn: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// --- Dummy Data ---
const portfolioData = {
  name: "Sharanya Busetty",
  title: "First Year Student at Scaler School of technology",
  about: "I'm a passionate student with a knack for creating beautiful, functional, and user-centered digital experiences. With a deep understanding of modern web technologies and a keen eye for design, I build products that are both powerful and delightful to use.",
  skills: ["React", "TypeScript", "Next.js", "Gemini API", "UI/UX Design", "Framer Motion", "Tailwind CSS"],
  projects: [
    {
      title: "AI-Powered Content Platform",
      description: "A dynamic platform that leverages the Gemini API to generate, summarize, and categorize articles in real-time.",
      tags: ["React", "Gemini API", "Node.js", "Firebase"],
      liveUrl: "#",
      sourceUrl: "#",
    },
    {
      title: "Interactive Data Visualization",
      description: "A sleek dashboard for visualizing complex datasets, featuring smooth animations and a highly intuitive user interface.",
      tags: ["D3.js", "React", "Framer Motion", "Styled Components"],
      liveUrl: "#",
      sourceUrl: "#",
    },
    {
      title: "E-commerce Storefront",
      description: "A modern, responsive e-commerce site with a focus on seamless user experience and performance.",
      tags: ["Next.js", "Stripe", "GraphQL", "Vercel"],
      liveUrl: "#",
      sourceUrl: "#",
    }
  ],
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  }
};


// --- Components ---

const AnimatedSection = ({ children, className = '', id }: { children: React.ReactNode, className?: string, id?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.section
      id={id}
      ref={ref}
      className={`py-24 px-4 md:px-8 max-w-5xl mx-auto ${className}`}
      initial="initial"
      animate={isInView ? "animate" : "initial"}
      variants={staggerContainer}
    >
      {children}
    </motion.section>
  );
};

const Header = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.header 
            className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className={`transition-all duration-300 ${scrolled ? 'mt-3 mx-4' : 'mt-0 mx-0'}`}>
            <nav className={`flex justify-center items-center gap-6 max-w-2xl mx-auto p-3 bg-white/5 border border-white/10 backdrop-blur-md transition-all duration-300 ${scrolled ? 'rounded-full' : 'rounded-none'}`}>
                <a href="#about" className="text-zinc-300 hover:text-white transition-colors">About</a>
                <a href="#projects" className="text-zinc-300 hover:text-white transition-colors">Projects</a>
                <a href="#contact" className="text-zinc-300 hover:text-white transition-colors">Contact</a>
            </nav>
          </div>
        </motion.header>
    );
};


const Hero = () => (
  <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 relative overflow-hidden">
    <div className="absolute inset-0 w-full h-full animated-gradient -z-10"></div>
    <motion.h1 
      className="text-5xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-300"
      variants={fadeIn}
    >
      {portfolioData.name}
    </motion.h1>
    <motion.p className="text-xl md:text-2xl text-zinc-300 max-w-3xl mb-8" variants={fadeIn}>
      {portfolioData.title}
    </motion.p>
    <motion.a 
        href="#projects"
        className="bg-teal-500 text-white font-bold py-3 px-8 rounded-full hover:bg-teal-600 transition-colors duration-300"
        variants={fadeIn}
    >
        View My Work
    </motion.a>
  </section>
);

const About = () => (
  <AnimatedSection id="about">
    <motion.h2 className="text-4xl font-bold mb-12 text-center" variants={fadeIn}>About Me</motion.h2>
    <div className="grid md:grid-cols-3 gap-12 items-center">
        <motion.div className="md:col-span-1" variants={fadeIn}>
            <div className="w-full aspect-square bg-zinc-800 rounded-lg flex items-center justify-center border border-zinc-700 p-2">
               <img 
  src="YOUR_IMAGE_URL_HERE" 
  alt="A photo of Sharanya Busetty" 
  className="w-full h-full object-cover rounded-md" 
/>
            </div>
        </motion.div>
        <motion.div className="md:col-span-2 space-y-8" variants={staggerContainer}>
            <motion.p className="text-zinc-300 text-lg" variants={fadeIn}>
              {portfolioData.about}
            </motion.p>
            <motion.div className="flex flex-wrap justify-start gap-3" variants={staggerContainer}>
              {portfolioData.skills.map(skill => (
                <motion.span 
                  key={skill} 
                  className="bg-zinc-800 border border-zinc-700 text-teal-300 text-sm font-medium px-4 py-2 rounded-full"
                  variants={fadeIn}
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
        </motion.div>
    </div>
  </AnimatedSection>
);

const Projects = () => (
  <AnimatedSection id="projects">
    <motion.h2 className="text-4xl font-bold mb-12 text-center" variants={fadeIn}>My Work</motion.h2>
    <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" variants={staggerContainer}>
      {portfolioData.projects.map((project, i) => (
        <motion.div 
          key={i} 
          className="bg-zinc-800/50 border border-zinc-700 rounded-lg p-6 flex flex-col group hover:border-teal-400 hover:bg-zinc-800 transition-all duration-300"
          variants={fadeIn}
        >
          <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
          <p className="text-zinc-400 mb-4 flex-grow">{project.description}</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map(tag => (
              <span key={tag} className="bg-zinc-700 text-zinc-300 text-xs font-medium px-2.5 py-1 rounded-md">{tag}</span>
            ))}
          </div>
          <div className="flex items-center gap-6 mt-auto">
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-teal-300 hover:text-teal-200 transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" /></svg>
                Live Demo
            </a>
            <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" /></svg>
                Source Code
            </a>
          </div>
        </motion.div>
      ))}
    </motion.div>
  </AnimatedSection>
);

const Contact = () => (
  <AnimatedSection id="contact">
    <motion.h2 className="text-4xl font-bold mb-8 text-center" variants={fadeIn}>Get In Touch</motion.h2>
    <motion.p className="text-zinc-300 text-lg text-center max-w-2xl mx-auto mb-10" variants={fadeIn}>
        I'm currently open to new opportunities and collaborations. Feel free to send me a message or connect with me on social media!
    </motion.p>
    <motion.form 
        className="max-w-xl mx-auto space-y-4" 
        variants={staggerContainer} 
        onSubmit={(e) => e.preventDefault()}
    >
      <motion.input 
        type="text" 
        placeholder="Your Name" 
        className="w-full p-3 bg-zinc-800 border border-zinc-700 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
        variants={fadeIn}
        aria-label="Your Name"
      />
      <motion.input 
        type="email" 
        placeholder="Your Email" 
        className="w-full p-3 bg-zinc-800 border border-zinc-700 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
        variants={fadeIn}
        aria-label="Your Email"
      />
      <motion.textarea 
        placeholder="Your Message" 
        rows={5}
        className="w-full p-3 bg-zinc-800 border border-zinc-700 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
        variants={fadeIn}
        aria-label="Your Message"
      />
      <motion.button 
        type="submit" 
        className="w-full p-3 bg-teal-500 text-white font-bold rounded-md hover:bg-teal-600 transition-colors duration-300"
        variants={fadeIn}
      >
        Send Message
      </motion.button>
    </motion.form>
    <motion.div className="flex justify-center gap-6 mt-12" variants={fadeIn}>
        <a href={portfolioData.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-zinc-400 hover:text-white transition-colors">
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.91 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
        </a>
        <a href={portfolioData.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-zinc-400 hover:text-white transition-colors">
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
        </a>
    </motion.div>
  </AnimatedSection>
);


function App() {
  // Setup Lenis for smooth scrolling
  useEffect(() => {
    const lenis = new Lenis();
    
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<React.StrictMode><App /></React.StrictMode>);
