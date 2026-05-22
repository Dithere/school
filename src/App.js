import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  GraduationCap, 
  Layers, 
  Calendar, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Award, 
  Users, 
  Sparkles, 
  ChevronRight, 
  Menu, 
  X, 
  MessageSquare, 
  CheckCircle, 
  ArrowRight, 
  Play, 
  Volleyball, 
  Compass, 
  Globe, 
  Coffee, 
  ShieldCheck, 
  TrendingUp,
  Sliders,
  Tv
} from 'lucide-react';

const COUNTER_DATA = [
  { id: 1, target: 1250, label: "Enrolled Students", suffix: "+", icon: Users },
  { id: 2, target: 98, label: "Expert Faculty Members", suffix: "% Ph.D", icon: GraduationCap },
  { id: 3, target: 45, label: "Global Achievements", suffix: "+ Awards", icon: Award },
  { id: 4, target: 15, label: "Elite Facilities Labs", suffix: " Active", icon: Layers }
];

const FACILITIES_DATA = [
  {
    id: 'classrooms',
    title: "Smart Classrooms",
    tagline: "Cognitive Learning Environments",
    description: "Equipped with high-definition laser projectors, surround sound, and interactive dual-OS touch panel displays supporting real-time collaborative whiteboarding.",
    longDescription: "Our learning spaces are designed around ergonomics and focus. With dynamic automated LED circadian lighting and localized fresh air filtration, students maintain peak cognitive performance throughout their sessions.",
    features: ["Interactive 8K Projectors", "Dynamic Circadian Lighting", "Ergonomic Aero-Chairs", "Acoustic Dampening Walls"],
    icon: Tv,
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=1200",
    color: "from-blue-600/20 to-indigo-600/20"
  },
  {
    id: 'labs',
    title: "Quantum & Robotics Labs",
    tagline: "Incubating Future Scientists",
    description: "Full research setups for chemistry, high-performance computing, advanced drone prototyping, and mechanical robotics design.",
    longDescription: "Featuring standard industrial-grade chemical hoods, modern spectrographs, standard 3D printers, VR design stations, and micro-controller staging panels for advanced robotics workshops.",
    features: ["Industrial 3D Printers", "VR Spatial Modeling Kits", "Gas & Laser Spectrometer", "Micro-controller Staging"],
    icon: Sliders,
    image: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&q=80&w=1200",
    color: "from-cyan-600/20 to-blue-600/20"
  },
  {
    id: 'library',
    title: "Infinite Knowledge Library",
    tagline: "Bridging Classical and Digital Literature",
    description: "An architectural marvel housing over 45,000 physical volumes alongside ultra-fast terminals accessing international research databases.",
    longDescription: "Silent reading vaults, private acoustic pods for collaborative group projects, and comfortable lounge setups designed for uninterrupted exploration and deep learning state.",
    features: ["45,000+ Physical Texts", "IEEE & JSTOR Access", "Silent Research Vaults", "Personal Study Pods"],
    icon: BookOpen,
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=1200",
    color: "from-indigo-600/20 to-purple-600/20"
  },
  {
    id: 'sports',
    title: "Olympic-Standard Sports Complex",
    tagline: "Fostering Athletic Excellence",
    description: "Featuring a heated 50m indoor swimming pool, multi-sport indoor stadium with maple wood flooring, and FIFA-certified turf field.",
    longDescription: "Our sports complex integrates high-definition kinematic movement analysis trackers and on-site physical therapists to optimize safety, fitness tracking, and competitive preparation.",
    features: ["50m Heated Indoor Pool", "Maple-wood Basketball Arena", "Kinematic Tracking Cam", "On-site Physical Therapists"],
    icon: Volleyball,
    image: "https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?auto=format&fit=crop&q=80&w=1200",
    color: "from-sky-600/20 to-blue-600/20"
  },
  {
    id: 'transport',
    title: "Smart Eco-Transportation",
    tagline: "Safe, Carbon-Neutral Transit",
    description: "A secure, fully electric bus fleet equipped with real-time AI route monitoring, bio-metric attendance, and dynamic child tracking.",
    longDescription: "Parents can monitor precise locations using the dedicated parent mobile app. Drivers pass regular safety audits, and each bus is fully air-conditioned with modern safety locks.",
    features: ["100% Electric EV Bus Fleet", "Live GPS & Parent App Sync", "Biometric Presence Check", "Speed-governed Autonomous Safety"],
    icon: Compass,
    image: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&q=80&w=1200",
    color: "from-emerald-600/20 to-blue-600/20"
  },
  {
    id: 'cafeteria',
    title: "Culinary Nutrition Café",
    tagline: "Scientifically Crafted Gourmet Meals",
    description: "Chef-driven dynamic menu balancing organic ingredients, macro-nutrient density, and interactive culinary lessons for kids.",
    longDescription: "Our nutritional kitchen is fully nut-free, supporting gluten-free alternatives. Meals are custom-curated with input from professional pediatric dieticians to fuel brain health and physical growth.",
    features: ["100% Organic Local Sourcing", "Nut-Free Safe Kitchen", "Dietician-Curated Menus", "Zero Waste Circular System"],
    icon: Coffee,
    image: "https://images.unsplash.com/photo-1567521464027-f127ff144326?auto=format&fit=crop&q=80&w=1200",
    color: "from-amber-600/20 to-orange-600/20"
  }
];

