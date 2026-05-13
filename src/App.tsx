/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  motion, 
  AnimatePresence, 
  useScroll, 
  useTransform, 
  useInView
} from "motion/react";
import { 
  ArrowRight, 
  Play, 
  CheckCircle2, 
  Instagram, 
  Linkedin, 
  Twitter, 
  Menu, 
  X,
  BarChart3,
  Camera,
  Smartphone,
  Rocket,
  Video,
  Search
} from "lucide-react";
import { useState, useRef, useEffect } from "react";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Showreel", href: "#showreel" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-dark-bg/80 backdrop-blur-xl border-b border-brand-red/20 py-4" 
          : "bg-transparent py-8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 group">
          <img src="/IMG/Logo.png" alt="SEYAM Logo" className="h-8 w-auto" />
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[11px] font-manrope font-bold text-white/50 hover:text-white uppercase tracking-[0.2em] transition-all relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-brand-red transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <button className="px-7 py-3 bg-white text-black text-[12px] font-manrope font-black uppercase tracking-widest rounded-full hover:bg-brand-red hover:text-white transition-all duration-500 red-glow-hover active:scale-95">
            Start Project
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-0 bg-dark-bg z-40 flex flex-col items-center justify-center gap-8 md:hidden overflow-hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-3xl font-display text-white hover:text-brand-red transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button className="mt-4 px-10 py-4 bg-brand-red text-white font-display text-xl rounded-full">
              Start Project
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <motion.div
      animate={{ x: mousePos.x, y: mousePos.y }}
      transition={{ type: "smooth", stiffness: 500, damping: 28, mass: 0.5 }}
      style={{ left: -10, top: -10 }}
      className="fixed w-5 h-5 border border-brand-red rounded-full pointer-events-none z-[9999] hidden md:block"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-brand-red rounded-full shadow-[0_0_10px_#E30613]" />
    </motion.div>
  );
};

