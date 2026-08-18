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
  X,
  Database,
  FileSpreadsheet,
  BarChart3,
  Brain,
  Sparkles,
  MapPin,
  CheckCircle2,
  Car
} from 'lucide-react';
import { useState, useRef } from 'react';
import profileImg from './assets/profile.jpg';
import heroCutoutImg from './assets/hero-cutout.png';

const projects = [
  {
    id: 1,
    title: 'Car Price Prediction Model',
    description: 'A Machine Learning regression system that predicts accurate market resale prices of vehicles based on mileage, brand, fuel type, transmission, and age.',
    longDescription: 'Developed an end-to-end Machine Learning pipeline utilizing supervised regression techniques to predict used automobile valuations. Features comprehensive Exploratory Data Analysis (EDA), categorical encoding, feature scaling, and model benchmarking (Linear Regression, Random Forest, XGBoost) to deliver accurate valuations.',
    challenge: 'Automotive market prices fluctuate dynamically based on multi-variate non-linear factors like brand depreciation, fuel efficiency, mileage, and transmission type.',
    solution: 'Engineered robust feature pipelines, handled categorical encoding, and optimized hyperparameters with Scikit-Learn to minimize Root Mean Squared Error (RMSE).',
    tech: ['Machine Learning', 'Python', 'Scikit-Learn', 'Pandas', 'XGBoost'],
    icon: <Car className="w-8 h-8 text-emerald-400" />,
    gradient: 'from-emerald-600/20 to-teal-400/10',
    border: 'border-white/5',
    liveLink: 'https://github.com/Rishirajsaini-86'
  },
  {
    id: 2,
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
    id: 3,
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
  },
  {
    id: 5,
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
  }
];

const skills = [
  { name: 'UX Design', level: 90, icon: <Palette className="w-5 h-5 text-indigo-400" /> },
  { name: 'SQL', level: 85, icon: <Database className="w-5 h-5 text-emerald-400" /> },
  { name: 'Power BI', level: 80, icon: <BarChart3 className="w-5 h-5 text-amber-400" /> },
  { name: 'MS Excel', level: 85, icon: <FileSpreadsheet className="w-5 h-5 text-green-400" /> },
  { name: 'Machine Learning (ML)', level: 80, icon: <Brain className="w-5 h-5 text-pink-400" /> },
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

const firstNameChars = 'Rishiraj'.split('');
const lastNameChars = 'Saini'.split('');

const titleContainerVariants = {
  hidden: { opacity: 0 },
  visible: (customDelay = 0) => ({
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.1 + customDelay,
    },
  }),
};