const EVENTS_DATA = [
  {
    id: 1,
    title: "Aether World Science & Innovation Expo 2026",
    tagline: "Unveiling Tomorrow's Core Technologies",
    date: "November 14, 2026",
    category: "Academic",
    status: "Upcoming",
    featured: true,
    description: "The grandest annual exhibition where our elite student researchers unveil their physical prototype solutions addressing climate tech, artificial intelligence, and biomedical hardware.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: 2,
    title: "Symphony of Lights: Annual Music & Arts Fest",
    tagline: "Visual and Orchestral Spectacle",
    date: "December 18, 2026",
    category: "Cultural",
    status: "Upcoming",
    featured: false,
    description: "An elegant night of symphonic orchestras, modern live theatrical drama, digital projection mapping arts, and abstract sculpture exhibits crafted entirely by students.",
    image: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "Inter-School Cybernetics Championship 2026",
    tagline: "The Ultimate Tech Battleground",
    date: "October 05, 2026",
    category: "Technology",
    status: "Upcoming",
    featured: false,
    description: "Bringing over 30 global international schools to compete in live cyber defense capture-the-flag competitions, robot autonomous combat, and fast-paced algorithmic hackathons.",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    title: "Grand Alumni Leadership Roundtable",
    tagline: "Guiding the Next Gen Elite Leaders",
    date: "August 28, 2025",
    category: "Networking",
    status: "Past",
    featured: false,
    description: "A high-profile panel featuring successful graduates, tech founders, research scientists, and policymakers sharing insights about the modern dynamic global workspace.",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 5,
    title: "Aether Athletics Championship Games",
    tagline: "Breaking Records, Forging Bonds",
    date: "February 12, 2025",
    category: "Sports",
    status: "Past",
    featured: false,
    description: "Our signature intra-academy athletic tournament involving track records, deep-water relay relays, and tactical field strategy games pushing speed and teamwork limitations.",
    image: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&q=80&w=800"
  }
];