const Hero = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 bg-[url('/IMG/HERO.png')] bg-cover bg-center opacity-20" />
      
      {/* Background elements - Enhanced Cinematic Glows for centered layout */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-brand-red/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-red/5 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex flex-col items-center drop-shadow-[0_0_25px_rgba(0,0,0,0.8)]"
        >
          <div className="flex flex-col mb-12">
            <h1 className="text-[30px] md:text-[70px] font-black uppercase tracking-wider leading-[0.85] mb-8">
              Crafting <span className="text-outline">Ideas</span>
            </h1>
            <h1 className="text-[30px] md:text-[70px] font-black uppercase tracking-wider leading-[0.85]">
              That <span className="text-brand-red">Move</span> Markets.
            </h1>
          </div>
          
          <p className="text-lg md:text-2xl text-white/40 mb-12 max-w-2xl leading-relaxed font-manrope font-light mx-auto">
            Creative production, strategic storytelling, and bold digital experiences for ambitious brands across Saudi Arabia.
          </p>
          
          <div className="flex flex-wrap justify-center gap-10 items-center">
            <button className="px-12 py-6 bg-brand-red text-white font-manrope font-black uppercase tracking-widest text-sm rounded-full hover:scale-105 transition-all red-glow flex items-center gap-3 group">
              View Work
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:border-brand-red/50 transition-all">
                <Play fill="currentColor" className="text-white group-hover:text-brand-red transition-colors ml-1" size={20} />
              </div>
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-white/50 group-hover:text-white transition-colors">Watch Showreel</span>
            </div>
          </div>

          <div className="mt-24 flex justify-center gap-12 md:gap-24 w-full">
            {[
              { label: "Projects Delivered", value: "120+" },
              { label: "Global Clients", value: "35+" },
              { label: "Years of Impact", value: "06+" }
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl md:text-6xl font-black text-white leading-none mb-3">{stat.value}</p>
                <p className="text-[10px] font-manrope text-white/30 uppercase tracking-[0.3em] font-bold">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-brand-red text-xs font-black tracking-[0.3em] uppercase mb-4 block">About SEYAM</span>
          <h2 className="text-[50px] md:text-[90px] mb-8 font-black text-white uppercase leading-tight">
            We turn bold ideas into <br /> <span className="text-outline !-webkit-text-stroke-white opacity-40">unforgettable</span> <br /> experiences.
          </h2>
          <p className="text-lg text-white/60 leading-relaxed font-manrope mb-8">
            Based in the heart of Saudi Arabia, SEYAM is a boutique creative production agency that blends local cultural depth with global cinematic standards. We move beyond conventional marketing to create narratives that resonate, inspire, and drive real results.
          </p>
          
          <div className="grid grid-cols-2 gap-6">
            {[
              { title: "Strategy First", desc: "Deep market insights" },
              { title: "Creative Precision", desc: "Detail-oriented execution" }
            ].map((item) => (
              <div key={item.title} className="p-6 glass rounded-2xl group hover:border-brand-red/50 transition-colors">
                <CheckCircle2 className="text-brand-red mb-4" />
                <h4 className="mb-1 text-white uppercase font-display">{item.title}</h4>
                <p className="text-xs text-white/40">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-3xl overflow-hidden glass p-3 transform rotate-2">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1500" 
              alt="Our Team" 
              className="w-full h-full object-cover grayscale brightness-50 rounded-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-80" />
            
            <div className="absolute bottom-10 left-10 text-white z-10">
              <p className="text-4xl font-display mb-1">LEADERS IN TECH</p>
              <p className="text-xs font-manrope text-white/60 uppercase tracking-widest">Global Awards Recognition</p>
            </div>
          </div>
          
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-6 glass p-6 rounded-2xl border-brand-red/20 z-20 text-center"
          >
            <p className="text-3xl font-display text-brand-red">50+</p>
            <p className="text-[10px] text-white/50 uppercase">Awards Won</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { title: "Branding Strategy", icon: <BarChart3 className="w-8 h-8" />, desc: "Developing strong brand identities and market positioning." },
    { title: "Creative Production", icon: <Camera className="w-8 h-8" />, desc: "High-end cinematic visuals, photography, and film production." },
    { title: "Social Media", icon: <Smartphone className="w-8 h-8" />, desc: "Full-scale social strategy and content management." },
    { title: "Campaign Development", icon: <Rocket className="w-8 h-8" />, desc: "End-to-end creative campaigns for grand-scale launches." },
    { title: "Content Creation", icon: <Video className="w-8 h-8" />, desc: "Story-driven content tailored for multi-platform engagement." },
    { title: "Performance Marketing", icon: <Search className="w-8 h-8" />, desc: "Data-driven advertising to scale your brand effectively." },
  ];

  return (
    <section id="services" className="py-32 bg-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-red/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand-red text-sm font-bold tracking-widest uppercase mb-4 block"
          >
            Our Expertise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-[60px] md:text-[100px] mb-8 font-black text-white leading-tight"
          >
            Solutions
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 glass rounded-3xl group relative overflow-hidden red-glow-hover transition-all border-white/5"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-150 group-hover:rotate-12 duration-500">
                {service.icon}
              </div>
              <div className="w-16 h-16 rounded-2xl bg-brand-red/10 flex items-center justify-center text-brand-red mb-8 group-hover:bg-brand-red group-hover:text-white transition-all">
                {service.icon}
              </div>
              <h3 className="text-2xl mb-4 group-hover:text-brand-red transition-colors font-display text-white uppercase">{service.title}</h3>
              <p className="text-white/50 leading-relaxed font-manrope">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    { 
      title: "Saudi Vision 2030", 
      cat: "Government / Branding", 
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1200",
      accent: "#E30613" 
    },
    { 
      title: "Riyadh Season '24", 
      cat: "Production / Event", 
      img: "https://images.unsplash.com/photo-1563968743333-24d18011f622?auto=format&fit=crop&q=80&w=1200",
      accent: "#E30613" 
    },
    { 
      title: "NEOM Digital", 
      cat: "Tech / Futuristic", 
      img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200",
      accent: "#E30613" 
    },
    { 
      title: "Diriyah Gate", 
      cat: "Heritage / Storytelling", 
      img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1200",
      accent: "#E30613" 
    },
  ];

  return (
    <section id="portfolio" className="py-32 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
        <div>
          <span className="text-brand-red text-xs font-black tracking-[0.3em] uppercase mb-4 block">Selected Works</span>
          <h2 className="text-[60px] md:text-[110px] font-black text-white uppercase leading-tight">
            Cinematic <br /> <span className="text-brand-red">Stories</span>
          </h2>
        </div>
        <button className="hidden md:flex items-center gap-3 text-white/30 hover:text-white transition-all group font-manrope font-black uppercase tracking-[0.2em] text-[10px] border-b border-white/10 pb-2">
          See All Projects <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-12 max-w-7xl mx-auto px-6">
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2 }}
            className="group cursor-pointer"
          >
            <div className="relative aspect-video rounded-[40px] overflow-hidden mb-6">
              <img 
                src={project.img} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity" />
              
              <div className="absolute bottom-8 left-8 transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <button className="w-16 h-16 rounded-full bg-brand-red text-white flex items-center justify-center hover:scale-110 transition-transform">
                  <Play fill="white" size={24} />
                </button>
              </div>
            </div>
            
            <div className="flex justify-between items-start">
              <div>
                <p className="text-brand-red text-xs uppercase tracking-widest mb-1 font-bold">{project.cat}</p>
                <h3 className="text-3xl font-display text-white uppercase">{project.title}</h3>
              </div>
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-brand-red group-hover:border-brand-red transition-all">
                <ArrowRight className="transform -rotate-45 group-hover:rotate-0 transition-transform text-white" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { num: "01", title: "Discover", desc: "We dive deep into your brand DNA and market landscape to unearth strategic insights." },
    { num: "02", title: "Create", desc: "Our creative team conceptualizes unique concepts, blending artistry with technical innovation." },
    { num: "03", title: "Produce", desc: "Executing with precision, we bring concepts to life through high-end cinematic production." },
    { num: "04", title: "Scale", desc: "We amplify your message across platforms, optimizing for reach and enduring impact." },
  ];

  return (
    <section className="py-32 relative bg-dark-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <span className="text-brand-red text-sm font-bold tracking-widest uppercase mb-4 block">Our Process</span>
          <h2 className="text-5xl md:text-7xl font-display text-white uppercase">How We <span className="text-brand-red">Build</span> Excellence</h2>
        </div>

        <div className="relative grid md:grid-cols-4 gap-12">
          <div className="absolute top-10 left-0 w-full h-[1px] bg-white/10 hidden md:block" />
          
          {steps.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="relative pt-20"
            >
              <div className="absolute top-0 left-0 w-20 h-20 bg-brand-red/10 rounded-full flex items-center justify-center border border-brand-red/20 group hover:bg-brand-red transition-all">
                <span className="font-display text-4xl text-brand-red group-hover:text-white transition-colors">{step.num}</span>
              </div>
              <h4 className="text-2xl mb-4 text-white uppercase font-display">{step.title}</h4>
              <p className="text-white/40 leading-relaxed text-sm font-manrope">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Showreel = () => {
  return (
    <section id="showreel" className="py-32 relative overflow-hidden group">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=2000" 
          alt="Showreel BG" 
          className="w-full h-full object-cover grayscale opacity-20 transition-transform duration-[20s] group-hover:scale-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-transparent to-dark-bg" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="inline-flex flex-col items-center"
        >
          <button className="w-32 h-32 rounded-full glass-red flex items-center justify-center mb-12 hover:scale-110 transition-transform group/btn red-glow">
            <Play fill="white" size={48} className="group-hover/btn:scale-110 transition-transform" />
          </button>
          
          <h2 className="text-6xl md:text-9xl mb-6 tracking-wide font-display text-white uppercase">See Ideas <span className="text-brand-red italic opacity-60">In Motion</span></h2>
          <p className="text-xl text-white/60 font-manrope max-w-2xl mx-auto uppercase tracking-widest font-light">Experience the SEYAM standard '24</p>
        </motion.div>
      </div>
    </section>
  );
};

const LogoMarquee = () => {
  const logos = [
    "NEOM", "RIYADH SEASON", "ARAMCO", "ALULA", "RED SEA GLOBAL", "DIRIYAH", "STC", "ROSHN"
  ];

  return (
    <div className="py-20 border-y border-white/5 overflow-hidden bg-dark-bg/50">
      <div className="flex animate-marquee gap-24 whitespace-nowrap px-12">
        {[...logos, ...logos].map((logo, i) => (
          <span 
            key={i} 
            className="text-4xl md:text-7xl font-display text-white/10 hover:text-brand-red transition-colors cursor-default tracking-widest"
          >
            {logo}
          </span>
        ))}
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="pt-32 pb-12 bg-dark-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-32">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-brand-red rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden red-glow"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[80px] -mr-32 -mt-32" />
          <h2 className="text-[60px] md:text-[110px] mb-12 max-w-4xl mx-auto font-black leading-none font-display text-white uppercase">
            Let’s Build Something <br /> <span className="text-outline-red !-webkit-text-stroke-white opacity-40">Unforgettable</span>
          </h2>
          <button className="px-12 py-6 bg-white text-black font-manrope font-black text-sm uppercase tracking-widest rounded-full hover:scale-105 transition-all shadow-xl hover:shadow-2xl">
            Start Your Story
          </button>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12 border-t border-white/10 pt-20">
        <div className="md:col-span-4">
          <div className="flex gap-3 items-center mb-8">
            <div className="flex gap-2">
              <div className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase tracking-widest text-white/40 font-bold">Strategy</div>
              <div className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase tracking-widest text-white/40 font-bold">Production</div>
              <div className="px-3 py-1 bg-brand-red/10 border border-brand-red/40 rounded-full text-[10px] uppercase tracking-widest text-brand-red font-bold">Scale</div>
            </div>
          </div>
          <a href="#" className="flex items-center gap-2 mb-8 group">
            <div className="w-8 h-8 bg-brand-red rounded-sm flex items-center justify-center transform group-hover:rotate-12 transition-transform">
              <span className="text-white font-display text-xl">S</span>
            </div>
            <span className="text-2xl font-display tracking-widest text-white">SEYAM</span>
          </a>
        </div>

        <div className="md:col-span-4 flex flex-col items-center justify-center">
          <div className="w-20 h-20 rounded-full border border-brand-red flex items-center justify-center group cursor-pointer hover:bg-brand-red/10 transition-all red-glow-hover">
            <Play fill="currentColor" className="text-brand-red ml-1" size={24} />
          </div>
          <span className="mt-4 text-[10px] uppercase tracking-[0.4em] font-black text-white/30">View Showreel</span>
        </div>

        <div className="md:col-span-4 flex justify-end items-center gap-8">
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-[0.2em] font-black text-white/20 mb-2">Let's talk</p>
            <p className="text-lg font-manrope font-black truncate">hello@seyam.agency</p>
          </div>
          <div className="w-[1px] h-12 bg-white/10"></div>
          <div className="flex gap-6">
            {["IG", "TW", "LN"].map((social) => (
              <span key={social} className="text-[10px] font-black text-white/30 hover:text-white cursor-pointer transition-colors tracking-widest">{social}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 mt-12 flex justify-center border-t border-white/5">
        <p className="text-white/10 text-[10px] font-manrope font-bold tracking-widest uppercase">
          © {new Date().getFullYear()} SEYAM PRODUCTION. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
};

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen bg-dark-bg selection:bg-brand-red selection:text-white">
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -200 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-dark-bg flex flex-col items-center justify-center overflow-hidden"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [1, 1.2, 1], opacity: 1 }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-24 h-24 bg-brand-red rounded-lg flex items-center justify-center overflow-hidden"
            >
              <img
                src="/IMG/Logo.png"
                alt="SEYAM Logo"
                className="w-16 h-16 object-contain"
              />
            </motion.div>
            <motion.div 
               initial={{ width: 0 }}
               animate={{ width: "200px" }}
               className="h-[2px] bg-brand-red mt-12 rounded-full"
            />
            <p className="mt-4 font-display tracking-[0.5em] text-white/20 text-xs translate-x-[0.25em]">LOADING SEYAM</p>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Process />
      <Showreel />
      
      <section className="py-32 bg-dark-bg overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-red/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-24">
            <div>
              <span className="text-brand-red text-sm font-bold tracking-widest uppercase mb-4 block">Why SEYAM</span>
              <h2 className="text-6xl md:text-8xl mb-8 leading-none font-display text-white uppercase">The Vision <br /> Beyond <br /> <span className="text-brand-red">The Frame</span></h2>
            </div>
            <div className="flex flex-col justify-center space-y-12">
              {[
                { title: "Strategy First", desc: "We don't just film; we engineer content that maps back to your business objectives and ROI." },
                { title: "Premium Execution", desc: "Using the world's most advanced cinema tools and post-production techniques." },
                { title: "Cultural Mastery", desc: "Native insights into the nuances of the Saudi market, tailored for a global stage." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className="group"
                >
                  <h4 className="text-3xl mb-4 group-hover:text-brand-red transition-colors flex items-center gap-4 font-display text-white uppercase">
                    <span className="text-white/10 font-display text-5xl">0{i+1}</span>
                    {item.title}
                  </h4>
                  <p className="text-white/40 leading-relaxed font-manrope">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <LogoMarquee />
      <Footer />
      
      <CustomCursor />
    </div>
  );
}

