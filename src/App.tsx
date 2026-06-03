/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  User, 
  Code2, 
  Palette, 
  ExternalLink, 
  Github, 
  Mail, 
  Cpu, 
  Terminal, 
  ArrowUpRight,
  Globe,
  Music,
  Zap,
  Coffee,
  Heart,
  Linkedin,
  Instagram,
  X
} from 'lucide-react';
import { useState, useRef } from 'react';

const projects = [
  {
    id: 1,
    title: 'Tourism Recommendation System',
    description: 'An AI-driven platform that provides personalized travel itineraries and destination suggestions based on user preferences and seasonal trends.',
    longDescription: 'Developed a sophisticated recommendation engine that analyzes user interests and historical data to suggest optimal travel destinations. The system includes real-time weather integration, budget optimization, and a seamless itinerary builder.',
    challenge: 'Travelers often face "choice paralysis" when planning trips. Traditional systems provide static lists rather than personalized journeys.',
    solution: 'Implemented a collaborative filtering algorithm combined with user-centric UX patterns to guide travelers through a personalized discovery phase.',
    tech: ['React', 'Node.js', 'NLP', 'UX Research'],
    icon: <Globe className="w-8 h-8 text-indigo-400" />,
    gradient: 'from-indigo-600/20 to-blue-400/10',
    border: 'border-white/5',
    liveLink: 'https://github.com/Rishirajsaini-86/tourism_recommendation_system'
  },
  {
    id: 2,
    title: 'Spotify Clone',
    description: 'A pixel-perfect recreation of the Spotify interface focused on system design, micro-interactions, and responsive layout fidelity.',
    longDescription: 'This project serves as a masterclass in frontend architecture. It replicates complex UI components like the web player, sidebar navigation, and dynamic playlist views while maintaining high performance.',
    challenge: 'Replicating a world-class interface requires deep understanding of flexbox/grid layout and high-frequency state management (like audio playback).',
    solution: 'Built a modular component library using Tailwind CSS and managed playback states through streamlined event listeners and custom hooks.',
    tech: ['HTML5', 'Tailwind', 'JavaScript', 'Design Systems'],
    icon: <Music className="w-8 h-8 text-cyan-400" />,
    gradient: 'from-cyan-600/20 to-indigo-400/10',
    border: 'border-white/5',
    liveLink: 'https://github.com/Rishirajsaini-86/spotify-work'
  },
  {
    id: 3,
    title: 'Guessing Number Game',
    description: 'A logic-based game developed in both Java and C++ exploring algorithmic efficiency and interactive console environments.',
    longDescription: 'A classic game built to demonstrate proficiency in core object-oriented principles across multiple languages. Features Include score tracking and difficulty scaling.',
    challenge: 'Ensuring consistent logic and input validation across two fundamentally different compilers and execution environments.',
    solution: 'Architected the game loop using shared logical patterns, emphasizing robust error handling for user inputs in both command-line interfaces.',
    tech: ['Java', 'C++', 'Algorithms'],
    icon: <Terminal className="w-8 h-8 text-orange-400" />,
    gradient: 'from-orange-600/20 to-yellow-400/10',
    border: 'border-white/5',
    liveLink: 'https://github.com/Rishirajsaini-86/guessing-number-java'
  },
  {
    id: 4,
    title: 'Library Management System',
    description: 'A robust system for handling book inventories, memberships, and transaction logs using advanced C++ data structures.',
    longDescription: 'A high-performance backend system designed to handle large-scale data entries using binary search trees and linked lists for optimal retrieval times.',
    challenge: 'Managing relationships between books, members, and due dates without a traditional database, relying instead on local persistence.',
    solution: 'Designed custom file-handling protocols and pointer-based data structures to ensure O(log n) search performance for thousands of records.',
    tech: ['C++', 'Data Structures', 'OOP'],
    icon: <Cpu className="w-8 h-8 text-purple-400" />,
    gradient: 'from-purple-600/20 to-pink-400/10',
    border: 'border-white/5',
    liveLink: 'https://github.com/Rishirajsaini-86/Library_management_System_Database'
  }
];

const skills = [
  { name: 'UX Design', level: 90, icon: <Palette className="w-5 h-5 text-indigo-400" /> },
  { name: 'AI Tools', level: 85, icon: <Cpu className="w-5 h-5 text-cyan-400" /> },
  { name: 'Java', level: 80, icon: <Code2 className="w-5 h-5 text-blue-400" /> },
  { name: 'C / C++', level: 75, icon: <Terminal className="w-5 h-5 text-slate-400" /> },
  { name: 'Problem Solving', level: 95, icon: <Zap className="w-5 h-5 text-yellow-400" /> }
];