const letterAnimVariants = {
  hidden: {
    opacity: 0,
    y: 75,
    rotateX: -70,
    scale: 0.85,
    filter: 'blur(8px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      type: 'spring',
      damping: 14,
      stiffness: 110,
    },
  },
};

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

  // Background cutout image scroll transforms (blurs and fades as user scrolls)
  const heroImgOpacity = useTransform(scrollYProgress, [0, 0.16], [0.98, 0]);
  const heroImgScale = useTransform(scrollYProgress, [0, 0.18], [1, 1.1]);
  const heroImgY = useTransform(scrollYProgress, [0, 0.18], [0, 60]);
  const heroImgBlurRaw = useTransform(scrollYProgress, [0, 0.16], [0, 26]);
  const heroImgFilter = useTransform(heroImgBlurRaw, (v) => `blur(${v}px)`);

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
        {/* Hero Section - Executive Designer Split */}
        <section className="relative min-h-[92vh] flex items-center pt-28 pb-20 overflow-hidden">
          {/* Subtle Ambient Background Lighting */}
          <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-600/20 via-violet-600/15 to-cyan-400/15 rounded-full blur-[160px] pointer-events-none -z-10 animate-pulse" />

          <motion.div 
            style={{ opacity, scale }}
            className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center"
          >
            {/* Left Column: Headline, Bio & Actions */}
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-8">
              {/* Role & Status Pill */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-3 px-4 py-2 bg-slate-900/70 backdrop-blur-2xl border border-white/10 rounded-full shadow-xl hover:border-indigo-500/30 transition-all group"
              >
                <div className="relative w-6 h-6 rounded-full overflow-hidden border border-indigo-400/50 shadow-inner">
                  <img 
                    src={profileImg} 
                    alt="Rishiraj Saini" 
                    className="w-full h-full object-cover object-[center_12%]" 
                  />
                  <span className="absolute bottom-0 right-0 w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                </div>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-bold text-slate-200">
                  UX / PRODUCT DESIGNER & DEVELOPER
                </span>
              </motion.div>

              {/* 3D Kinetic Name Title */}
              <div className="relative select-none w-full">
                <h1 className="text-[13vw] sm:text-[11vw] md:text-[6.5rem] lg:text-[5.2rem] xl:text-[6.4rem] font-black font-headline leading-[0.88] tracking-tighter uppercase">
                  {/* First Name - Rishiraj with Metallic Sheen & Kinetic Stagger */}
                  <motion.div 
                    variants={titleContainerVariants}
                    initial="hidden"
                    animate="visible"
                    custom={0}
                    className="inline-flex justify-center lg:justify-start flex-wrap overflow-visible perspective-[1000px] gap-[0.02em]"
                  >
                    {firstNameChars.map((char, index) => (
                      <motion.span
                        key={index}
                        variants={letterAnimVariants}
                        whileHover={{ 
                          y: -16, 
                          scale: 1.22, 
                          rotateZ: index % 2 === 0 ? 8 : -8,
                          textShadow: "0 0 30px rgba(255,255,255,0.8)",
                          transition: { type: "spring", stiffness: 450, damping: 10 } 
                        }}
                        className="inline-block text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400 drop-shadow-[0_10px_25px_rgba(255,255,255,0.25)] cursor-pointer transition-transform duration-200 select-none"
                      >
                        {char}
                      </motion.span>
                    ))}
                  </motion.div>

                  {/* Last Name - Saini with Electric Gradient & Glowing Aura */}
                  <motion.div 
                    variants={titleContainerVariants}
                    initial="hidden"
                    animate="visible"
                    custom={0.25}
                    className="block mt-1 sm:mt-2 perspective-[1000px]"
                  >
                    <span className="inline-flex justify-center lg:justify-start flex-wrap italic gap-[0.02em]">
                      {lastNameChars.map((char, index) => (
                        <motion.span
                          key={index}
                          variants={letterAnimVariants}
                          whileHover={{ 
                            y: -18, 
                            scale: 1.25, 
                            rotateZ: index % 2 === 0 ? -10 : 10,
                            textShadow: "0 0 35px rgba(129,140,248,0.9)",
                            transition: { type: "spring", stiffness: 450, damping: 10 } 
                          }}
                          className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-300 drop-shadow-[0_0_35px_rgba(99,102,241,0.55)] cursor-pointer transition-transform duration-200 select-none"
                        >
                          {char}
                        </motion.span>
                      ))}
                    </span>
                  </motion.div>
                </h1>
              </div>

              {/* Bio Paragraph */}
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-base sm:text-lg md:text-xl text-slate-300 font-light leading-relaxed max-w-xl"
              >
                B.Tech student bridging the gap between <span className="text-white font-semibold">complex logic</span> and <span className="text-white italic font-semibold">human intuition</span>. Crafting intuitive UX and high-performance software systems.
              </motion.p>

              {/* Action Buttons & Links */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-4 items-center justify-center lg:justify-start pt-2"
              >
                <a href="#work" className="px-8 py-4 bg-white text-black rounded-xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-indigo-600 hover:text-white transition-all shadow-2xl group">
                  Explore Work <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                </a>
                <div className="flex gap-3 items-center">
                  <a href="https://github.com/Rishirajsaini-86" target="_blank" rel="noreferrer" className="p-4 bg-white/[0.03] border border-white/10 rounded-xl hover:bg-white/10 hover:border-white/20 transition-all flex items-center justify-center">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href="https://www.linkedin.com/in/rishiraj-saini-92b760378" target="_blank" rel="noreferrer" className="p-4 bg-white/[0.03] border border-white/10 rounded-xl hover:bg-white/10 hover:border-white/20 transition-all flex items-center justify-center">
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </motion.div>

              {/* Feature Chips */}
              <div className="flex flex-wrap gap-2 pt-2 justify-center lg:justify-start">
                {['UI/UX Craft', 'Full-Stack Systems', 'SQL & Power BI', 'Machine Learning'].map((tag) => (
                  <span key={tag} className="px-3.5 py-1.5 bg-white/[0.02] border border-white/5 rounded-full text-xs font-medium text-slate-400">
                    ✦ {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column: Interactive 3D Studio Portrait Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="relative group w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[420px]"
              >
                {/* Multi-color Ambient Backglow */}
                <div className="absolute -inset-2 bg-gradient-to-tr from-indigo-600/30 via-violet-600/25 to-cyan-400/30 rounded-[3rem] blur-2xl opacity-70 group-hover:opacity-100 transition duration-700 pointer-events-none" />

                {/* Studio Glass Card */}
                <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 bg-gradient-to-b from-slate-900/90 via-slate-900/70 to-slate-950/95 backdrop-blur-2xl shadow-3xl">
                  {/* Image Container with Studio Lighting */}
                  <div className="relative h-[460px] sm:h-[520px] w-full flex items-end justify-center overflow-hidden">
                    {/* Radial Spotlight Behind Cutout */}
                    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-indigo-500/20 rounded-full blur-[80px] pointer-events-none" />
                    
                    <img 
                      src={heroCutoutImg} 
                      alt="Rishiraj Saini" 
                      className="h-[96%] w-auto object-contain select-none group-hover:scale-105 transition-transform duration-700 ease-out drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]" 
                      style={{
                        maskImage: 'linear-gradient(to bottom, black 80%, rgba(0,0,0,0.7) 92%, transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(to bottom, black 80%, rgba(0,0,0,0.7) 92%, transparent 100%)'
                      }}
                    />

                    {/* Top-Left Floating Badge */}
                    <div className="absolute top-5 left-5 inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-950/80 backdrop-blur-md border border-white/10 rounded-full text-[10px] font-bold tracking-widest uppercase text-indigo-300 shadow-xl">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Rishiraj Saini</span>
                    </div>

                    {/* Top-Right Pill Badge */}
                    <div className="absolute top-5 right-5 inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-[10px] font-semibold text-slate-300 shadow-xl">
                      <span>B.Tech CSE</span>
                    </div>

                    {/* Bottom Floating Glass Card */}
                    <div className="absolute bottom-4 left-4 right-4 p-4 bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-white font-bold text-sm">Rishi Raj Saini</h4>
                          <p className="text-[11px] text-indigo-300 font-medium">UX Designer & Systems Dev</p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-[9px] uppercase font-bold tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Open for Work
                        </span>
                      </div>
                      <div className="flex items-center justify-between pt-1 border-t border-white/5 text-[10px] text-slate-400">
                        <span>📍 Delhi NCR, India</span>
                        <span className="text-indigo-400 font-mono">Portfolio 2026</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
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
                  <span>Machine Learning</span>
                  <span>SQL & Databases</span>
                  <span>Power BI & Analytics</span>
                  <span>Java Systems</span>
                  <span>Problem Solving</span>
                  <span>AI Tools</span>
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
                  <div className="flex items-center gap-3"><Database className="w-6 h-6 text-emerald-400" /> SQL</div>
                  <div className="flex items-center gap-3"><BarChart3 className="w-6 h-6 text-amber-400" /> Power BI</div>
                  <div className="flex items-center gap-3"><FileSpreadsheet className="w-6 h-6 text-green-400" /> MS Excel</div>
                  <div className="flex items-center gap-3"><Brain className="w-6 h-6 text-pink-400" /> Machine Learning</div>
                  <div className="flex items-center gap-3"><Code2 className="w-6 h-6 text-orange-400" /> Java</div>
                  <div className="flex items-center gap-3"><Terminal className="w-6 h-6 text-blue-400" /> C++</div>
                  <div className="flex items-center gap-3"><Zap className="w-6 h-6 text-yellow-400" /> JavaScript</div>
                  <div className="flex items-center gap-3"><Cpu className="w-6 h-6 text-cyan-400" /> AI Tools</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="p-8 sm:p-12 lg:p-16 bg-white/[0.01] backdrop-blur-3xl border border-white/5 rounded-[3rem] relative overflow-hidden group shadow-2xl"
          >
            <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-indigo-600/10 rounded-full blur-[100px] transition-transform duration-1000 group-hover:scale-150" />
            <div className="absolute -top-32 -left-32 w-80 h-80 bg-cyan-600/10 rounded-full blur-[100px]" />
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center relative z-10">
              {/* Profile Card Column */}
              <div className="lg:col-span-5 space-y-6">
                <div className="relative group/card mx-auto max-w-sm lg:max-w-none">
                  {/* Subtle glowing border aura */}
                  <div className="absolute -inset-1 bg-gradient-to-tr from-indigo-500/40 via-violet-500/30 to-cyan-400/40 rounded-[2.5rem] blur-xl opacity-60 group-hover/card:opacity-90 transition duration-700" />
                  
                  <div className="relative rounded-[2.2rem] overflow-hidden border border-white/10 bg-slate-950/80 backdrop-blur-2xl shadow-2xl">
                    <div className="relative h-[440px] sm:h-[480px] w-full overflow-hidden">
                      <img 
                        src={profileImg} 
                        alt="Rishiraj Saini" 
                        className="w-full h-full object-cover object-[center_18%] group-hover/card:scale-105 transition-transform duration-700 ease-out" 
                      />
                      {/* Vignette Gradients */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />
                      <div className="absolute inset-0 bg-indigo-950/10 mix-blend-overlay" />

                      {/* Top floating pill */}
                      <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-950/80 backdrop-blur-md border border-white/10 rounded-full text-[10px] font-bold tracking-widest uppercase text-indigo-300 shadow-lg">
                        <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Rishiraj Saini</span>
                      </div>

                      {/* Bottom Info Glass Card */}
                      <div className="absolute bottom-4 left-4 right-4 p-5 bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-2xl space-y-2.5 shadow-2xl">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-white font-black text-lg tracking-tight">Rishi Raj Saini</h3>
                            <p className="text-[11px] font-medium text-indigo-300">UX Designer & Systems Developer</p>
                          </div>
                          <span className="inline-flex items-center gap-1.5 text-[9px] uppercase font-bold tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Available
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 font-light leading-relaxed">
                          B.Tech student passionate about intuitive user interfaces, data analytics, and building scalable software solutions.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 bg-white/[0.02] border border-white/5 rounded-2xl space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-300 uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                    <span>Design Philosophy</span>
                  </div>
                  <p className="text-xs text-slate-400 font-light leading-relaxed italic">
                    "Great software solves real human problems with minimal friction and maximum empathy."
                  </p>
                </div>
              </div>

              {/* Craft & Skills Column */}
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-5">
                  <div className="inline-flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-[0.25em]">
                    <span className="w-6 h-[1px] bg-indigo-500"></span>
                    <span>Craft & Expertise</span>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
                    Solving <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-300 italic">Frictions</span> through Code & Design.
                  </h2>
                  
                  <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-2">
                    {['Research', 'Design', 'Build'].map((step, i) => (
                      <div key={step} className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl group hover:border-indigo-500/20 transition-all">
                        <div className="text-2xl font-black mb-1 text-indigo-400 group-hover:text-cyan-400 transition-colors">0{i+1}</div>
                        <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">{step}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Technical & Analytical Proficiency</h3>
                  <div className="space-y-3.5">
                    {skills.map((skill, index) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-slate-300">
                          <div className="flex items-center gap-3">
                            {skill.icon}
                            <span>{skill.name}</span>
                          </div>
                          <span className="text-indigo-400 font-mono text-xs">{skill.level}%</span>
                        </div>
                        <div className="h-1.5 bg-white/[0.02] rounded-full overflow-hidden border border-white/5">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, ease: 'easeOut', delay: index * 0.08 }}
                            className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 rounded-full" 
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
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