const TESTIMONIALS = [
  {
    name: "Dr. Sarah Jenkins",
    role: "Parent of Grade 11 Student",
    quote: "Aether Academy has redefined what high-school education can achieve. The quantum research labs and personal guidance have enabled my daughter to publish an IEEE paper before college.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
  },
  {
    name: "Maximilian Zhao",
    role: "Aether Alumni '24 (Now at Stanford)",
    quote: "The computational mindset, creative freedom, and global hackathons at Aether placed me leagues ahead. The focus isn't just grades, it's deep human leadership and technological mastery.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  }
];

export default function App() {
  const [activePage, setActivePage] = useState('home'); // 'home' | 'facilities' | 'events' | 'contact'
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);
  const [leadForm, setLeadForm] = useState({
    studentName: '',
    parentName: '',
    mobile: '',
    grade: 'Grade 9'
  });

  // Track scroll depth to change navbar blur/solidity
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lead Form Trigger Logic: 6 seconds initial popup
  useEffect(() => {
    const hasSubmitted = localStorage.getItem('leadFormSubmitted');
    if (hasSubmitted) return;

    const closedAt = localStorage.getItem('leadFormClosedAt');
    const now = Date.now();

    const triggerPopup = () => {
      setLeadModalOpen(true);
    };

    if (closedAt) {
      const timeSinceClose = now - parseInt(closedAt, 10);
      if (timeSinceClose > 60000) {
        // More than 60 seconds elapsed since user closed the modal
        const timer = setTimeout(triggerPopup, 3000);
        return () => clearTimeout(timer);
      }
    } else {
      // First time user loading the page
      const timer = setTimeout(triggerPopup, 6000);
      return () => clearTimeout(timer);
    }
  }, [formSubmitted]);

  // Handle lead submission
  const handleLeadSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('leadFormSubmitted', 'true');
    setFormSubmitted(true);
    // Fake server call delay, then close modal
    setTimeout(() => {
      setLeadModalOpen(false);
      // reset forms
      setLeadForm({ studentName: '', parentName: '', mobile: '', grade: 'Grade 9' });
    }, 2500);
  };

  // Close Lead Form
  const closeLeadModal = () => {
    localStorage.setItem('leadFormClosedAt', Date.now().toString());
    setLeadModalOpen(false);
  };

  const handleApplyNowCTA = () => {
    setLeadModalOpen(true);
  };

  const handleExploreCampusCTA = () => {
    setActivePage('facilities');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-600 selection:text-white overflow-x-hidden scroll-smooth">
      
      {/* Background glowing dynamic meshes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[50%] rounded-full bg-gradient-to-tr from-blue-900/15 via-blue-600/5 to-transparent blur-[120px]" />
        <div className="absolute top-[30%] right-[-10%] w-[50%] h-[60%] rounded-full bg-gradient-to-br from-indigo-900/10 via-purple-600/5 to-transparent blur-[150px]" />
        <div className="absolute bottom-[10%] left-[5%] w-[45%] h-[50%] rounded-full bg-gradient-to-bl from-cyan-900/15 via-blue-500/5 to-transparent blur-[130px]" />
      </div>

      {}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/60 py-3 shadow-lg shadow-blue-950/20' 
          : 'bg-transparent py-5 border-b border-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo */}
            <div 
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => { setActivePage('home'); window.scrollTo({top: 0, behavior: 'smooth'}); }}
            >
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30 overflow-hidden">
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <GraduationCap className="w-6 h-6 z-10" />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-blue-400 bg-clip-text text-transparent">
                  AETHER
                </span>
                <span className="block text-[9px] uppercase tracking-[0.25em] text-blue-400 font-semibold">
                  ACADEMY
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              {['home', 'facilities', 'events', 'contact'].map((page) => (
                <button
                  key={page}
                  onClick={() => {
                    setActivePage(page);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="relative py-2 text-sm font-medium tracking-wide transition-colors duration-300 capitalize focus:outline-none"
                >
                  <span className={activePage === page ? 'text-blue-400 font-semibold' : 'text-slate-300 hover:text-white'}>
                    {page}
                  </span>
                  {activePage === page && (
                    <motion.span 
                      layoutId="navUnderline"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:flex items-center gap-4">
              <button 
                onClick={handleApplyNowCTA}
                className="relative px-5 py-2.5 rounded-xl font-semibold text-sm text-white overflow-hidden group transition-all duration-300 active:scale-95"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-300 group-hover:opacity-90" />
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10 flex items-center gap-2">
                  Admissions Open 2026
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </div>

            {/* Mobile Menu Hamburger */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-300 focus:outline-none"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-slate-950 border-b border-slate-800"
            >
              <div className="px-4 pt-2 pb-6 space-y-2">
                {['home', 'facilities', 'events', 'contact'].map((page) => (
                  <button
                    key={page}
                    onClick={() => {
                      setActivePage(page);
                      setMobileMenuOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium capitalize transition-colors ${
                      activePage === page 
                        ? 'bg-blue-600/10 text-blue-400 border-l-4 border-blue-500' 
                        : 'text-slate-300 hover:bg-slate-900'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <div className="pt-4 px-4">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleApplyNowCTA();
                    }}
                    className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl text-center font-bold text-white shadow-lg shadow-blue-500/20 active:scale-95 transition-transform"
                  >
                    Admissions Open 2026
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <div className="pt-20">
        {/* Render pages dynamically based on activePage state */}
        {activePage === 'home' && (
          <div>
            {}
            <section className="relative min-h-screen flex items-center justify-center pt-8 pb-16 overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  {/* Left Hero Column */}
                  <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-900/40 border border-blue-500/30 text-blue-300 text-xs sm:text-sm font-semibold tracking-wide"
                    >
                      <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                      Global Admissions Open For Cohort 2026
                    </motion.div>

                    <motion.h1 
                      initial={{ opacity: 0, y: 25 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.15 }}
                      className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-none"
                    >
                      <span className="block text-white">Nurturing Elite</span>
                      <span className="block mt-2 bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-300 bg-clip-text text-transparent">
                        Global Innovators & Leaders
                      </span>
                    </motion.h1>

                    <motion.p 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className="text-base sm:text-xl text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light"
                    >
                      Welcome to Aether Academy. We combine rigorous Stanford-inspired engineering science, dynamic art exploration, and advanced leadership programs in an elite glassmorphism campus.
                    </motion.p>

                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.45 }}
                      className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
                    >
                      <button 
                        onClick={handleApplyNowCTA}
                        className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 text-white font-bold shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 transform hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
                      >
                        Apply Online Now
                      </button>
                      <button 
                        onClick={handleExploreCampusCTA}
                        className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-200 hover:text-white hover:bg-slate-800 font-bold flex items-center justify-center gap-2 transform hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
                      >
                        Explore Campus Facilities
                        <ChevronRight className="w-5 h-5 text-blue-400" />
                      </button>
                    </motion.div>

                    {/* Stats mini grid inside Hero */}
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 1, delay: 0.6 }}
                      className="grid grid-cols-3 gap-4 pt-6 max-w-md mx-auto lg:mx-0 border-t border-slate-800/60"
                    >
                      <div>
                        <span className="block text-2xl font-black text-white">100%</span>
                        <span className="text-xs text-slate-400 tracking-wider">Ivy Placement</span>
                      </div>
                      <div className="border-x border-slate-800/60 px-4">
                        <span className="block text-2xl font-black text-white">1:8</span>
                        <span className="text-xs text-slate-400 tracking-wider">Faculty Ratio</span>
                      </div>
                      <div>
                        <span className="block text-2xl font-black text-white">45+</span>
                        <span className="text-xs text-slate-400 tracking-wider">Tech Patents</span>
                      </div>
                    </motion.div>
                  </div>

                  {/* Right Hero Column: Premium Interactive Illustration & Floating Glass Cards */}
                  <div className="lg:col-span-5 relative">
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 1 }}
                      className="relative z-10 mx-auto max-w-[420px] lg:max-w-none aspect-square rounded-[2rem] overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl shadow-blue-950/40"
                    >
                      <img 
                        src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800" 
                        alt="Elite Academic Campus" 
                        className="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                    </motion.div>

                    {/* Floating Glass Card 1 */}
                    <motion.div 
                      animate={{ y: [0, -12, 0] }}
                      transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                      className="absolute top-10 -left-6 lg:-left-12 z-20 p-4 rounded-2xl bg-slate-900/75 backdrop-blur-xl border border-blue-500/20 shadow-xl max-w-[180px]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                          <Award className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 font-medium">Ranked #1</p>
                          <p className="text-sm font-bold text-white">STEM School</p>
                        </div>
                      </div>
                    </motion.div>

                    {/* Floating Glass Card 2 */}
                    <motion.div 
                      animate={{ y: [0, 15, 0] }}
                      transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                      className="absolute bottom-12 -right-4 lg:-right-8 z-20 p-4 rounded-2xl bg-slate-950/85 backdrop-blur-xl border border-indigo-500/20 shadow-2xl max-w-[200px]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                          <GraduationCap className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 font-medium">Global Alums</p>
                          <p className="text-xs font-bold text-slate-200">Stanford, MIT, Oxford</p>
                        </div>
                      </div>
                    </motion.div>

                    {/* Orbit circles visual glow decorator */}
                    <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-slate-800/40 rounded-full pointer-events-none animate-[spin_50s_linear_infinite]" />
                    <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-dashed border-slate-800/30 rounded-full pointer-events-none animate-[spin_80s_linear_infinite_reverse]" />
                  </div>

                </div>
              </div>
            </section>

            {}
            <section className="relative py-24 bg-slate-950 border-t border-slate-900">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  
                  {/* Left Column: Visual Grid of Core Principles */}
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800/60 hover:border-blue-500/30 transition-all duration-300">
                        <div className="w-12 h-12 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-400 mb-4">
                          <Compass className="w-6 h-6" />
                        </div>
                        <h4 className="text-lg font-bold text-white mb-2">Scientific Rigor</h4>
                        <p className="text-sm text-slate-400">High computational reasoning classes, artificial intelligence pipelines, and astrophysics courses.</p>
                      </div>

                      <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800/60 hover:border-indigo-500/30 transition-all duration-300 translate-y-4">
                        <div className="w-12 h-12 rounded-xl bg-indigo-600/10 flex items-center justify-center text-indigo-400 mb-4">
                          <Globe className="w-6 h-6" />
                        </div>
                        <h4 className="text-lg font-bold text-white mb-2">Global Vision</h4>
                        <p className="text-sm text-slate-400">Collaborating with international research summits and organizing dynamic overseas mentorship networks.</p>
                      </div>

                      <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800/60 hover:border-cyan-500/30 transition-all duration-300">
                        <div className="w-12 h-12 rounded-xl bg-cyan-600/10 flex items-center justify-center text-cyan-400 mb-4">
                          <Sparkles className="w-6 h-6" />
                        </div>
                        <h4 className="text-lg font-bold text-white mb-2">Creative Core</h4>
                        <p className="text-sm text-slate-400">Acoustic instrument masterclasses, cinematic arts, and professional stage performance theatres.</p>
                      </div>

                      <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800/60 hover:border-purple-500/30 transition-all duration-300 translate-y-4">
                        <div className="w-12 h-12 rounded-xl bg-purple-600/10 flex items-center justify-center text-purple-400 mb-4">
                          <ShieldCheck className="w-6 h-6" />
                        </div>
                        <h4 className="text-lg font-bold text-white mb-2">Character First</h4>
                        <p className="text-sm text-slate-400">Deep ethical training, global policy modeling, emotional intelligence, and empathetic collaboration frameworks.</p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Narrative and Counters */}
                  <div className="space-y-8">
                    <div>
                      <span className="text-xs uppercase tracking-[0.25em] text-blue-400 font-bold block mb-2">
                        CHAMPIONING THE NEXT AGE OF LEARNERS
                      </span>
                      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                        Inspiring Critical Thinking & Creative Mastery Since 2012
                      </h2>
                    </div>

                    <p className="text-slate-400 text-lg font-light leading-relaxed">
                      At Aether Academy, learning is active, dynamic, and deep. We replace conventional rote-memorization with structural first-principles engineering and artistic creative expressions. Our students design rocket engines, author novels, and curate global charitable projects under one supportive ecosystem.
                    </p>

                    {/* Stats Counter Display Grid */}
                    <div className="grid grid-cols-2 gap-6 pt-6 border-t border-slate-800/60">
                      {COUNTER_DATA.map((item) => {
                        const IconComponent = item.icon;
                        return (
                          <div key={item.id} className="flex items-start gap-3">
                            <div className="mt-1 p-2 rounded-lg bg-blue-500/10 text-blue-400">
                              <IconComponent className="w-5 h-5" />
                            </div>
                            <div>
                              <div className="text-2xl sm:text-3xl font-extrabold text-white">
                                {item.target}{item.suffix}
                              </div>
                              <div className="text-xs sm:text-sm text-slate-400 font-medium tracking-wide">
                                {item.label}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {}
            <section className="py-24 bg-slate-900/40 relative border-t border-slate-900">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* Header info */}
                <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
                  <div>
                    <span className="text-xs uppercase tracking-[0.25em] text-blue-400 font-bold block mb-2">
                      EXCLUSIVE AMENITIES
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                      A Campus From The Future
                    </h2>
                  </div>
                  <button
                    onClick={() => {
                      setActivePage('facilities');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300 hover:text-white transition-all group"
                  >
                    View All 6 State-of-Art Facilities
                    <ArrowRight className="w-4 h-4 text-blue-400 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Grid preview of top 4 facilities */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {FACILITIES_DATA.slice(0, 4).map((fac) => {
                    const FacIcon = fac.icon;
                    return (
                      <div 
                        key={fac.id}
                        onClick={() => {
                          setActivePage('facilities');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="group relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800/80 hover:border-blue-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-950/20 cursor-pointer"
                      >
                        {/* Facility Image and dynamic tint */}
                        <div className="h-64 sm:h-72 w-full overflow-hidden relative">
                          <img 
                            src={fac.image} 
                            alt={fac.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />
                          <div className="absolute top-4 left-4 p-2 rounded-xl bg-slate-950/80 backdrop-blur-md border border-slate-800 text-blue-400">
                            <FacIcon className="w-5 h-5" />
                          </div>
                        </div>

                        {/* Text Information block */}
                        <div className="p-6 sm:p-8 space-y-3">
                          <span className="text-xs text-blue-400 tracking-widest font-bold uppercase">{fac.tagline}</span>
                          <h3 className="text-2xl font-bold text-white group-hover:text-blue-300 transition-colors">
                            {fac.title}
                          </h3>
                          <p className="text-sm text-slate-400 leading-relaxed font-light">
                            {fac.description}
                          </p>
                          <div className="flex flex-wrap gap-2 pt-2">
                            {fac.features.slice(0, 2).map((feat, idx) => (
                              <span key={idx} className="text-xs px-2.5 py-1 rounded-md bg-slate-800/60 text-slate-300 border border-slate-700/40">
                                {feat}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>
            </section>

            {}
            <section className="py-24 bg-slate-950 relative border-t border-slate-900">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* Section title */}
                <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
                  <div>
                    <span className="text-xs uppercase tracking-[0.25em] text-blue-400 font-bold block mb-2">
                      UPCOMING ENGAGEMENTS
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                      Experience Aether Life
                    </h2>
                  </div>
                  <button
                    onClick={() => {
                      setActivePage('events');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300 hover:text-white transition-all group"
                  >
                    View All Live Events
                    <ArrowRight className="w-4 h-4 text-blue-400 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Mini Events showcasing row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {EVENTS_DATA.slice(0, 3).map((evt) => (
                    <div 
                      key={evt.id}
                      onClick={() => {
                        setActivePage('events');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="group flex flex-col justify-between p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/20 hover:bg-slate-900/85 transition-all duration-300 cursor-pointer"
                    >
                      <div className="space-y-4">
                        <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-950">
                          <img 
                            src={evt.image} 
                            alt={evt.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <span className="absolute top-2 left-2 text-[10px] font-bold uppercase tracking-wider bg-blue-600 text-white px-2 py-1 rounded-md">
                            {evt.category}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-blue-400">
                          <Calendar className="w-4 h-4" />
                          <span>{evt.date}</span>
                        </div>
                        <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
                          {evt.title}
                        </h3>
                        <p className="text-sm text-slate-400 line-clamp-2">
                          {evt.description}
                        </p>
                      </div>
                      <div className="pt-4 mt-4 border-t border-slate-800/60 flex items-center justify-between text-xs text-blue-400 font-semibold">
                        <span>Details & Registration</span>
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </section>

            {}
            <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900 border-t border-slate-900">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-16">
                  <span className="text-xs uppercase tracking-[0.25em] text-blue-400 font-bold block mb-2">
                    GLOBAL REPUTATION
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                    Trusted By Elite Thinkers & Innovators
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                  {TESTIMONIALS.map((t, idx) => (
                    <div 
                      key={idx}
                      className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800/80 relative flex flex-col justify-between"
                    >
                      <span className="absolute top-6 right-8 text-7xl font-serif text-blue-500/10 pointer-events-none">“</span>
                      <p className="text-slate-300 text-base leading-relaxed italic mb-6 z-10 font-light">
                        "{t.quote}"
                      </p>
                      <div className="flex items-center gap-4">
                        <img 
                          src={t.avatar} 
                          alt={t.name} 
                          className="w-12 h-12 rounded-full object-cover border border-blue-500/20"
                        />
                        <div>
                          <h4 className="text-sm font-bold text-white">{t.name}</h4>
                          <p className="text-xs text-slate-400">{t.role}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {}
            <section className="py-20 relative overflow-hidden bg-slate-950 border-t border-slate-900">
              {/* Radial blue decorative lighting backdrop */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.08)_0%,transparent_70%)]" />
              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                
                <div className="p-8 sm:p-12 md:p-16 rounded-3xl bg-gradient-to-r from-blue-950/40 via-indigo-950/20 to-blue-950/40 border border-blue-500/20 backdrop-blur-md space-y-8">
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                    Secure Your Future. <br className="hidden sm:inline" />
                    Admissions Are Live For <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Cohort 2026</span>
                  </h2>
                  <p className="text-slate-300 text-sm sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
                    Space is strictly limited to 150 students per cohort to maintain an optimal 1:8 dynamic instruction ratio. Secure your interview booking today.
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                    <button
                      onClick={handleApplyNowCTA}
                      className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 rounded-xl text-white font-bold tracking-wide shadow-xl shadow-blue-500/20 hover:shadow-blue-500/40 transition-all duration-300 active:scale-95"
                    >
                      Book Admissions Call
                    </button>
                    <button
                      onClick={() => {
                        setActivePage('contact');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-full sm:w-auto px-8 py-4 bg-slate-900/95 border border-slate-800 text-slate-200 hover:text-white rounded-xl font-bold transition-colors duration-300"
                    >
                      Contact Us Directly
                    </button>
                  </div>
                </div>

              </div>
            </section>
          </div>
        )}

        {activePage === 'facilities' && (
          <div className="py-12 sm:py-20 bg-slate-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              {/* Page Title Header */}
              <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
                <span className="text-xs uppercase tracking-[0.25em] text-blue-400 font-bold block">
                  STATE-OF-THE-ART SHOWCASE
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-none">
                  Aether Scientific Facilities
                </h1>
                <p className="text-slate-400 text-base sm:text-xl font-light">
                  Explore how our world-class visual, sports, scientific, and collaborative physical architectures inspire premium creative thought.
                </p>
              </div>

              {/* alternating detailed display lists */}
              <div className="space-y-24">
                {FACILITIES_DATA.map((fac, idx) => {
                  const FacIcon = fac.icon;
                  const isEven = idx % 2 === 0;
                  return (
                    <div 
                      key={fac.id}
                      className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                        isEven ? '' : 'lg:flex-row-reverse'
                      }`}
                    >
                      {/* Image Frame Column */}
                      <div className={`lg:col-span-6 relative ${!isEven ? 'lg:order-2' : ''}`}>
                        <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-slate-900 border border-slate-800 shadow-2xl">
                          <img 
                            src={fac.image} 
                            alt={fac.title} 
                            className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-700 hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />
                          
                          {/* Floating feature helper tags inside photo */}
                          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                            {fac.features.map((item, fIdx) => (
                              <span key={fIdx} className="text-[10px] sm:text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-950/80 backdrop-blur-md border border-slate-800 text-slate-300">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                        {/* Glow ornament */}
                        <div className="absolute -z-10 -bottom-6 -right-6 w-48 h-48 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />
                      </div>

                      {/* Info Description Column */}
                      <div className={`lg:col-span-6 space-y-6 ${!isEven ? 'lg:order-1' : ''}`}>
                        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400">
                          <FacIcon className="w-5 h-5 text-cyan-400" />
                          <span>{fac.tagline}</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                          {fac.title}
                        </h2>
                        <p className="text-slate-300 text-base sm:text-lg font-light leading-relaxed">
                          {fac.description}
                        </p>
                        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                          {fac.longDescription}
                        </p>

                        <div className="pt-4 border-t border-slate-900 grid grid-cols-2 gap-4">
                          {fac.features.map((feat, fIndex) => (
                            <div key={fIndex} className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>

                        <div className="pt-4">
                          <button
                            onClick={handleApplyNowCTA}
                            className="px-6 py-3 rounded-xl bg-blue-600/10 border border-blue-500/20 hover:bg-blue-600/20 text-blue-400 font-bold transition-all text-sm"
                          >
                            Inquire for Private Visit
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>

            </div>
          </div>
        )}

        {activePage === 'events' && (
          <div className="py-12 sm:py-20 bg-slate-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              {/* Header block */}
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <span className="text-xs uppercase tracking-[0.25em] text-blue-400 font-bold block">
                  AETHER HAPPENINGS
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-none">
                  Academy Events & Symposia
                </h1>
                <p className="text-slate-400 text-base sm:text-xl font-light">
                  Join our interactive knowledge hubs, hackathons, open science fairs, and global alumni roundtables shaping education frontiers.
                </p>
              </div>

              {/* Featured Event Banner component */}
              <div className="mb-20">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-yellow-400" />
                  Featured Signature Event
                </h2>
                {(() => {
                  const featuredEvt = EVENTS_DATA.find(e => e.featured) || EVENTS_DATA[0];
                  return (
                    <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 to-indigo-950 border border-blue-500/30 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10">
                      
                      {/* Left Column Text Info */}
                      <div className="lg:col-span-7 space-y-6">
                        <span className="px-3 py-1 text-xs uppercase font-bold tracking-wider bg-blue-500 text-white rounded-md inline-block">
                          {featuredEvt.category}
                        </span>
                        <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                          {featuredEvt.title}
                        </h3>
                        <p className="text-sm sm:text-base text-blue-300 font-medium">
                          {featuredEvt.tagline}
                        </p>
                        <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
                          {featuredEvt.description}
                        </p>
                        <div className="flex items-center gap-6 text-xs sm:text-sm text-slate-300">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-blue-400" />
                            <span>{featuredEvt.date}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-blue-400" />
                            <span>09:00 AM - 04:30 PM EST</span>
                          </div>
                        </div>
                        <div className="pt-2">
                          <button
                            onClick={handleApplyNowCTA}
                            className="px-6 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-blue-500/25 active:scale-95 transition-all text-sm"
                          >
                            Reserve Guest Admission Ticket
                          </button>
                        </div>
                      </div>

                      {/* Right Column Image */}
                      <div className="lg:col-span-5 relative">
                        <div className="rounded-2xl overflow-hidden aspect-video lg:aspect-square bg-slate-950 border border-slate-800 shadow-xl">
                          <img 
                            src={featuredEvt.image} 
                            alt={featuredEvt.title} 
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                          />
                        </div>
                      </div>

                    </div>
                  );
                })()}
              </div>

              {/* Event Timeline (Categorized lists) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-8">
                
                {/* Left Side: Interactive timeline listings */}
                <div className="lg:col-span-8 space-y-12">
                  <h2 className="text-2xl font-bold text-white border-b border-slate-900 pb-4">
                    Upcoming Academic Year Engagements
                  </h2>

                  <div className="relative border-l border-slate-800 pl-6 sm:pl-8 space-y-10">
                    {EVENTS_DATA.filter(e => e.status === "Upcoming").map((evt) => (
                      <div key={evt.id} className="relative group">
                        
                        {/* Timeline bubble node indicator */}
                        <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-blue-500 group-hover:bg-blue-400 transition-all duration-300" />
                        
                        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-blue-500/20 hover:bg-slate-900 transition-all duration-300 space-y-3">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-slate-800 text-blue-400 px-2 py-1 rounded-md">
                              {evt.category}
                            </span>
                            <span className="text-xs text-slate-400 flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-blue-500" />
                              {evt.date}
                            </span>
                          </div>
                          
                          <h3 className="text-lg sm:text-xl font-extrabold text-white group-hover:text-blue-300 transition-colors">
                            {evt.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-blue-300 font-medium">
                            {evt.tagline}
                          </p>
                          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                            {evt.description}
                          </p>
                          <div className="pt-2">
                            <button
                              onClick={handleApplyNowCTA}
                              className="text-xs text-blue-400 hover:text-blue-300 font-bold flex items-center gap-1.5"
                            >
                              Register for Seat Online
                              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Side: Sidebar listing past accomplishments / video highlights */}
                <div className="lg:col-span-4 space-y-8">
                  <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
                    <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-3">
                      Past Legacy Milestones
                    </h3>
                    
                    <div className="space-y-6">
                      {EVENTS_DATA.filter(e => e.status === "Past").map((evt) => (
                        <div key={evt.id} className="group cursor-pointer">
                          <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-950 mb-3">
                            <img 
                              src={evt.image} 
                              alt={evt.title} 
                              className="w-full h-full object-cover opacity-60 mix-blend-luminosity group-hover:opacity-90 group-hover:scale-105 transition-all duration-300"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-10 h-10 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-700/60 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                                <Play className="w-4 h-4 text-blue-400 fill-blue-400 translate-x-0.5" />
                              </div>
                            </div>
                          </div>
                          <span className="text-[10px] text-slate-400 block mb-1 font-semibold uppercase">{evt.date}</span>
                          <h4 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors leading-snug">
                            {evt.title}
                          </h4>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        {activePage === 'contact' && (
          <div className="py-12 sm:py-20 bg-slate-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              {/* Header Title */}
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <span className="text-xs uppercase tracking-[0.25em] text-blue-400 font-bold block">
                  INTERACTIVE CAMPUS RELATIONS
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-none">
                  Get in Touch
                </h1>
                <p className="text-slate-400 text-base sm:text-xl font-light">
                  Schedule an elite campus tour, submit academic credentials, or speak to our global program advisors today.
                </p>
              </div>

              {/* Grid block detailing critical card information & form */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                
                {/* Left side: Essential contact cards */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 space-y-4">
                    <h3 className="text-lg font-bold text-white">Direct Contacts</h3>
                    
                    <div className="space-y-4 pt-2">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 shrink-0">
                          <Phone className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 uppercase tracking-wider">Admissions Line</p>
                          <p className="text-sm font-bold text-white mt-1">+1 (555) 234-9870</p>
                          <p className="text-xs text-slate-400">Monday - Friday, 8am - 6pm EST</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 shrink-0">
                          <Mail className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 uppercase tracking-wider">Academics & General</p>
                          <p className="text-sm font-bold text-white mt-1">admissions@aetheracademy.edu</p>
                          <p className="text-xs text-slate-400">Typical response time within 4 hours</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 shrink-0">
                          <MapPin className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 uppercase tracking-wider">Physical Campus Address</p>
                          <p className="text-sm font-bold text-white mt-1">100 Aether Ridge Parkway, Suite A</p>
                          <p className="text-xs text-slate-400">Palo Alto, California, 94304</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Google maps visual placeholder with modern grid styling */}
                  <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 p-2 aspect-video">
                    <div className="w-full h-full rounded-xl overflow-hidden bg-slate-950 relative flex flex-col items-center justify-center text-center p-4">
                      {/* Grid background mesh pattern */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-30" />
                      
                      <div className="relative z-10 space-y-2">
                        <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 mx-auto">
                          <MapPin className="w-5 h-5" />
                        </div>
                        <h4 className="text-sm font-bold text-white">Campus Digital Navigation</h4>
                        <p className="text-[11px] text-slate-400 max-w-xs mx-auto">
                          Embedded Map View. Fully accessible on GPS for safe bus transport and parent navigations.
                        </p>
                        <a 
                          href="https://maps.google.com" 
                          target="_blank" 
                          rel="noreferrer"
                          className="inline-block mt-2 text-xs font-bold text-blue-400 hover:text-blue-300"
                        >
                          Open in Google Maps
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right side: Detailed contact interaction form */}
                <div className="lg:col-span-7">
                  <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
                    <h3 className="text-2xl font-bold text-white">Send Online Enquiry</h3>
                    
                    <form onSubmit={(e) => { e.preventDefault(); setFormSubmitted(true); }} className="space-y-5">
                      {formSubmitted ? (
                        <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-center space-y-3">
                          <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto" />
                          <h4 className="text-lg font-bold text-white">Thank You for Inquiring!</h4>
                          <p className="text-sm text-slate-300 max-w-md mx-auto">
                            Your academic relationship manager has received this query and will reach out within 1-2 hours for detailed conversation.
                          </p>
                          <button
                            type="button"
                            onClick={() => setFormSubmitted(false)}
                            className="mt-4 text-xs font-bold text-blue-400 underline hover:text-blue-300"
                          >
                            Send another message
                          </button>
                        </div>
                      ) : (
                        <>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="space-y-2">
                              <label className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Student Full Name</label>
                              <input 
                                type="text" 
                                required
                                placeholder="e.g. Liam Sterling"
                                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm"
                              />
                            </div>
                            <div className="space-y-2">
                              <label className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Parent / Guardian Name</label>
                              <input 
                                type="text" 
                                required
                                placeholder="e.g. Dr. Arthur Sterling"
                                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="space-y-2">
                              <label className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Email Address</label>
                              <input 
                                type="email" 
                                required
                                placeholder="e.g. arthur@sterling.com"
                                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm"
                              />
                            </div>
                            <div className="space-y-2">
                              <label className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Mobile Phone Number</label>
                              <input 
                                type="tel" 
                                required
                                placeholder="e.g. +1 (555) 019-2834"
                                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm"
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <label className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Class Cohort Interest</label>
                            <select 
                              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm"
                            >
                              <option>Grade 9 (Aether Freshmen)</option>
                              <option>Grade 10 (Sophomore Labs)</option>
                              <option>Grade 11 (Junior Scholar)</option>
                              <option>Grade 12 (Senior Capstone Prep)</option>
                            </select>
                          </div>

                          <div className="space-y-2">
                            <label className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Student Academic Goals & Comments</label>
                            <textarea 
                              rows="4"
                              required
                              placeholder="Briefly describe what interests the student most about computer science, sports, music, etc."
                              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm resize-none"
                            />
                          </div>

                          <div className="pt-2">
                            <button
                              type="submit"
                              className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 active:scale-95 transition-all text-sm"
                            >
                              Submit Admission Prospectus Form
                            </button>
                          </div>
                        </>
                      )}
                    </form>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}
      </div>

      {}
      <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-slate-900">
            
            {/* Left Column Brand info */}
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="text-lg font-bold tracking-tight text-white">
                  AETHER ACADEMY
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
                Setting international benchmarks in collaborative scientific design, digital literature, physical fitness tracking, and empathetic global leadership.
              </p>
              <p className="text-xs text-slate-500">
                Authorized global IB and advanced STEM boarding school network.
              </p>
            </div>

            {/* Quick Navigation column */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-xs uppercase tracking-widest text-white font-bold">Academy Portals</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
                <li>
                  <button onClick={() => { setActivePage('home'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-blue-400 transition-colors">
                    Home Page
                  </button>
                </li>
                <li>
                  <button onClick={() => { setActivePage('facilities'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-blue-400 transition-colors">
                    Research Facilities
                  </button>
                </li>
                <li>
                  <button onClick={() => { setActivePage('events'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-blue-400 transition-colors">
                    Admissions Events
                  </button>
                </li>
                <li>
                  <button onClick={() => { setActivePage('contact'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-blue-400 transition-colors">
                    Contact Admissions
                  </button>
                </li>
              </ul>
            </div>

            {/* Legal / Alums column */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-xs uppercase tracking-widest text-white font-bold">Research Affiliations</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
                <li><span className="text-slate-500">IEEE Junior Summit Program</span></li>
                <li><span className="text-slate-500">World Robotic Olympiad Core Network</span></li>
                <li><span className="text-slate-500">Global Boarding High School Coalition</span></li>
                <li><span className="text-slate-500">Pediatric Health & Diet Association</span></li>
              </ul>
            </div>

            {/* Contact quick references */}
            <div className="md:col-span-2 space-y-4">
              <h4 className="text-xs uppercase tracking-widest text-white font-bold font-semibold">Support Hub</h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-blue-500" />
                  <span>+1 (555) 234-9870</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-blue-500" />
                  <span className="break-all">info@aetheracademy.edu</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Copyright and Bottom layout details */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
            <p>© 2026 Aether Academy. All rights reserved globally. Constructed for Ivy League excellence.</p>
            <div className="flex gap-4">
              <span className="hover:text-slate-300 cursor-pointer">Privacy Charter</span>
              <span>·</span>
              <span className="hover:text-slate-300 cursor-pointer">Security Systems</span>
              <span>·</span>
              <span className="hover:text-slate-300 cursor-pointer">Accessibility Statement</span>
            </div>
          </div>
        </div>
      </footer>

      {}
      <div className="fixed bottom-6 right-6 z-40">
        <AnimatePresence>
          {whatsAppOpen && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              className="mb-4 p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl w-72 sm:w-80 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white">
                      <Users className="w-4 h-4" />
                    </div>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 border-2 border-slate-900 rounded-full" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Aether Counselor Chat</h4>
                    <p className="text-[10px] text-green-400">Online & Ready to Help</p>
                  </div>
                </div>
                <button 
                  onClick={() => setWhatsAppOpen(false)}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2 max-h-32 overflow-y-auto text-xs bg-slate-950 p-3 rounded-lg border border-slate-800">
                <p className="text-slate-400">
                  <span className="font-semibold text-blue-400 block mb-0.5">Counselor (Sarah):</span> 
                  Hello! Welcome to Aether Academy. Are you looking to schedule a physical campus visit, or do you have any queries about curriculum models?
                </p>
              </div>

              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Type a message..."
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      setWhatsAppOpen(false);
                      setLeadModalOpen(true);
                    }
                  }}
                />
                <button 
                  onClick={() => {
                    setWhatsAppOpen(false);
                    setLeadModalOpen(true);
                  }}
                  className="p-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setWhatsAppOpen(!whatsAppOpen)}
          className="relative group p-4 rounded-full bg-gradient-to-tr from-emerald-600 to-green-500 text-white shadow-2xl shadow-green-600/30 flex items-center justify-center focus:outline-none hover:scale-115 active:scale-90 transition-transform duration-300"
        >
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping" />
          <MessageSquare className="w-6 h-6" />
        </button>
      </div>

      {}
      <AnimatePresence>
        {leadModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop blurring frame */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLeadModal}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Modal dialog core */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-lg rounded-3xl bg-slate-900 border border-blue-500/30 shadow-2xl p-6 sm:p-8 space-y-6 z-10 overflow-hidden"
            >
              {/* Glowing circular element background decoration */}
              <div className="absolute top-[-20%] right-[-20%] w-48 h-48 rounded-full bg-blue-600/10 blur-2xl pointer-events-none" />

              {/* Close Button element */}
              <button 
                onClick={closeLeadModal}
                className="absolute top-4 right-4 p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.2em] text-blue-400 font-bold block">
                  ADMISSIONS ENROLLMENT
                </span>
                <h3 className="text-2xl font-black text-white">
                  Join Aether Academy Cohort 2026
                </h3>
                <p className="text-xs sm:text-sm text-slate-400">
                  Fill in this fast enrollment expression form and we will send the premium prospectus package directly to your contact address.
                </p>
              </div>

              {formSubmitted ? (
                <div className="py-6 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center mx-auto border border-blue-500/20">
                    <CheckCircle className="w-10 h-10 text-blue-400" />
                  </div>
                  <h4 className="text-lg font-bold text-white">Prospectus Request Received!</h4>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-xs mx-auto">
                    We've emailed details to you. An admissions dean will coordinate via phone shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Student Name</label>
                      <input 
                        type="text" 
                        required
                        value={leadForm.studentName}
                        onChange={(e) => setLeadForm({...leadForm, studentName: e.target.value})}
                        placeholder="Liam Sterling"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-700 focus:outline-none focus:border-blue-500 transition-all text-xs"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Parent Name</label>
                      <input 
                        type="text" 
                        required
                        value={leadForm.parentName}
                        onChange={(e) => setLeadForm({...leadForm, parentName: e.target.value})}
                        placeholder="Dr. Sterling"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-700 focus:outline-none focus:border-blue-500 transition-all text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Mobile Number</label>
                      <input 
                        type="tel" 
                        required
                        value={leadForm.mobile}
                        onChange={(e) => setLeadForm({...leadForm, mobile: e.target.value})}
                        placeholder="+1 (555) 019-2834"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-700 focus:outline-none focus:border-blue-500 transition-all text-xs"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Grade Level Interest</label>
                      <select 
                        value={leadForm.grade}
                        onChange={(e) => setLeadForm({...leadForm, grade: e.target.value})}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 focus:outline-none focus:border-blue-500 transition-all text-xs"
                      >
                        <option>Grade 9</option>
                        <option>Grade 10</option>
                        <option>Grade 11</option>
                        <option>Grade 12</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button 
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 text-white font-bold rounded-xl text-xs sm:text-sm shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 active:scale-95 transition-all duration-300"
                    >
                      Receive Instant Call Back
                    </button>
                  </div>
                </form>
              )}

              <div className="pt-2 border-t border-slate-800/60 text-center">
                <p className="text-[10px] text-slate-500">
                  By submitting, you agree to receive automated SMS schedules. We protect privacy under SOC2 terms.
                </p>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}