const navLinks = [
  { name: 'Work', href: '#work' },
  { name: 'About', href: '#philosophy' },
  { name: 'Contact', href: '#contact' }
];

export default function App() {
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);
  const textX = useTransform(scrollYProgress, [0, 0.2], [0, 100]);
  const textXReverse = useTransform(scrollYProgress, [0, 0.2], [0, -100]);

  return (
    <div ref={containerRef} className="relative min-h-screen selection:bg-indigo-500 selection:text-white">
      {/* Background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-indigo-600/20 rounded-full blur-[160px] animate-pulse" />
        <div className="absolute bottom-[0%] right-[-10%] w-[50%] h-[50%] bg-violet-600/10 rounded-full blur-[140px]" />
      </div>

      {/* Grid Overlay */}
      <div className="fixed inset-0 z-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, #ffffff15 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      {/* Navigation */}
      <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] w-[95%] max-w-2xl px-6 py-4 flex justify-between items-center bg-slate-900/40 backdrop-blur-2xl border border-white/5 rounded-2xl shadow-2xl">
        <div className="text-xl font-black italic tracking-tighter hover:text-indigo-400 transition-colors cursor-pointer group">
          RS<span className="text-indigo-500">.</span>
        </div>
        <div className="hidden md:flex gap-8">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className="text-[11px] uppercase tracking-[0.2em] font-bold text-slate-400 hover:text-white transition-all relative group">
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-indigo-500 transition-all group-hover:w-full" />
            </a>
          ))}
        </div>
        <button className="px-5 py-2.5 bg-white text-black text-[11px] font-bold uppercase tracking-widest rounded-lg hover:bg-indigo-500 hover:text-white transition-all shadow-xl">
          Resume
        </button>
      </nav>

      <main className="relative z-10 px-6 max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col justify-center items-center pt-24 text-center">
          <motion.div style={{ opacity, scale }}>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 bg-indigo-500/5 border border-indigo-500/10 rounded-full mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-indigo-300">UX / PRODUCT DESIGNER</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-[11vw] md:text-[8.5rem] font-black font-headline leading-[0.85] tracking-tighter mb-8 uppercase overflow-hidden"
            >
              <motion.span style={{ x: textXReverse }} className="block text-white">Rishiraj</motion.span>
              <motion.span style={{ x: textX }} className="block text-transparent bg-clip-text bg-gradient-to-br from-indigo-400 via-blue-500 to-indigo-200 italic">Saini</motion.span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed mb-12"
            >
              B.Tech student bridging the gap between <span className="text-white">complex logic</span> and <span className="text-white italic">human intuition</span>. Solving problems through code and craft.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-5 justify-center"
            >
              <a href="#work" className="group px-8 py-4 bg-white text-black rounded-xl font-black text-sm uppercase tracking-widest flex items-center gap-3 hover:bg-indigo-600 hover:text-white transition-all shadow-2xl">
                Explore Work <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
              </a>
              <div className="flex gap-3">
                <a href="https://github.com/Rishirajsaini-86" target="_blank" rel="noreferrer" className="p-4 bg-white/[0.02] border border-white/5 rounded-xl hover:bg-white/5 transition-all flex items-center justify-center">
                  <Github className="w-6 h-6" />
                </a>
                <a href="https://www.linkedin.com/in/rishiraj-saini-92b760378" target="_blank" rel="noreferrer" className="p-4 bg-white/[0.02] border border-white/5 rounded-xl hover:bg-white/5 transition-all flex items-center justify-center">
                  <Linkedin className="w-6 h-6" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* Selected Work */}
        <section id="work" className="py-32">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
            <div className="max-w-xl">
              <span className="text-indigo-400 font-bold text-xs tracking-[0.3em] uppercase mb-4 block">Portfolio</span>
              <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6 underline decoration-indigo-500/30 underline-offset-8">Selected Case Studies</h2>
            </div>
            <p className="text-slate-400 text-sm font-light max-w-xs leading-relaxed italic">
              From full-stack systems to clean UI recreations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: false, amount: 0.1 }}
                transition={{ duration: 0.7, delay: index * 0.1, ease: 'easeOut' }}
                className="group"
              >
                <div className={`p-0.5 bg-gradient-to-br ${project.border} rounded-3xl transition-all duration-700 group-hover:scale-[1.01] overflow-hidden`}>
                  <div className={`relative bg-slate-900/30 backdrop-blur-3xl h-full p-10 rounded-[1.7rem] flex flex-col justify-between overflow-hidden min-h-[450px]`}>
                    <div className={`absolute top-0 right-0 w-80 h-80 bg-gradient-to-br ${project.gradient} blur-[100px] -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-1000`} />
                    
                    <div className="relative z-10 flex flex-col gap-8">
                      <div className="flex justify-between items-start">
                        <div className="p-5 bg-white/[0.02] border border-white/5 rounded-2xl shadow-xl transition-transform group-hover:scale-110">
                          {project.icon}
                        </div>
                        <div className="flex flex-wrap justify-end gap-2 max-w-[150px]">
                           {project.tech.map(t => (
                             <span key={t} className="px-3 py-1 bg-white/[0.05] border border-white/5 rounded text-[9px] font-bold text-slate-500 tracking-widest uppercase">
                               {t}
                             </span>
                           ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-3xl font-black mb-4 tracking-tight group-hover:text-white transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-slate-400 text-base font-light leading-relaxed max-w-md">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    <div className="relative z-10 flex gap-4 mt-10">
                      <button 
                        onClick={() => setSelectedProject(project)}
                        className="flex-1 py-4 bg-white/[0.02] border border-white/5 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all"
                      >
                        View Details
                      </button>
                      <button className="w-14 h-14 flex items-center justify-center bg-white/[0.02] border border-white/5 rounded-xl hover:bg-indigo-600 transition-all">
                        <ExternalLink className="w-5 h-5 text-slate-400 group-hover:text-white" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Project Details Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[1000] flex items-center justify-center p-6 bg-[#020617]/90 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ y: 50, opacity: 0, scale: 0.95 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: 50, opacity: 0, scale: 0.95 }}
                className="w-full max-w-4xl bg-slate-900 border border-white/10 rounded-[3rem] overflow-hidden shadow-3xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                <div className={`absolute top-0 left-0 w-full h-[5px] bg-gradient-to-r ${selectedProject.gradient}`} />
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-8 right-8 p-3 bg-white/5 hover:bg-white/10 rounded-full transition-colors group z-10"
                >
                  <X className="w-6 h-6 text-white/50 group-hover:text-white" />
                </button>

                <div className="p-12 md:p-16 grid md:grid-cols-2 gap-16 overflow-y-auto max-h-[90vh]">
                  <div className="space-y-8">
                    <div className="p-6 bg-white/5 border border-white/10 rounded-3xl w-20 flex items-center justify-center shadow-2xl">
                      {selectedProject.icon}
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight">{selectedProject.title}</h2>
                    <div className="flex flex-wrap gap-2">
                       {selectedProject.tech.map(t => (
                         <span key={t} className="px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-xs font-bold text-indigo-400 tracking-wider">
                           {t}
                         </span>
                       ))}
                    </div>
                    <p className="text-slate-400 text-lg font-light leading-relaxed">
                      {selectedProject.longDescription}
                    </p>
                  </div>

                  <div className="space-y-12">
                    <div className="space-y-4">
                      <h4 className="text-indigo-400 font-bold uppercase tracking-widest text-xs">The Challenge</h4>
                      <p className="text-slate-200 font-light italic leading-relaxed text-sm">
                        "{selectedProject.challenge}"
                      </p>
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-cyan-400 font-bold uppercase tracking-widest text-xs">The Solution</h4>
                      <p className="text-slate-200 font-light leading-relaxed text-sm">
                        {selectedProject.solution}
                      </p>
                    </div>
                    <a 
                      href={selectedProject.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="block w-full py-5 bg-white text-black rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-indigo-600 hover:text-white transition-all shadow-xl text-center"
                    >
                      Visit Project Site
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Philosophy Area */}
        <section id="philosophy" className="py-32">
          {/* Tech Marquee */}
          <div className="mb-12 overflow-hidden py-10 border-y border-white/5 relative bg-white/[0.02]">
            <motion.div 
              animate={{ x: [0, -1200] }}
              transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
              className="flex gap-32 whitespace-nowrap items-center text-3xl md:text-5xl font-black italic opacity-20 select-none"
            >
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="flex gap-32 uppercase tracking-tighter text-indigo-200">
                  <span>UX Design</span>
                  <span>Computer Science</span>
                  <span>Java Systems</span>
                  <span>Problem Solving</span>
                  <span>AI Tools</span>
                  <span>Pixel Perfect</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* New Language Strip */}
          <div className="mb-24 overflow-hidden py-8 border-b border-white/5 relative bg-indigo-500/[0.01]">
            <motion.div 
              animate={{ x: [-1200, 0] }}
              transition={{ repeat: Infinity, duration: 45, ease: 'linear' }}
              className="flex gap-24 whitespace-nowrap items-center text-xl md:text-2xl font-bold select-none opacity-40 shadow-inner"
            >
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="flex gap-24 items-center text-slate-400">
                  <div className="flex items-center gap-3"><Code2 className="w-6 h-6 text-orange-400" /> Java</div>
                  <div className="flex items-center gap-3"><Terminal className="w-6 h-6 text-blue-400" /> C++</div>
                  <div className="flex items-center gap-3"><Globe className="w-6 h-6 text-orange-500" /> HTML</div>
                  <div className="flex items-center gap-3"><Palette className="w-6 h-6 text-blue-500" /> CSS</div>
                  <div className="flex items-center gap-3"><Zap className="w-6 h-6 text-yellow-400" /> JavaScript</div>
                  <div className="flex items-center gap-3"><Cpu className="w-6 h-6 text-cyan-400" /> AI Tools</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="p-10 md:p-20 bg-white/[0.01] backdrop-blur-3xl border border-white/5 rounded-[3rem] relative overflow-hidden group shadow-2xl"
          >
            <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-indigo-600/10 rounded-full blur-[100px] transition-transform duration-1000 group-hover:scale-150" />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
              <div className="space-y-10">
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight italic">
                  Solving<br /><span className="text-indigo-500">Frictions</span><br />through Craft.
                </h2>
                <p className="text-lg text-slate-400 leading-relaxed font-light italic max-w-sm">
                  "I identify real-life problems generated by technical complexity and dissolve them through empathetic UX Design."
                </p>
                <div className="flex gap-10">
                   {['Research', 'Design', 'Build'].map((step, i) => (
                     <div key={step} className="group">
                       <div className="text-3xl font-black mb-1 group-hover:text-indigo-400 transition-colors">0{i+1}</div>
                       <div className="text-[9px] uppercase tracking-widest text-slate-500 font-bold">{step}</div>
                     </div>
                   ))}
                </div>
              </div>

              <div className="space-y-8">
                {skills.map((skill, index) => (
                  <div key={skill.name} className="space-y-3">
                    <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-slate-300">
                       <div className="flex items-center gap-3">
                         {skill.icon}
                         <span>{skill.name}</span>
                       </div>
                       <span className="text-indigo-400 font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-white/[0.02] rounded-full overflow-hidden border border-white/5">
                       <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, ease: 'easeOut', delay: index * 0.1 }}
                          className="h-full bg-gradient-to-r from-indigo-500 to-blue-400 rounded-full" 
                       />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* Connect Section */}
        <section id="contact" className="py-32 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: 'spring', damping: 20 }}
            className="space-y-12"
          >
            <div className="space-y-4">
              <h3 className="text-3xl md:text-6xl font-black tracking-tight">Let's connect.</h3>
              <p className="text-slate-400 max-w-md mx-auto italic">Building systems with passion and precision.</p>
            </div>

            <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
              <a 
                href="mailto:rishirajsaini26@gmail.com" 
                className="group px-10 py-5 bg-white text-black rounded-xl font-black text-lg hover:bg-indigo-600 hover:text-white transition-all shadow-3xl flex items-center gap-3"
              >
                <Mail className="w-6 h-6 group-hover:scale-110 transition-transform" />
                rishirajsaini26@gmail.com
              </a>
              <div className="flex gap-4">
                <a href="https://github.com/Rishirajsaini-86" target="_blank" rel="noreferrer" className="p-5 bg-white/[0.02] border border-white/5 rounded-full hover:bg-slate-500/10 transition-all hover:scale-110">
                  <Github className="w-6 h-6" />
                </a>
                <a href="https://www.instagram.com/rishirajsaini86" target="_blank" rel="noreferrer" className="p-5 bg-white/[0.02] border border-white/5 rounded-full hover:bg-slate-500/10 transition-all hover:scale-110">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="https://www.linkedin.com/in/rishiraj-saini-92b760378" target="_blank" rel="noreferrer" className="p-5 bg-white/[0.02] border border-white/5 rounded-full hover:bg-indigo-500/10 transition-all hover:scale-110">
                  <Linkedin className="w-6 h-6" />
                </a>
              </div>
            </div>
          </motion.div>
        </section>

        <footer className="py-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 opacity-30">
           <div className="flex items-center gap-3">
             <Heart className="w-4 h-4 text-indigo-500 animate-pulse" />
             <span className="text-[10px] uppercase font-bold tracking-widest italic">Rishiraj Saini Portfolio / 2024</span>
           </div>
           
           <div className="flex gap-8 font-bold text-[10px] uppercase tracking-widest">
             <span className="flex items-center gap-2">
               <Coffee className="w-4 h-4" /> B.Tech CSE
             </span>
             <span>Based in India</span>
           </div>
        </footer>
      </main>

      {/* Floating Action Button */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-10 right-10 z-[100] p-5 bg-slate-900/60 backdrop-blur-3xl border border-white/10 rounded-2xl shadow-3xl hover:bg-indigo-600 transition-all group"
      >
        <ArrowUpRight className="w-6 h-6 rotate-[-45deg] group-hover:rotate-0 transition-transform text-white" />
      </motion.button>
    </div>
  );
}
