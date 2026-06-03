'use client'

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, GitBranch, Code2, Database, Lightbulb, BarChart3, PieChart, Users, ExternalLink, Github, Mail, Linkedin, Menu, X, ChevronRight, CheckCircle, ArrowRight } from 'lucide-react';
import { GridContainer, ParticleCard, GlobalSpotlight, useMobileDetection } from '../components/MagicBento';
import ProfileCard from '../components/ProfileCard';
import { ImageSlider } from '../components/ImageSlider';

const revealUp: any = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const staggerContainer: any = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 }
  }
};

const fadeIn: any = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4, ease: "easeOut" } }
};

const float: any = {
  animate: {
    y: [-3, 3, -3],
    transition: { duration: 8, repeat: Infinity, ease: "easeInOut" }
  }
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);
  const isMobile = useMobileDetection();

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Journey', 'Contact'];

  const projects = [
    {
      id: "01",
      title: "Cilok Kriwil",
      subtitle: "MSME Digital Operational System",
      roles: ["UI/UX Designer", "Frontend Developer", "System Designer"],
      stack: ["React", "Tailwind CSS", "SQLite", "Desktop App"],
      desc: "A web-based information system developed to support the digitalization of the operational activities of the 'Cilok Urat Kriwil' MSME. Designed as both a website and a desktop application (.exe) operated via the business owner's laptop — focusing on transaction management, inventory, and modern digital business presentation.",
      features: ["Digital Cashier System (POS)", "Inventory Management", "Product Management", "Sales Reports", "Digital Product Catalog", "Business Information Website"],
      imageUrls: ["/proyek-cilok-3.png", "/proyek-cilok-2.png", "/proyek-cilok.png"],
      linkText: "Download (.exe)",
      linkUrl: "https://drive.google.com/drive/folders/1yzitxAnmwJRWyCQI7_g3Y8nYaLyNZHYZ?usp=drive_link",
      githubUrl: null,
      star: {
        s: "Manual processes lead to operational inefficiency",
        t: "Build a complete and modern digital operational system",
        a: "Observation, UI/UX design, frontend development, system structuring",
        r: "Digitalized workflow with better efficiency and organization"
      }
    },
    {
      id: "02",
      title: "AMPARAN",
      subtitle: "Community Financial Transparency Platform",
      roles: ["Fullstack Web Developer"],
      stack: ["React", "Tailwind CSS", "Supabase"],
      desc: "A community-based digital solution designed to improve financial transparency, administrative efficiency, and information accessibility within a neighborhood environment — transforming manual financial administration into a modern, organized, and transparent digital experience.",
      features: [],
      imageUrls: ["/amparan-login.jpeg", "/amparan-kasir.jpeg", "/amparan-admin.jpeg"],
      linkText: "Live Preview",
      linkUrl: "https://amparan-app.vercel.app/",
      githubUrl: "https://github.com/haykalfs08/amparan-app",
      star: {
        s: "Manual neighborhood financial administration with limited transparency",
        t: "Design a digital transparency platform for community finances",
        a: "UI/UX design, digital transaction flow, financial data management",
        r: "Modern transparency platform that improves information accessibility"
      }
    }
  ];

  return (
    <div className="bg-[var(--bg-primary)] min-h-screen text-[var(--text-primary)] selection:bg-[#9333ea] selection:text-white" style={{ fontFamily: 'var(--font-dm)' }}>
      <div className="fixed inset-0 z-0 opacity-30 pointer-events-none" style={{
        background: 'radial-gradient(circle at 50% 0%, rgba(124, 58, 237, 0.15), transparent 50%), radial-gradient(circle at 100% 50%, rgba(109, 40, 217, 0.1), transparent 50%), radial-gradient(circle at 0% 100%, rgba(91, 33, 182, 0.1), transparent 50%)'
      }}>
      </div>
      <div className="relative z-10">
      <style>{`
        /* .theme-dark */
        :root {
          --bg-primary: #0a0a0a;
          --bg-secondary: rgba(10,10,12,0.6);
          --text-primary: #f5f5f0;
          --text-secondary: #e0e0e0;
          --text-tertiary: #c0c0c0;
          --accent-light: #d8b4fe;
          --accent-mid: #c084fc;
          --accent-main: #a78bfa;
          --accent-alt: #a855f7;
          --accent-dark: #8b5cf6;
          --accent-darker: #6d28d9;
          --card-bg: rgba(255, 255, 255, 0.02);
          --card-border: rgba(255, 255, 255, 0.15);
          --card-border-alt: rgba(255, 255, 255, 0.12);
          --glass-bg: rgba(20, 20, 20, 0.3);
          --glass-border: rgba(255, 255, 255, 0.1);
          --input-bg: rgba(255, 255, 255, 0.2);
          --input-border: rgba(255, 255, 255, 0.18);
          --bg-grad-1: rgba(10,10,10,0.15);
          --bg-grad-2: rgba(10,10,10,0.30);
          --bg-grad-3: rgba(20,20,20,0.85);
          --bg-grad-4: rgba(20,20,20,0.8);
          --overlay-w5: rgba(255,255,255,0.05);
          --overlay-w10: rgba(255,255,255,0.10);
          --overlay-w20: rgba(255,255,255,0.20);
          --overlay-w30: rgba(255,255,255,0.30);
          --overlay-w40: rgba(255,255,255,0.40);
          --shadow-b20: rgba(0,0,0,0.2);
          --shadow-b50: rgba(0,0,0,0.5);
          --purple-a2: rgba(139,92,246,0.02);
          --purple-a3: rgba(139,92,246,0.03);
          --purple-a4: rgba(139,92,246,0.04);
          --purple-a6: rgba(139,92,246,0.06);
          --purple-a8: rgba(139,92,246,0.08);
          --purple-a10: rgba(139,92,246,0.1);
          --purple-a15: rgba(139,92,246,0.15);
          --purple-a20: rgba(139,92,246,0.20);
          --purple-a25: rgba(139,92,246,0.25);
          --purple-a30: rgba(139,92,246,0.30);
          --purple-a40: rgba(139,92,246,0.40);
          --purple-a50: rgba(139,92,246,0.50);
          --purple2-a30: rgba(167,139,250,0.3);
          --purple2-a40: rgba(167,139,250,0.4);
          --purple2-a50: rgba(167,139,250,0.50);
          --purple2-a60: rgba(167,139,250,0.6);
          --purple2-a80: rgba(167,139,250,0.80);
          --purple3-a30: rgba(216,180,254,0.3);
          --purple4-a15: rgba(109,40,217,0.15);
        }

        
        
        .font-playfair { font-family: var(--font-playfair); }
        .font-cormorant { font-family: var(--font-playfair); } /* Fallback */
        .font-dm { font-family: var(--font-dm); }
        .font-space { font-family: var(--font-dm); font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; } /* Fallback */
        
        /* Hide scrollbar for tabs */
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        .glass { background: var(--overlay-w5); backdrop-filter: blur(12px); border: 1px solid var(--overlay-w10); box-shadow: 0 4px 16px var(--shadow-b20); }
        .glass-purple { background: var(--purple-a8); backdrop-filter: blur(12px); border: 1px solid var(--purple2-a40); box-shadow: 0 4px 30px var(--purple-a25), inset 0 0 15px var(--purple-a10); }
        .corner-accent { position: absolute; width: 20px; height: 20px; border-color: #a855f7; border-width: 0; border-style: solid; }
        .corner-tl { top: -1px; left: -1px; border-top-width: 2px; border-left-width: 2px; }
        .corner-br { bottom: -1px; right: -1px; border-bottom-width: 2px; border-right-width: 2px; }
      `}</style>

      {/* SECTION 1: NAVBAR */}
      <nav 
        className={`fixed top-0 w-full z-50 transition-colors duration-300 ${scrolled ? 'glass border-b border-white/5 py-4' : 'bg-transparent border-b border-[var(--card-border)] py-6'}`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-baseline gap-3">
            <span className="font-space font-bold text-[var(--accent-light)] drop-shadow-[0_0_4px_var(--purple3-a40)] text-2xl">HFS</span>
            <span className="font-dm text-[10px] uppercase tracking-[0.3em] text-[var(--text-tertiary)] font-medium hidden md:block">Haykal Fajar Satriani</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 font-dm text-[13px] font-medium text-[var(--text-secondary)]">
            {navLinks.map((item, idx) => (
              <a href={`#${item.toLowerCase().replace(' ', '-')}`} key={idx} className="relative group hover:text-[var(--accent-main)] transition-colors">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-[var(--accent-dark)] to-[var(--accent-mid)] transition-colors duration-300 group-hover:w-full"></span>
              </a>
            ))}
            
            
          </div>

          <div className="md:hidden flex items-center gap-4">
            
            <button suppressHydrationWarning className="text-[var(--text-primary)]" onClick={() => setMobileMenuOpen(true)}>
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-[var(--bg-primary)] flex flex-col p-6"
          >
            <div className="flex justify-end pt-4">
              <button suppressHydrationWarning onClick={() => setMobileMenuOpen(false)}><X size={28} className="text-[var(--text-primary)]" /></button>
            </div>
            <div className="flex flex-col gap-6 mt-12 text-2xl font-playfair">
              {navLinks.map(item => (
                <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} onClick={() => setMobileMenuOpen(false)} className="text-[var(--text-primary)] hover:text-[var(--accent-main)] transition-colors">{item}</a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECTION 2: HERO */}
      <section id="home" className="relative z-0 w-full min-h-screen overflow-hidden flex items-center justify-center p-6 md:p-12 mb-20 bg-[var(--bg-primary)]">
        <div style={{ 
          position: 'absolute', 
          inset: 0, 
          zIndex: 1,
          background: 'linear-gradient(to bottom, var(--bg-grad-1) 0%, var(--bg-grad-2) 50%, var(--bg-grad-3) 85%, var(--bg-primary) 100%)'
        }} />
        
        <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-12 mt-20">
          <motion.div 
            variants={staggerContainer} initial="hidden" animate="visible"
            className="flex-1 flex flex-col items-start text-left"
          >
            <motion.h1 variants={revealUp} className="font-playfair text-[40px] md:text-[64px] text-[var(--text-primary)] leading-[1.1] mb-6">
              Designing Modern<br />
              Digital Experiences &<br />
              <span className="italic text-[var(--accent-light)] drop-shadow-[0_0_6px_var(--purple3-a30)]">System Solutions</span>
            </motion.h1>
            <motion.p variants={revealUp} className="font-dm text-lg text-[var(--text-secondary)] leading-relaxed mb-10 max-w-[480px]">
              Hello, I am Haykal Fajar Satriani. An Information Systems student focused on UI/UX, frontend development, and modern technology solutions for business and community.
            </motion.p>
            
            <motion.div variants={revealUp} className="mt-4 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <a href="#projects" className="w-full sm:w-auto text-center font-dm glass-purple px-8 py-4 rounded-sm text-[var(--accent-light)] font-medium text-sm flex items-center justify-center gap-2 hover:bg-[var(--purple-a15)] hover:border-[var(--purple2-a60)] hover:shadow-[0_0_20px_var(--purple2-a30)] transition-colors">
                View Projects <ArrowRight size={16} />
              </a>
              
              <a href="#contact" className="w-full sm:w-auto text-center font-dm px-4 py-4 rounded-sm border border-transparent text-[var(--text-tertiary)] font-medium text-sm hover:text-[var(--accent-main)] transition-colors">
                Contact Me
              </a>
            </motion.div>
          </motion.div>

          <motion.div 
            variants={float} animate="animate"
            className="w-full lg:w-[380px] shrink-0"
          >
            <ProfileCard
              avatarUrl="/hasil_edit_v2.jpg"
              name="Haykal Fajar S."
              title="Information Systems"
              handle="haykalsatriani5"
              status="Available"
              contactText="Contact Me"
              onContactClick={() => {
                const element = document.getElementById('contact');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              innerGradient="linear-gradient(145deg, rgba(82,23,171,0.2) 0%, rgba(20,20,20,1) 100%)"
              behindGlowColor="rgba(124,58,237, 0.4)"
            />
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
          <span className="font-space text-[10px] text-[var(--text-primary)] uppercase tracking-widest">Scroll</span>
          <div className="h-10 w-[1px] bg-gradient-to-b from-[var(--accent-alt)] to-transparent animate-pulse" />
        </div>
      </section>

      {/* Main Background Wrapper for remaining sections */}
      <GridContainer gridRef={gridRef} className="w-full relative z-10" style={{ background: 'radial-gradient(ellipse 60% 40% at 15% 30%, rgba(109,40,217,0.06) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 85% 70%, rgba(91,33,182,0.05) 0%, transparent 55%), radial-gradient(ellipse 80% 60% at 50% 50%, var(--bg-grad-4) 0%, transparent 70%), transparent' }}>
        <GlobalSpotlight gridRef={gridRef} disableAnimations={isMobile} glowColor="132, 0, 255" />

        {/* SECTION 3: TENTANG */}
        <motion.section id="about" className="max-w-7xl mx-auto px-6 py-24 pb-12" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
          <motion.div variants={revealUp} className="mb-12">
            <span className="font-space text-[11px] uppercase tracking-widest text-[var(--accent-light)] drop-shadow-[0_0_4px_var(--purple3-a30)]">/ 01  ABOUT</span>
          </motion.div>
          
          <div className="flex flex-col lg:flex-row gap-16">
            <motion.div variants={revealUp} className="lg:w-[40%]">
              <h2 className="font-playfair text-[32px] md:text-[52px] leading-[1.2] text-[var(--text-primary)] mb-12">
                A Student Thinking in Systems, Designing with Purpose.
              </h2>
              <div className="flex gap-8">
                <div>
                  <div className="font-playfair text-[36px] text-[var(--accent-light)]">02</div>
                  <div className="font-space text-[10px] text-[var(--text-primary)] uppercase tracking-wider">Projects</div>
                </div>
                <div>
                  <div className="font-playfair text-[36px] text-[var(--accent-light)]">02</div>
                  <div className="font-space text-[10px] text-[var(--text-primary)] uppercase tracking-wider">Semesters</div>
                </div>
                <div>
                  <div className="font-playfair text-[36px] text-[var(--accent-light)]">01</div>
                  <div className="font-space text-[10px] text-[var(--text-primary)] uppercase tracking-wider">Year</div>
                </div>
              </div>
            </motion.div>
            
            <motion.div variants={staggerContainer} className="lg:w-[60%] flex flex-col gap-6 text-[var(--text-primary)] font-dm leading-[1.8]">
              <motion.p variants={revealUp}>
                I am an Information Systems student who believes that technology is most meaningful when it actually solves real problems. My journey began out of curiosity about how digital systems can empower local businesses and communities.
              </motion.p>
              <motion.p variants={revealUp}>
                With a background in system analysis and an interest in UI/UX and frontend development, I approach every project with a structured method — understanding the problem first, then designing an intuitive and impactful solution.
              </motion.p>
              <motion.p variants={revealUp}>
                I believe in the value of learning through doing. Every project is an opportunity to grow, experiment, and make a meaningful contribution to those around me.
              </motion.p>
              
              <motion.div variants={revealUp} className="flex flex-wrap gap-2 mt-6">
                {["System Analysis", "UI/UX Design", "Frontend Dev", "MSME Digitalization", "Digital Product", "Business Systems", "Community Tech", "Info Architecture"].map((tag, i) => (
                  <span key={i} className="font-dm text-sm px-4 py-2 rounded-full cursor-default transition-colors duration-300 bg-[var(--input-bg)] border border-[var(--overlay-w20)] text-[var(--text-tertiary)] hover:bg-[var(--purple-a8)] hover:border-[var(--purple-a25)] hover:text-[var(--accent-main)]">
                    {tag}
                  </span>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* SECTION 4: KEAHLIAN */}
        <motion.section id="skills" className="max-w-7xl mx-auto px-6 py-24 pb-12 relative z-10" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
          <motion.div variants={revealUp} className="mb-20">
            <div className="flex items-center gap-4 mb-6">
              <span className="font-space text-[11px] uppercase tracking-widest text-[var(--accent-light)] drop-shadow-[0_0_4px_var(--purple3-a30)]">/ 02</span>
              <div className="h-[1px] w-8 bg-gradient-to-r from-[#c084fc] to-transparent" />
            </div>
            <h2 className="font-playfair text-[44px] md:text-[56px] text-[var(--text-primary)] mt-4 tracking-tight leading-[1.1]">
              Skills & <span className="italic text-[var(--accent-light)] drop-shadow-[0_0_6px_var(--purple3-a30)]">Main Focus</span>.
            </h2>
          </motion.div>
          
          <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {[
              { 
                title: "Frontend Development", 
                icon: Code2, 
                desc: "Building modern web apps using React, Tailwind CSS, and responsive interface approaches.",
                featured: true,
                colSpan: "lg:col-span-3 md:col-span-1"
              },
              { 
                title: "System Analysis", 
                icon: GitBranch, 
                desc: "Transforming business processes into effective and structured digital systems.",
                featured: true,
                colSpan: "lg:col-span-3 md:col-span-1"
              },
              { 
                title: "UI/UX Design", 
                icon: Layers, 
                desc: "Designing modern and intuitive interfaces that focus on user experience.",
                featured: false,
                colSpan: "lg:col-span-2 md:col-span-1"
              },
              { 
                title: "Digital Product Thinking", 
                icon: Lightbulb, 
                desc: "Developing digital solutions from concept to product implementation.",
                featured: false,
                colSpan: "lg:col-span-2 md:col-span-1"
              },
              { 
                title: "Community & Business Solutions", 
                icon: Users, 
                desc: "Building digital solutions for community and MSME needs.",
                featured: false,
                colSpan: "lg:col-span-2 md:col-span-2"
              }
            ].map((skill, idx) => (
              <motion.div 
                variants={revealUp}
                key={idx}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={`${skill.colSpan} bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-[20px] flex flex-col group cursor-default overflow-hidden relative`}
              >
                {skill.featured && (
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-dark)]/10 to-transparent pointer-events-none" />
                )}
                <ParticleCard 
                  className="magic-bento-card magic-bento-card--border-glow w-full h-full p-8 lg:p-10 !rounded-[20px]"
                  disableAnimations={isMobile}
                  particleCount={skill.featured ? 6 : 0}
                  glowColor={skill.featured ? "132, 0, 255" : "132, 0, 255"}
                  enableTilt={!isMobile}
                  clickEffect={true}
                  enableMagnetism={false}
                >
                  <div className={`rounded-full w-14 h-14 flex items-center justify-center mb-10 transition-colors relative z-10 ${skill.featured ? 'bg-[var(--purple-a15)] border border-[var(--purple2-a30)] group-hover:bg-[var(--purple-a25)] group-hover:border-[var(--purple2-a60)]' : 'bg-white/5 border border-white/5 group-hover:bg-white/10 group-hover:border-white/10'}`}>
                    <skill.icon className={`${skill.featured ? 'text-[var(--accent-light)] group-hover:text-[#f3e8ff]' : 'text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]'} transition-colors`} size={22} strokeWidth={1.5} />
                  </div>
                  <div className="flex flex-col mt-auto relative z-10">
                    <h3 className={`font-playfair text-[24px] mb-4 ${skill.featured ? 'text-[var(--text-primary)]' : 'text-[var(--text-primary)]'}`}>{skill.title}</h3>
                    <p className={`font-dm text-[15px] leading-[1.8] ${skill.featured ? 'text-[var(--text-primary)]' : 'text-[var(--text-tertiary)]'}`}>{skill.desc}</p>
                  </div>
                </ParticleCard>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* SECTION 5: PROYEK */}
        <motion.section id="projects" className="max-w-7xl mx-auto px-6 py-24 pb-12" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
          <motion.div variants={revealUp} className="mb-20">
            <span className="font-space text-[11px] uppercase tracking-widest text-[var(--accent-light)] drop-shadow-[0_0_4px_var(--purple3-a30)]">/ 03  PROJECTS</span>
            <h2 className="font-playfair text-[40px] text-[var(--text-primary)] mt-4">Real-World Projects Built</h2>
          </motion.div>
          
          <div className="flex flex-col gap-24">
            {projects.map((proj, idx) => (
              <motion.div key={idx} variants={staggerContainer} className="relative w-full flex flex-col lg:flex-row gap-12 lg:gap-20">
                <motion.div variants={revealUp} className="absolute top-0 right-0 lg:-left-12 lg:right-auto text-[80px] font-playfair text-[var(--purple-a15)] leading-none select-none z-0">
                  {proj.id}
                </motion.div>
                
                <div className="w-full lg:w-[42%] shrink-0 flex flex-col z-10">
                  <motion.h3 variants={revealUp} className="font-playfair text-[32px] md:text-[42px] text-[var(--text-primary)] mb-2">{proj.title}</motion.h3>
                  <motion.p variants={revealUp} className="font-dm text-[18px] text-[var(--text-secondary)] mb-6">{proj.subtitle}</motion.p>
                  
                  <motion.div variants={revealUp} className="flex flex-wrap gap-2 mb-6">
                    {proj.roles.map(r => (
                      <span key={r} className="font-space text-[11px] rounded-full px-3 py-1 bg-[var(--purple-a8)] border border-[var(--purple-a20)] text-[var(--accent-main)]">{r}</span>
                    ))}
                    {proj.stack.map(s => (
                      <span key={s} className="font-dm text-[12px] rounded-full px-3 py-1 bg-[var(--overlay-w10)] border border-[var(--overlay-w20)] text-[var(--text-tertiary)]">{s}</span>
                    ))}
                  </motion.div>
                  
                  <motion.p variants={revealUp} className="font-dm text-[var(--text-primary)] leading-[1.8] mb-8">{proj.desc}</motion.p>
                  
                  {proj.features.length > 0 && (
                    <motion.div variants={revealUp} className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
                      {proj.features.map((feat, fidx) => (
                        <div key={fidx} className="flex items-start gap-3">
                          <CheckCircle size={18} className="text-[var(--accent-main)] mt-[2px] shrink-0 drop-shadow-[0_0_4px_var(--purple2-a40)]" />
                          <span className="font-dm text-sm text-[var(--text-secondary)]">{feat}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                  
                  <motion.div variants={revealUp} className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg p-6 mb-10">
                    <div className="font-space text-[10px] text-[var(--accent-mid)] uppercase tracking-widest mb-4">STAR Method</div>
                    <ul className="space-y-3 font-dm text-sm text-[var(--text-secondary)]">
                      <li className="flex gap-4"><span className="text-[var(--accent-light)] font-medium drop-shadow-[0_0_4px_var(--purple3-a30)]">S</span> <span>{proj.star.s}</span></li>
                      <li className="flex gap-4"><span className="text-[var(--accent-light)] font-medium drop-shadow-[0_0_4px_var(--purple3-a30)]">T</span> <span>{proj.star.t}</span></li>
                      <li className="flex gap-4"><span className="text-[var(--accent-light)] font-medium drop-shadow-[0_0_4px_var(--purple3-a30)]">A</span> <span>{proj.star.a}</span></li>
                      <li className="flex gap-4"><span className="text-[var(--accent-light)] font-medium drop-shadow-[0_0_4px_var(--purple3-a30)]">R</span> <span>{proj.star.r}</span></li>
                    </ul>
                  </motion.div>
                  
                  <motion.div variants={revealUp} className="flex flex-wrap items-center gap-4 text-sm font-dm mt-4">
                    <a href={proj.linkUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 border border-[var(--purple2-a50)] text-[var(--accent-light)] rounded px-5 py-2 hover:bg-[var(--purple-a15)] hover:shadow-[0_0_15px_var(--purple2-a30)] transition-colors">
                      {proj.linkText || "Live Preview"} <ExternalLink size={14} />
                    </a>
                    {proj.githubUrl && (
                      <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 border border-[var(--card-border)] text-[var(--text-secondary)] rounded px-5 py-2 hover:text-[var(--text-primary)] hover:border-[var(--overlay-w30)] transition-colors">
                        GitHub <Github size={14} />
                      </a>
                    )}
                  </motion.div>
                </div>
                
                <motion.div variants={fadeIn} className="flex-1 w-full relative mt-8 lg:mt-0 items-center justify-center flex group">
                  {/* Purple Neon Glow */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-gradient-to-r from-[var(--accent-dark)] to-[var(--accent-darker)] blur-[40px] opacity-[0.20] group-hover:opacity-[0.35] transition-opacity duration-700 pointer-events-none -z-10 rounded-full" />
                  
                  <ParticleCard 
                    className="magic-bento-card magic-bento-card--border-glow w-full relative aspect-[16/10] bg-[var(--bg-secondary)] border border-[var(--purple-a25)] p-4 lg:p-6 flex flex-col shadow-[0_15px_40px_-5px_var(--purple-a30),inset_0_0_20px_var(--purple-a10)] !rounded-2xl"
                    disableAnimations={isMobile}
                    particleCount={6}
                    glowColor="132, 0, 255"
                    enableTilt={!isMobile}
                    clickEffect={true}
                    enableMagnetism={false}
                  >
                    <div className="absolute top-4 right-6 font-space text-[10px] text-[var(--overlay-w40)] tracking-wider">DASHBOARD PREVIEW</div>
                    
                    {proj.imageUrls && proj.imageUrls.length > 0 ? (
                      <div className="w-full h-full flex-1 mt-4 relative">
                        <ImageSlider images={proj.imageUrls} title={proj.title} />
                      </div>
                    ) : (
                    <>
                      {/* Fake UI Elements for Fallback */}
                      <div className="w-full flex gap-4 mt-8 mb-6">
                        <div className="h-24 flex-1 bg-[var(--card-bg)] border border-[var(--card-border-alt)] rounded flex flex-col justify-center px-4">
                           <div className="w-8 h-8 rounded-full bg-[var(--purple-a10)] mb-2" />
                           <div className="w-16 h-2 bg-[#333] rounded" />
                        </div>
                        <div className="h-24 flex-1 bg-[var(--card-bg)] border border-[var(--card-border-alt)] rounded flex flex-col justify-center px-4">
                           <div className="w-8 h-8 rounded-full bg-[var(--purple-a10)] mb-2" />
                           <div className="w-24 h-2 bg-[#333] rounded" />
                        </div>
                      </div>
                      <div className="flex-1 w-full bg-[var(--card-bg)] border border-[var(--card-border-alt)] rounded flex">
                         <div className="w-16 h-full border-r border-[var(--card-border-alt)] flex flex-col gap-4 p-4 items-center pt-8">
                           {[1,2,3,4].map(i => <div key={i} className="w-6 h-6 rounded bg-[#222]" />)}
                         </div>
                         <div className="flex-1 p-6 flex flex-col gap-4">
                           <div className="w-1/3 h-4 bg-[#333] rounded mb-4" />
                           {[1,2,3].map(i => (
                             <div key={i} className="w-full h-12 border border-[var(--overlay-w20)] rounded flex items-center px-4 gap-4">
                               <div className="w-4 h-4 rounded-full border border-[#444]" />
                               <div className="w-1/2 h-2 bg-[#222] rounded" />
                             </div>
                           ))}
                         </div>
                      </div>
                    </>
                  )}
                </ParticleCard>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* SECTION 7: PERJALANAN */}
        <motion.section id="journey" className="max-w-7xl mx-auto px-6 py-24 pb-12 relative overflow-hidden" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
          <motion.div variants={revealUp} className="mb-20 text-center md:text-left">
            <span className="font-space text-[11px] uppercase tracking-widest text-[var(--accent-light)] drop-shadow-[0_0_4px_var(--purple3-a30)]">/ 05  JOURNEY</span>
            <h2 className="font-playfair text-[40px] text-[var(--text-primary)] mt-4">From the Beginning until Now</h2>
          </motion.div>

          <div className="relative w-full">
            <div className="absolute left-4 md:left-1/2 transform -translate-x-[50%] md:-translate-x-[1px] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[var(--purple-a30)] to-transparent" />
            
            <div className="flex flex-col gap-12 border-l border-transparent">
              {[
                { date: "August 2025", title: "Starting Information Systems Studies", desc: "Embarking on an academic journey at the university — entering the world of Information Systems with curiosity and ambition to understand how technology can create real change." },
                { date: "September — December 2025", title: "Semester 1 — Programming Foundations", desc: "Focusing on fundamental programming logic, problem-solving, and computational thinking as the main foundation. Building a structured mindset before touching the web." },
                { date: "January 2026", title: "Semester 2 — Learning Web Development", desc: "Started learning web development — HTML, CSS, JavaScript, and modern frameworks. The moment when ideas began to materialize into visual and interactive forms that can be seen and touched." },
                { badge: "First Project", badgeStyle: "solid", date: "March 2026", title: "Cilok Kriwil — First Real-World Project", desc: "Applying frontend skills and system design to the first real-world project — a digital operational system for a local MSME. From UI/UX design to fully functional implementation.", active: true },
                { date: "May 2026", title: "JuaraVibeCoding — Competitive Challenge", desc: "Participated and completed JuaraVibeCoding — honed technical skills and digital product thinking in a fast-paced, competitive, and learning-rich environment." },
                { date: "Now & Beyond", title: "Keep Growing", desc: "Still at the beginning of the journey — yet already building real solutions, thinking in systems, and designing with purpose. The best chapters remain unwritten. This journey has just begun." }
              ].map((item, idx) => (
                <motion.div key={idx} variants={fadeIn} className={`relative flex flex-col md:flex-row items-start ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Circle Indicator */}
                  <div className={`absolute left-4 md:left-1/2 transform -translate-x-[50%] w-[11px] h-[11px] rounded-full mt-4 z-10 transition-colors duration-500
                    ${(item as any).active ? 'bg-[var(--purple-a10)] border-[2px] border-[var(--purple-a50)] shadow-[0_0_10px_var(--purple-a50)]' : 'bg-[var(--input-bg)] border border-[var(--card-border)]'}
                    ${(item as any).pulse ? 'animate-pulse' : ''}
                  `} />

                  {/* Content Card */}
                  <div className={`w-full md:w-1/2 pl-12 md:px-12 flex ${idx % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}>
                    <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-6 w-full max-w-[480px] hover:bg-[var(--purple-a3)] hover:border-[var(--purple-a20)] transition-colors duration-300">
                      
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="font-space text-[12px] text-[var(--text-primary)]">{item.date}</span>
                        {(item as any).badge && (
                          <span className={`font-space text-[10px] px-2 py-0.5 rounded-full ${(item as any).badgeStyle === 'solid' ? 'bg-[var(--purple-a15)] text-[var(--accent-main)]' : 'border border-[var(--purple-a40)] text-[var(--accent-main)]'} ${(item as any).pulse ? 'animate-pulse' : ''}`}>
                            {(item as any).badge}
                          </span>
                        )}
                      </div>
                      
                      <h3 className="font-dm text-[18px] text-[var(--text-primary)] mb-3 font-medium">{item.title}</h3>
                      <p className="font-dm text-[14px] text-[var(--text-secondary)] leading-[1.7]">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* SECTION 8: KONTAK */}
        <motion.section id="contact" className="max-w-7xl mx-auto px-6 py-24 pb-32" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
          <motion.div variants={revealUp} className="text-center mb-16">
            <span className="font-space text-[11px] uppercase tracking-widest text-[var(--accent-light)] drop-shadow-[0_0_4px_var(--purple3-a30)]">/ 06  CONTACT</span>
            <h2 className="font-playfair text-[40px] md:text-[52px] text-[var(--text-primary)] mt-4 max-w-2xl mx-auto leading-[1.1]">
              Let&apos;s Build Something<br/>Meaningful Together.
            </h2>
            <p className="font-dm text-[18px] text-[var(--text-tertiary)] mt-6 max-w-xl mx-auto">
              Open for collaboration, digital product discussions, system design, or just a good chat about technology.
            </p>
          </motion.div>

          <motion.div variants={fadeIn} className="max-w-[600px] mx-auto border border-[var(--purple-a15)] bg-[var(--purple-a2)] p-8 md:p-10 rounded-2xl">
            <form 
              className="flex flex-col gap-5"
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const name = formData.get('name') || '';
                const subject = formData.get('subject') || 'Message from Portfolio';
                const message = formData.get('message') || '';
                window.location.href = `mailto:haykalsatriani5@gmail.com?subject=${encodeURIComponent(subject as string)}&body=${encodeURIComponent("Hello Haykal,\n\nName: " + name + "\n\n" + message)}`;
              }}
            >
              <input suppressHydrationWarning type="text" name="name" required placeholder="Your full name" className="bg-[var(--input-bg)] border border-[var(--input-border)] rounded-[8px] text-[var(--text-primary)] px-[18px] py-[14px] font-dm text-sm focus:border-[var(--purple-a40)] focus:bg-[var(--purple-a4)] focus:shadow-[0_0_0_3px_var(--purple-a8)] outline-none transition-colors placeholder:text-[var(--text-primary)]" />
              <input suppressHydrationWarning type="email" name="email" required placeholder="address@email.com" className="bg-[var(--input-bg)] border border-[var(--input-border)] rounded-[8px] text-[var(--text-primary)] px-[18px] py-[14px] font-dm text-sm focus:border-[var(--purple-a40)] focus:bg-[var(--purple-a4)] focus:shadow-[0_0_0_3px_var(--purple-a8)] outline-none transition-colors placeholder:text-[var(--text-primary)]" />
              <input suppressHydrationWarning type="text" name="subject" required placeholder="Topic to discuss" className="bg-[var(--input-bg)] border border-[var(--input-border)] rounded-[8px] text-[var(--text-primary)] px-[18px] py-[14px] font-dm text-sm focus:border-[var(--purple-a40)] focus:bg-[var(--purple-a4)] focus:shadow-[0_0_0_3px_var(--purple-a8)] outline-none transition-colors placeholder:text-[var(--text-primary)]" />
              <textarea suppressHydrationWarning name="message" required placeholder="Tell me more..." rows={5} className="bg-[var(--input-bg)] border border-[var(--input-border)] rounded-[8px] text-[var(--text-primary)] px-[18px] py-[14px] font-dm text-sm focus:border-[var(--purple-a40)] focus:bg-[var(--purple-a4)] focus:shadow-[0_0_0_3px_var(--purple-a8)] outline-none transition-colors placeholder:text-[var(--text-primary)] resize-none" />
              <button suppressHydrationWarning type="submit" className="mt-4 bg-[var(--purple-a15)] border border-[var(--purple2-a50)] text-[var(--accent-light)] hover:text-white px-[40px] py-[16px] rounded-[4px] font-dm text-sm hover:bg-[var(--purple-a30)] hover:border-[var(--purple2-a80)] hover:shadow-[0_0_25px_var(--purple-a40)] transition-colors flex items-center justify-center gap-2 group">
                Send Message <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-8 mt-16">
            <a href="https://www.linkedin.com/in/haykal-fajar-satriani-13808a411" target="_blank" rel="noopener noreferrer" className="font-space text-[14px] text-[var(--text-primary)] hover:text-[var(--accent-light)] flex items-center gap-2 border-b border-[transparent] hover:border-[var(--accent-alt)] pb-1 transition-colors">
              <Linkedin size={16} /> LinkedIn <ExternalLink size={12} className="ml-1 opacity-50" />
            </a>
            <a href="https://github.com/haykalfs08" target="_blank" rel="noopener noreferrer" className="font-space text-[14px] text-[var(--text-primary)] hover:text-[var(--accent-light)] flex items-center gap-2 border-b border-[transparent] hover:border-[var(--accent-alt)] pb-1 transition-colors">
              <Github size={16} /> GitHub <ExternalLink size={12} className="ml-1 opacity-50" />
            </a>
            <a href="mailto:haykalsatriani5@gmail.com" className="font-space text-[14px] text-[var(--text-primary)] hover:text-[var(--accent-light)] flex items-center gap-2 border-b border-[transparent] hover:border-[var(--accent-alt)] pb-1 transition-colors">
              <Mail size={16} /> Email
            </a>
          </div>
        </motion.section>

      </GridContainer>

      {/* SECTION 9: FOOTER */}
      <footer className="border-t border-[var(--card-border-alt)] w-full py-16 px-6 relative z-10" style={{ background: 'radial-gradient(ellipse 60% 30% at 50% 100%, rgba(109,40,217,0.05) 0%, transparent 70%), transparent' }}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
          
          <div className="flex flex-col">
            <h4 className="font-playfair text-[20px] text-[var(--text-primary)]">Haykal Fajar Satriani</h4>
            <p className="font-dm text-[13px] text-[var(--text-primary)] mt-1">Information Systems Student</p>
            <p className="font-space text-[11px] text-[var(--text-primary)] mt-3">Information Systems · UI/UX · Frontend</p>
          </div>

          <div className="flex flex-col gap-2">
            {navLinks.slice(0,6).map(link => (
              <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} className="font-dm text-[13px] text-[var(--text-secondary)] hover:text-[#c4b5fd] transition-colors">
                {link}
              </a>
            ))}
          </div>

          <div className="flex gap-5 self-start md:self-auto">
            <a href="https://www.linkedin.com/in/haykal-fajar-satriani-13808a411" target="_blank" rel="noopener noreferrer" className="text-[var(--text-primary)] hover:text-[#c4b5fd] transition-colors"><Linkedin size={20} /></a>
            <a href="https://github.com/haykalfs08" target="_blank" rel="noopener noreferrer" className="text-[var(--text-primary)] hover:text-[#c4b5fd] transition-colors"><Github size={20} /></a>
            <a href="mailto:haykalsatriani5@gmail.com" className="text-[var(--text-primary)] hover:text-[#c4b5fd] transition-colors"><Mail size={20} /></a>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-[var(--glass-border)] mt-12 pt-6 flex flex-col md:flex-row justify-between gap-4 font-space text-[11px] text-[var(--text-primary)]">
          <p>© 2026 Haykal Fajar Satriani. Designed & Built with Purpose.</p>
          <p>React · Tailwind · Framer Motion · OGL</p>
        </div>
      </footer>
      </div>
    </div>
  );
}
