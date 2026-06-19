import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Terminal, 
  Cpu, 
  Layers, 
  Eye, 
  Camera, 
  Award, 
  BookOpen, 
  ChevronRight, 
  ChevronLeft, 
  X,
  Mail, 
  Download, 
  ExternalLink, 
  Check, 
  Copy, 
  MapPin, 
  Sparkles, 
  Maximize2, 
  Sliders, 
  Database, 
  Code2, 
  FolderGit2, 
  Briefcase 
} from 'lucide-react';
const Github = ({ size = 24 }) => (
  <span style={{ fontSize: size }}>🐙</span>
);

const Linkedin = ({ size = 24 }) => (
  <span style={{ fontSize: size }}>💼</span>
);

const Instagram = ({ size = 24 }) => (
  <span style={{ fontSize: size }}>📸</span>
);
// Injected styles to handle smooth grain, horizontal tickers, and special hover masks.
const StyleBlock = () => (
  <style dangerouslySetInnerHTML={{ __html: `
    @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700;800&family=Share+Tech+Mono&display=swap');
    
    body {
      background-color: #050505;
      color: #F5F5F5;
      font-family: 'Inter', sans-serif;
      overflow-x: hidden;
    }

    .font-bebas {
      font-family: 'Bebas Neue', sans-serif;
      letter-spacing: 0.05em;
    }

    .font-mono-tech {
      font-family: 'Share Tech Mono', monospace;
    }

    /* Custom grain texture */
    .bg-grain {
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.035'/%3E%3C/svg%3E");
    }

    /* Infinite Marquee */
    @keyframes marquee {
      0% { transform: translateX(0%); }
      100% { transform: translateX(-50%); }
    }
    .animate-marquee {
      animation: marquee 25s linear infinite;
    }
    .animate-marquee:hover {
      animation-play-state: paused;
    }

    /* Neon Waves */
    @keyframes neonWave {
      0%, 100% { transform: translateY(0) scaleY(1); }
      50% { transform: translateY(-10px) scaleY(1.05); }
    }
    .neon-wave {
      animation: neonWave 8s ease-in-out infinite;
    }

    /* Holographic border glow */
    .glow-border {
      position: relative;
    }
    .glow-border::after {
      content: '';
      position: absolute;
      inset: -1px;
      background: linear-gradient(90deg, #7C3AED, #D9FF3F, #7C3AED);
      border-radius: inherit;
      z-index: -1;
      opacity: 0.15;
      transition: opacity 0.3s ease;
    }
    .glow-border:hover::after {
      opacity: 0.8;
    }

    /* Film strip container */
    .film-strip {
      background-image: repeating-linear-gradient(90deg, #111 0px, #111 12px, transparent 12px, transparent 20px);
    }

    /* Jhalak Clip Path Anim */
    @keyframes peekReveal {
      0% { clip-path: polygon(0 0, 30% 0, 0 30%); }
      50% { clip-path: polygon(0 0, 45% 0, 0 45%); }
      100% { clip-path: polygon(0 0, 30% 0, 0 30%); }
    }
    .peek-clip {
      clip-path: polygon(0 0, 35% 0, 0 35%);
      animation: peekReveal 6s infinite ease-in-out;
    }

    /* Custom Scrollbar */
    ::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }
    ::-webkit-scrollbar-track {
      background: #050505;
    }
    ::-webkit-scrollbar-thumb {
      background: #222;
      border-radius: 3px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #7C3AED;
    }

    /* Custom Selection */
    ::selection {
      background-color: #D9FF3F;
      color: #050505;
    }
  ` }} />
);

// Static mock configuration simulating metadata.json structures
const MEDIA_REGISTRY = {
  achievements: {
    'innovators-meet-2026': {
      folder: '/assets/achivements/innovators-meet-2026/',
      title: '1st Place — Innovators Meet 2026',
      badge: '🥇 1st Place',
      organizer: 'IET Kolkata Local Network',
      cover: 'cover.jpg',
      photos: [
        { file: 'photo-01.jpg', caption: 'Receiving the trophy and certificate on stage.' },
        { file: 'photo-02.jpg', caption: 'Photo shoot with seniors and faculty members.' },
      ]
    },
    'iete-zonal': {
      folder: '/assets/achivements/iete-zonal/',
      title: '2nd Place — IETE Zonal ISF Congress',
      badge: '🥈 2nd Place',
      organizer: 'Industrial Academia Meet',
      cover: 'c.jpeg',
      photos: [
        { file: 'photo-01.jpg', caption: 'Our Team at the Event' },
        { file: 'cover.jpg', caption: 'Enjoying the moment' }
      ]
    },
    'build-club-workshop': {
      folder: '/assets/achivements/build-club-workshop/',
      title: 'Build Club Workshop 2026',
      badge: 'Conducted Workshop',
      organizer: 'Build Club',
      cover: 'cover.jpg',
      photos: [
        { file: 'photo-01.jpg', caption: 'Inauguration Of Build Club' },
        { file: 'photo-02.jpg', caption: 'Build Club First Team' }
      ]
    },
    'iim-calcutta': {
      folder: '/assets/achivements/iim-calcutta/',
      title: 'Finalist — Young Innovators Competition',
      badge: '🏆 Finalist',
      organizer: 'IIM Calcutta',
      cover: 'cover.jpg',
      
    },
    'iiitm-gwalior': {
      folder: '/assets/achivements/iiitm-gwalior/',
      title: 'Finalist — Software Hackathon',
      badge: '🚀 Finalist',
      organizer: 'IIITM Gwalior',
      cover: 'cover.jpg',
      photos: [
        { file: 'photo-01.jpg', caption: 'In Fest of IIITM Gwalior' }
      ]
    },
    
  },
  projects: {
    'drishti-ai': {
      folder: '/assets/projects/drishti-ai/',
      title: 'Drishti AI',
      subtitle: 'AI + Computer Vision',
      cover: 'cover.jpg',
      preview: 'preview.gif',
      screenshots: [
        { file: 'screenshot-01.jpg', caption: 'Real-time crowd estimation using customized YOLOv8 anchors' },
        { file: 'screenshot-02.jpg', caption: 'Configurable warning overlay with integrated instant Telegram bot alarms' },
        { file: 'screenshot-03.jpg', caption: 'Low-latency control dashboard showcasing GPU thermal and performance diagnostics' }
      ],
      caseStudy: {
        problem: 'Overcrowded public events, transport hubs, and dynamic rallies present significant safety challenges. Conventional human-based monitoring suffers from fatigue, high latency, and an inability to dynamically predict and count dense populations across multi-angle surveillance feeds.',
        research: 'Investigated lightweight computer vision models suited for edge execution. Benchmarked YOLOv8 models against traditional SSD networks, noticing an average 34% increase in mAP when trained on dense overhead drone perspective datasets.',
        architecture: 'React.js Client Interface ➔ WebSocket Tunnel ➔ Python FastAPI Server Engine ➔ TensorRT optimized YOLOv8 Inference Node ➔ Telegram Bot Webhooks.',
        process: 'Curated custom crowd imagery with high occlusion. Built custom processing queues to ensure smooth live video decoding and optimized concurrent client streams.',
        challenges: 'Severe occlusion and high density leads to duplicate human count records. Resolved by dividing target viewport bounds into grid cells and applying customized non-maximum suppression (NMS) parameters.',
        results: 'Achieved an average counting accuracy rate of 94.2% in under 35ms inference latency per frame on mid-range consumer GPUs.',
        learnings: 'Understanding real-time dynamic pipeline performance scaling, edge-optimized inference configurations, and reactive socket frameworks.'
      }
    },
    'underwater-rov': {
      folder: '/assets/projects/underwater-rov/',
      title: 'Underwater ROV Crack Detection',
      subtitle: 'IoT + Computer Vision',
      cover: 'cover.jpg',
      preview: 'preview.gif',
      screenshots: [
        { file: 'screenshot-01.jpg', caption: 'On-board ESP32 camera streaming live frames through specialized waterproof conduit' },
        { file: 'screenshot-02.jpg', caption: 'Computer vision framework highlighting structural wear and micro-fractures' }
      ],
      caseStudy: {
        problem: 'Inspecting submerged maritime infrastructures, reservoir concrete, and ship hulls manually requires expensive diving teams and poses extreme, high-risk physical hazards.',
        research: 'Analyzed waterproof acoustic seal options and ESP32 stream limitations. Selected MJPEG-over-HTTP stream logic to match minimal memory profiles on microcontrollers.',
        architecture: 'Twin brushless thrusters ➔ ESP32-CAM telemetry capture ➔ local edge server executing customized crack segmentations with OpenCV ➔ Web UI control pad.',
        process: 'Developed dynamic motor driver relays using ESP32 PWM pins. Configured simple web dashboard mapping virtual joysticks to motor speeds.',
        challenges: 'Extreme underwater lighting refractions and high turbid environments obscured structural textures. Overcome by adding dynamic CLAHE (Contrast Limited Adaptive Histogram Equalization) preprocessing.',
        results: 'The fully operational miniature ROV successfully mapped test tank fractures under 2.5 meters of water, highlighting cracks in real-time.',
        learnings: 'Gained hands-on competency in embedded assembly, water-pressure sealing engineering, and low-latency video streaming optimizations.'
      }
    },
    'wearable-health': {
      folder: '/assets/projects/wearable-health/',
      title: 'Wearable Health Tracker AI',
      subtitle: 'Healthcare AI + IoT',
      cover: 'cover.jpg',
      preview: 'preview.gif',
      screenshots: [
        { file: 'screenshot-01.jpg', caption: 'Assembled prototype featuring dual sensor arrays and low-draw OLED status indicator' },
        { file: 'screenshot-02.jpg', caption: 'Machine learning output showing predictive risk correlation indices' }
      ],
      caseStudy: {
        problem: 'Preventative diagnostics of cardiovascular indicators are usually restricted to clinic settings. Patients need continuous, portable, unobtrusive screening to predict acute issues beforehand.',
        research: 'Evaluated biometric sensor metrics for pulse wave analysis. Selected PPG sensors for heart rate and blood volume estimates paired with standard DHT thermal modules.',
        architecture: 'Hardware Sensors ➔ Arduino/ESP32 processing ➔ Secure Bluetooth / API transmission ➔ Python Scikit-Learn prediction model ➔ Patient Dashboard UI.',
        process: 'Designed robust sensor calibration math. Built a predictive random-forest classifier trained on clinical cardiovascular metadata arrays.',
        challenges: 'Frequent signal noise anomalies caused by physical user motion. Designed a software-level rolling average filter to exclude transient motion artifacts.',
        results: 'The wearable device provides reliable vital readings within 3.5% variance of medical grade monitors, issuing health alert flags automatically.',
        learnings: 'Mastered noise filter mathematics, dynamic multi-variable data pipelines, and responsive mobile-first health visualization dashboards.'
      }
    }
  },
  memories: [
    { file: 'memory-01.jpg', caption: 'Fest at IIITM Gwalior', event: 'Hackathon and Fest', date: '2025' },
    { file: 'memory-02.jpg', caption: 'Celebrating our top-tier winning moment on stage at Innovators Meet.', event: 'Awards Ceremony', date: '2026' },
    { file: 'memory-03.jpg', caption: 'In the newspaper after our successful presentation.', event: 'Competition', date: '2025' },
    { file: 'memory-04.jpg', caption: 'Anchoring the event with a powerful keynote speech.', event: 'Workshop', date: '2026' },
    { file: 'memory-05.jpg', caption: 'Photo shoot at the workshop.', event: 'Workshop', date: '2026' },
    { file: 'memory-06.jpg', caption: 'Inaugration of the BUILD CLUB.', event: 'Workshop', date: '2026' }
  ]
};

const MonogramCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    let mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };
    let rotation = { x: 0, y: 0 };
    let particles = [];
    const maxParticles = 60;

    // Generate wireframe points for monogram letters: "A", "N", "M" stacked or spaced
    // We will draw stylized glowing wireframe geometric outlines of "A N M"
    const generatePoints = () => {
      // Relative coordinates
      return [
        // Letter A
        { x: -90, y: 50, z: -20, letter: 'D' },
        { x: -70, y: -50, z: 0, letter: 'D' },
        { x: -50, y: 50, z: -20, letter: 'D' },
        { x: -80, y: 10, z: -10, letter: 'D' },
        { x: -60, y: 10, z: -10, letter: 'D' },
        // Letter N
        { x: -20, y: 50, z: 10, letter: 'I' },
        { x: -20, y: -50, z: 10, letter: 'I' },
        { x: 20, y: 50, z: -10, letter: 'I' },
        { x: 20, y: -50, z: -10, letter: 'I' },
        // Letter M
        { x: 50, y: 50, z: 20, letter: 'T' },
        { x: 50, y: -50, z: 0, letter: 'T' },
        { x: 70, y: -10, z: -20, letter: 'T' },
        { x: 90, y: -50, z: 0, letter: 'T' },
        { x: 90, y: 50, z: 20, letter: 'T' },
      ];
    };

    const points = generatePoints();

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
    };

    canvas.addEventListener('mousemove', handleMouseMove);

    // Resize handler
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const project = (x, y, z) => {
      // 3D rotation projection matrix logic
      const radX = rotation.x;
      const radY = rotation.y;

      // Rotate Y
      let x1 = x * Math.cos(radY) - z * Math.sin(radY);
      let z1 = x * Math.sin(radY) + z * Math.cos(radY);

      // Rotate X
      let y2 = y * Math.cos(radX) - z1 * Math.sin(radX);
      let z2 = y * Math.sin(radX) + z1 * Math.cos(radX);

      // Perspective scale factor
      const fov = 350;
      const scale = fov / (fov + z2);
      return {
        x: width / 2 + x1 * scale,
        y: height / 2 + y2 * scale,
        visible: z2 < fov
      };
    };

    // Draw lines between letter vertices
    const drawLine = (p1, p2, color, thickness = 1.5) => {
      const pt1 = project(p1.x, p1.y, p1.z);
      const pt2 = project(p2.x, p2.y, p2.z);
      if (pt1.visible && pt2.visible) {
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = thickness;
        ctx.moveTo(pt1.x, pt1.y);
        ctx.lineTo(pt2.x, pt2.y);
        ctx.stroke();
      }
    };

    const renderLoop = () => {
      ctx.clearRect(0, 0, width, height);

      // Easing mouse coordinates to simulate physics-driven smooth lag rotation
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      rotation.y = (mouse.x - width / 2) * 0.005;
      rotation.x = (mouse.y - height / 2) * -0.005;

      // Draw futuristic grids
      ctx.strokeStyle = 'rgba(124, 58, 237, 0.04)';
      ctx.lineWidth = 1;
      const gridInterval = 40;
      for (let x = 0; x < width; x += gridInterval) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridInterval) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Add random particle bursts
      if (particles.length < maxParticles && Math.random() < 0.2) {
        const randPt = points[Math.floor(Math.random() * points.length)];
        particles.push({
          x: randPt.x,
          y: randPt.y,
          z: randPt.z,
          vx: (Math.random() - 0.5) * 1.5,
          vy: -Math.random() * 2 - 1,
          vz: (Math.random() - 0.5) * 1.5,
          life: 1.0,
          decay: Math.random() * 0.02 + 0.01
        });
      }

      // Update and draw glowing aura particles
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;
        p.life -= p.decay;

        if (p.life <= 0) {
          particles.splice(i, 1);
          return;
        }

        const pt = project(p.x, p.y, p.z);
        if (pt.visible) {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, Math.max(1, p.life * 3), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(217, 255, 63, ${p.life * 0.85})`;
          ctx.shadowBlur = 10;
          ctx.shadowColor = '#D9FF3F';
          ctx.fill();
          ctx.shadowBlur = 0; // reset
        }
      });

      // Render letter "A"
      drawLine(points[0], points[1], 'rgba(124, 58, 237, 0.85)', 3);
      drawLine(points[1], points[2], 'rgba(124, 58, 237, 0.85)', 3);
      drawLine(points[3], points[4], 'rgba(217, 255, 63, 0.95)', 2);

      // Render letter "N"
      drawLine(points[5], points[6], 'rgba(124, 58, 237, 0.85)', 3);
      drawLine(points[6], points[8], 'rgba(124, 58, 237, 0.85)', 3);
      drawLine(points[8], points[7], 'rgba(124, 58, 237, 0.85)', 3);

      // Render letter "M"
      drawLine(points[9], points[10], 'rgba(124, 58, 237, 0.85)', 3);
      drawLine(points[10], points[11], 'rgba(217, 255, 63, 0.95)', 3);
      drawLine(points[11], points[12], 'rgba(217, 255, 63, 0.95)', 3);
      drawLine(points[12], points[13], 'rgba(124, 58, 237, 0.85)', 3);

      // Additional decorative geometric rings
      ctx.beginPath();
      const ringRadius = 110;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      const projectionCenter = project(0, 0, 0);
      if (projectionCenter.visible) {
        ctx.arc(projectionCenter.x, projectionCenter.y, ringRadius, 0, Math.PI * 2);
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(renderLoop);
    };

    renderLoop();

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="relative w-full h-[350px] md:h-[500px] border border-zinc-800/40 rounded-3xl bg-black/40 backdrop-blur-md overflow-hidden flex items-center justify-center">
      <div className="absolute top-4 left-4 font-mono-tech text-xs text-[#D9FF3F] flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[#D9FF3F] animate-ping" />
        HOLOGRAPHIC DIAGNOSTIC CORE v1.02
      </div>
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute bottom-4 right-4 font-mono-tech text-[10px] text-zinc-500 text-right uppercase tracking-widest">
        Interact with Cursor<br />
        Yaw / Pitch responsive
      </div>
    </div>
  );
};

// Renders abstract gorgeous code art / structural vector when local assets aren't loaded.
const CreativePlaceholder = ({ path, label, type = 'generic' }) => {
  return (
    <div className="relative w-full h-full min-h-[220px] bg-[#0c0c0e] border border-dashed border-[#7C3AED]/40 rounded-xl overflow-hidden flex flex-col items-center justify-center p-6 text-center group select-none">

      {/* Image */}
      {path && (
        <img
          src={path}
          alt={label || "placeholder"}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Existing radial overlay */}
      

      {/* Dynamic graphic pattern based on block type */}
      {type === 'achievement' && (
        <div className="relative z-10 w-16 h-16 rounded-full bg-[#7C3AED]/10 border border-[#7C3AED]/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-500">
          <Award className="w-7 h-7 text-[#D9FF3F]" />
        </div>
      )}

      {type === 'project' && (
        <div className="relative z-10 w-16 h-16 rounded-full bg-[#D9FF3F]/5 border border-[#D9FF3F]/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-500">
          <Cpu className="w-7 h-7 text-[#7C3AED]" />
        </div>
      )}

      {type === 'memory' && (
        <div className="relative z-10 w-16 h-16 rounded-full bg-zinc-800/50 border border-zinc-700/50 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-500">
          <Camera className="w-7 h-7 text-white" />
        </div>
      )}

      <div className="relative z-10">
        

        

      
      </div>

    </div>
  );
};
const MediaGallery = ({ 
  folderPath, 
  coverImage, 
  galleryImages = [], 
  title, 
  subtitle, 
  type = 'achievement',
  onExpand // callback for lightbox triggering
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#09090b] transition-all duration-500 hover:border-zinc-700/80 hover:shadow-[0_0_30px_rgba(124,58,237,0.15)] group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Jhalak Mode / Peek State Layer */}
      <div className="relative w-full aspect-[4/3] bg-zinc-950 overflow-hidden">
      <img
  src={`${folderPath}${coverImage}`}
  alt={title}
  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
/>
        
        {/* Placeholder Fallback Graphics */}
        <CreativePlaceholder path={`${folderPath}${coverImage}`} label="Default state peek" type={type} />
        
        {/* Aesthetic Overlay Teaser Clip-Path */}
        <div className="absolute inset-0 bg-gradient-to-tr from-black via-transparent to-transparent opacity-70 pointer-events-none" />
        
        {/* Animated Peek Strip */}
        <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-[#D9FF3F]/30 to-[#7C3AED]/40 blur-xl peek-clip pointer-events-none transition-transform duration-700 group-hover:scale-125" />
        
        {/* Micro film strip effect */}
        {type === 'project' && (
          <div className="absolute bottom-0 inset-x-0 h-4 film-strip opacity-40 group-hover:opacity-80 transition-opacity" />
        )}
      </div>

      {/* Frame details / Caption & Triggers */}
      <div className="p-5 border-t border-zinc-900 bg-black/90 relative z-10">
        <div className="flex justify-between items-start gap-4">
          <div>
            {subtitle && (
              <span className="text-[10px] uppercase font-mono-tech text-[#D9FF3F] tracking-widest block mb-1">
                {subtitle}
              </span>
            )}
            <h3 className="font-bebas text-2xl text-white group-hover:text-[#D9FF3F] transition-colors leading-tight">
              {title}
            </h3>
          </div>
          
          <button 
            onClick={() => onExpand({ folderPath, galleryImages, title, subtitle })}
            className="flex-shrink-0 p-2.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 group-hover:text-white group-hover:bg-[#7C3AED] group-hover:border-[#7C3AED] transition-all duration-300 transform group-hover:rotate-12 cursor-pointer"
            title="Expand Gallery"
          >
            {type === 'achievement' ? <Camera className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>

        {/* Action Call to Action */}
        <div className="mt-4 flex items-center justify-between border-t border-zinc-900 pt-3 text-[10px] font-mono-tech text-zinc-500">
          <span className="flex items-center gap-1.5 animate-pulse text-[#7C3AED]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]" />
            TEASER ACTIVE
          </span>
          <span className="group-hover:text-white transition-colors flex items-center gap-1">
            VIEW FULL GALLERY <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </div>
    </div>
  );
};

const Lightbox = ({ isOpen, content, onClose }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setActiveIndex(0);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, content]);

  if (!isOpen || !content) return null;

  const images = content.galleryImages || [];
  const currentImage = images[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between bg-black/95 backdrop-blur-xl p-6 transition-all duration-300">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#7C3AED]/5 via-transparent to-[#D9FF3F]/5 pointer-events-none" />

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-zinc-900 pb-4">
        <div>
          {content.subtitle && (
            <span className="text-xs font-mono-tech text-[#D9FF3F] tracking-widest uppercase block mb-1">
              {content.subtitle}
            </span>
          )}
          <h2 className="text-2xl font-bebas text-white tracking-wide">
            {content.title}
          </h2>
        </div>
        <button 
          onClick={onClose}
          className="p-3 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-[#7C3AED]/20 hover:border-[#7C3AED] transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Middle Interactive Display Carousel */}
      <div className="relative flex-1 flex items-center justify-center max-h-[70vh]">
        
        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button 
              onClick={handlePrev}
              className="absolute left-4 z-10 p-4 rounded-full bg-black/60 border border-zinc-800 text-white hover:text-[#D9FF3F] hover:border-[#D9FF3F] transition-all cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={handleNext}
              className="absolute right-4 z-10 p-4 rounded-full bg-black/60 border border-zinc-800 text-white hover:text-[#D9FF3F] hover:border-[#D9FF3F] transition-all cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        {/* Focus Area Container */}
        <div className="w-full max-w-4xl max-h-full aspect-[16/10] flex flex-col items-center justify-center px-12">
          {images.length === 0 ? (
            <div className="text-center">
              <CreativePlaceholder path={`${content.folderPath}photo-01.jpg`} label="Expanded gallery image slot" />
            </div>
          ) : (
            <div className="relative w-full h-full flex flex-col justify-between">
              {/* Image Frame Wrapper */}
              <div className="flex-1 w-full relative rounded-2xl border border-zinc-800 bg-[#060608] overflow-hidden">
                <CreativePlaceholder 
                  path={`${content.folderPath}${currentImage.file}`} 
                  label={`FRAME 0${activeIndex + 1} OF 0${images.length}`} 
                />
              </div>

              {/* Caption Card */}
              <div className="mt-4 p-4 rounded-xl border border-zinc-900 bg-black/50 backdrop-blur-md">
                <span className="text-[10px] font-mono-tech text-zinc-500 uppercase tracking-widest block mb-1">
                  PATH: {content.folderPath}{currentImage.file}
                </span>
                <p className="text-sm font-light italic text-[#F5F5F5] font-mono-tech">
                  " {currentImage.caption} "
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Thumbnails Navigation */}
      <div className="relative z-10 border-t border-zinc-900 pt-4 flex justify-between items-center gap-4">
        <div className="flex gap-2">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`w-12 h-8 rounded border transition-all text-[10px] font-mono-tech flex items-center justify-center ${
                activeIndex === idx 
                  ? 'bg-[#7C3AED] border-[#7C3AED] text-white' 
                  : 'bg-zinc-950 border-zinc-800 text-zinc-500 hover:text-white'
              }`}
            >
              0{idx + 1}
            </button>
          ))}
        </div>
        <div className="text-xs font-mono-tech text-zinc-500 uppercase">
          CAROUSEL CYCLE • ESC TO DEACTIVATE
        </div>
      </div>
    </div>
  );
};

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hoverType, setHoverType] = useState('default');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);

    // Dynamic hover bindings based on custom dataset tags
    const handleMouseOver = (e) => {
      const target = e.target.closest('[data-cursor]');
      if (target) {
        setHoverType(target.getAttribute('data-cursor'));
      } else {
        setHoverType('default');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  // Custom styling depending on the element hover state
  const getCursorStyles = () => {
    switch (hoverType) {
      case 'project':
        return {
          style: 'w-14 h-14 bg-[#7C3AED]/20 border border-[#7C3AED] rounded-lg',
          text: 'VIEW',
          icon: <Eye className="w-4 h-4 text-white" />
        };
      case 'camera':
        return {
          style: 'w-16 h-16 bg-[#D9FF3F]/30 border border-[#D9FF3F] rounded-full scale-110',
          text: 'CAMERA',
          icon: <Camera className="w-4 h-4 text-black" />
        };
      case 'interactive':
        return {
          style: 'w-12 h-12 bg-[#7C3AED]/10 border border-[#7C3AED] rounded-full scale-125',
          text: 'TAP',
          icon: <Sparkles className="w-3.5 h-3.5 text-[#D9FF3F] animate-spin" />
        };
      case 'link':
        return {
          style: 'w-10 h-10 bg-white/10 border border-white rounded-full scale-110',
          text: 'GOTO',
          icon: <ChevronRight className="w-3.5 h-3.5 text-white" />
        };
      default:
        return {
          style: 'w-6 h-6 bg-transparent border-2 border-[#D9FF3F] rounded-full',
          text: '',
          icon: null
        };
    }
  };

  const cursorAttr = getCursorStyles();

  return (
    <div 
      className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50 transition-transform duration-100 ease-out hidden md:flex items-center justify-center flex-col`}
      style={{ left: `${position.x}px`, top: `${position.y}px` }}
    >
      <div className={`${cursorAttr.style} transition-all duration-300 flex items-center justify-center relative shadow-[0_0_15px_rgba(219,255,63,0.1)]`}>
        {cursorAttr.icon}
        {cursorAttr.text && (
          <span className="absolute -bottom-5 text-[9px] font-mono-tech text-white uppercase tracking-wider bg-black/80 px-1 py-0.5 rounded border border-zinc-800">
            {cursorAttr.text}
          </span>
        )}
      </div>
      {/* Tiny focal core */}
      <div className="absolute w-1.5 h-1.5 bg-[#D9FF3F] rounded-full" />
    </div>
  );
};

const CaseStudyModal = ({ isOpen, project, onClose }) => {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen || !project) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm transition-all duration-300">
      <div className="w-full max-w-4xl bg-[#09090b] h-full border-l border-zinc-800/80 overflow-y-auto relative flex flex-col">
        
        {/* Banner with absolute controls */}
        <div className="p-6 border-b border-zinc-900 bg-[#050505] sticky top-0 z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D9FF3F] animate-pulse" />
            <span className="font-mono-tech text-xs text-zinc-400">PROJECT DEEP-DIVE ANALYSIS</span>
          </div>
          <button 
            onClick={onClose}
            className="p-2.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-[#D9FF3F] transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Extended Case Study Content Grid */}
        <div className="p-8 md:p-12 space-y-12">
          
          {/* Section Hero Heading */}
          <div>
            <span className="text-xs font-mono-tech text-[#D9FF3F] tracking-widest uppercase block mb-1">
              {project.subtitle}
            </span>
            <h1 className="text-5xl md:text-7xl font-bebas text-white tracking-wide">
              {project.title}
            </h1>
          </div>

          {/* Scaffold Photo Gallery for this Project Case Study */}
          <div>
            <h3 className="text-xs font-mono-tech text-[#7C3AED] tracking-widest uppercase mb-4">
              DEVELOPMENT SCREENSHOTS & METRIC DIALS
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.screenshots.map((screen, sIdx) => (
                <div key={sIdx} className="border border-zinc-800 bg-zinc-950/60 rounded-xl overflow-hidden p-3 flex flex-col justify-between">
                  <div className="aspect-video relative rounded-lg overflow-hidden bg-black mb-3">
                    {/* 📸 REPLACE: /assets/projects/{id}/screenshot-{0i}.jpg */}
                    <CreativePlaceholder 
                      path={`${project.folder}${screen.file}`} 
                      label={`SCREENSHOT 0${sIdx+1}`} 
                      type="project"
                    />
                  </div>
                  <span className="text-xs text-zinc-400 font-mono-tech block">
                    {screen.caption}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Deep Content blocks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
            
            {/* Column A */}
            <div className="space-y-6">
              <div className="p-5 border border-zinc-900 rounded-xl bg-zinc-950/40">
                <h4 className="font-mono-tech text-[#D9FF3F] text-xs uppercase mb-2 tracking-wider flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-[#D9FF3F]" />
                  PROBLEM STATEMENT
                </h4>
                <p className="text-zinc-300 leading-relaxed font-light">
                  {project.caseStudy.problem}
                </p>
              </div>

              <div className="p-5 border border-zinc-900 rounded-xl bg-zinc-950/40">
                <h4 className="font-mono-tech text-[#D9FF3F] text-xs uppercase mb-2 tracking-wider flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#D9FF3F]" />
                  RESEARCH & BENCHMARKS
                </h4>
                <p className="text-zinc-300 leading-relaxed font-light">
                  {project.caseStudy.research}
                </p>
              </div>

              <div className="p-5 border border-zinc-900 rounded-xl bg-zinc-950/40">
                <h4 className="font-mono-tech text-[#D9FF3F] text-xs uppercase mb-2 tracking-wider flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#D9FF3F]" />
                  PIPELINE ARCHITECTURE
                </h4>
                <p className="text-zinc-300 leading-relaxed font-light font-mono-tech text-xs text-zinc-400 bg-black/60 p-3 rounded-lg border border-zinc-900">
                  {project.caseStudy.architecture}
                </p>
              </div>
            </div>

            {/* Column B */}
            <div className="space-y-6">
              <div className="p-5 border border-zinc-900 rounded-xl bg-zinc-950/40">
                <h4 className="font-mono-tech text-[#7C3AED] text-xs uppercase mb-2 tracking-wider flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-[#7C3AED]" />
                  DEVELOPMENT TIMELINE
                </h4>
                <p className="text-zinc-300 leading-relaxed font-light">
                  {project.caseStudy.process}
                </p>
              </div>

              <div className="p-5 border border-zinc-900 rounded-xl bg-zinc-950/40">
                <h4 className="font-mono-tech text-red-400 text-xs uppercase mb-2 tracking-wider flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-red-400" />
                  CHALLENGES ENCOUNTERED
                </h4>
                <p className="text-zinc-300 leading-relaxed font-light">
                  {project.caseStudy.challenges}
                </p>
              </div>

              <div className="p-5 border border-[#D9FF3F]/30 rounded-xl bg-[#D9FF3F]/5">
                <h4 className="font-mono-tech text-[#D9FF3F] text-xs uppercase mb-2 tracking-wider flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-[#D9FF3F]" />
                  QUANTIFIED RESULTS
                </h4>
                <p className="text-zinc-200 font-bold leading-relaxed">
                  {project.caseStudy.results}
                </p>
              </div>
            </div>

          </div>

          {/* Key Learnings Tapes */}
          <div className="p-6 border border-[#7C3AED]/30 rounded-2xl bg-[#7C3AED]/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 bg-[#7C3AED] text-black font-bebas tracking-widest text-sm rounded-bl-xl uppercase">
              Core Takeaway
            </div>
            <h4 className="text-sm font-mono-tech text-white uppercase tracking-wider mb-2">
              ACQUIRED COMPETENCE & INSIGHTS
            </h4>
            <p className="text-zinc-300 text-sm italic font-light">
              " {project.caseStudy.learnings} "
            </p>
          </div>

          {/* Quick interactive sandbox preview / Demo wrapper mock */}
          <div className="p-6 border border-zinc-800 rounded-2xl bg-black flex flex-col items-center text-center">
            <h3 className="font-mono-tech text-xs uppercase text-zinc-500 mb-3">
              LIVE SIMULATION SANDBOX / PROTOTYPE DEMO
            </h3>
            <div className="w-full h-40 bg-zinc-950 rounded-xl border border-zinc-900 flex items-center justify-center p-4 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 flex flex-wrap gap-2 text-[8px] font-mono-tech select-none pointer-events-none">
                {Array(200).fill(null).map((_, i) => (
                  <span key={i}>01011001 </span>
                ))}
              </div>
              <div className="relative z-10 space-y-2">
                <span className="inline-block px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-xs font-mono-tech text-[#D9FF3F]">
                  🎬 Optional demo video slot ready: {project.folder}demo-video.mp4
                </span>
                <p className="text-[11px] text-zinc-500">
                  Drop project preview loop videos or static gifs into this structure to trigger dynamic autoplaying video tags
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Footer info lock */}
        <div className="p-6 border-t border-zinc-900 bg-black mt-auto text-center text-xs text-zinc-600 font-mono-tech uppercase tracking-widest">
          CASE STUDY REVIEW COMPLETED • SYSTEM ENGAGED
        </div>
      </div>
    </div>
  );
};

export default function App() {
  // Global states
  const [lightboxState, setLightboxState] = useState({ isOpen: false, content: null });
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);
  const [skillCategory, setSkillCategory] = useState('ALL');
  
  // Dynamic rotated tagline options
  const taglines = useMemo(() => [
    "I DESIGN EXPERIENCES, NOT JUST INTERFACES.",
    "BUILDING AI WITH HUMAN IMPACT.",
    "TYPOGRAPHY MEETS TECHNOLOGY.",
    "FROM IDEAS TO INTELLIGENT SYSTEMS.",
    "DESIGNING THE FUTURE WITH CODE."
  ], []);
  const [activeTaglineIdx, setActiveTaglineIdx] = useState(0);

  // Stats Counters state simulation
  const [counters, setCounters] = useState({ hackathons: 2, completions: 6, projects: 15 });

  // Polaroid memories positioning state logic
  const [polaroidsScatter, setPolaroidsScatter] = useState(true);

  // Contact form submission flow
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formCopied, setFormCopied] = useState(false);

  // Auto-rotating taglines hook
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTaglineIdx((prev) => (prev + 1) % taglines.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [taglines]);

  // Statistics loading simulation
  

  // Handler for opening lightbox
  const openLightbox = (content) => {
    setLightboxState({ isOpen: true, content });
  };

  const copyEmailAddress = () => {
    navigator.clipboard.writeText("dithere10@gmail.com");
    setFormCopied(true);
    setTimeout(() => setFormCopied(false), 2000);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    // Simulate premium particle trigger and visual confirmation success states
    if (contactForm.name && contactForm.email && contactForm.message) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setContactForm({ name: '', email: '', message: '' });
      }, 5000);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050505] overflow-x-hidden selection:bg-[#D9FF3F] selection:text-[#050505] bg-grain">
      <StyleBlock />
      
      {/* Absolute Noise Overlay */}
      <div className="fixed inset-0 bg-grain pointer-events-none z-40 opacity-[0.25]" />

      {/* Dynamic Cursor system */}
      <CustomCursor />

      {/* GLOBAL LIGHTBOX CONTROLLERS */}
      <Lightbox 
        isOpen={lightboxState.isOpen} 
        content={lightboxState.content} 
        onClose={() => setLightboxState({ isOpen: false, content: null })} 
      />

      <CaseStudyModal 
        isOpen={!!activeCaseStudy}
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />

      {}
      <header className="fixed top-0 inset-x-0 z-30 bg-[#050505]/80 backdrop-blur-md border-b border-zinc-900 py-4 px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="font-bebas text-3xl text-white hover:text-[#D9FF3F] transition-colors tracking-wider">
          ADITYA
        </a>
        <nav className="hidden md:flex gap-8 text-xs font-mono-tech text-zinc-400">
          <a href="#about" className="hover:text-white transition-colors">// ABOUT</a>
          <a href="#achievements" className="hover:text-white transition-colors">// ACHIEVEMENTS</a>
          
          <a href="#skills" className="hover:text-white transition-colors">// SKILLS</a>
          <a href="#memories" className="hover:text-white transition-colors">// ARCHIVE</a>
          <a href="#contact" className="hover:text-white transition-colors">// TERMINAL</a>
        </nav>
        <div className="flex items-center gap-4">
          <span className="hidden lg:inline-flex items-center gap-2 text-[10px] font-mono-tech border border-[#D9FF3F]/30 bg-[#D9FF3F]/5 text-[#D9FF3F] px-3 py-1 rounded-full animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D9FF3F]" />
            ACTIVE
          </span>
          <a 
            href="#contact" 
            className="px-4 py-2 rounded-lg bg-[#7C3AED] hover:bg-[#D9FF3F] text-white hover:text-black transition-all duration-300 font-mono-tech text-xs border border-[#7C3AED]"
          >
            LET'S CHAT
          </a>
        </div>
      </header>

      {}
      <section className="relative min-h-screen pt-32 pb-16 px-6 md:px-12 flex flex-col justify-between overflow-hidden">
        {/* Abstract background graphics */}
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-[#7C3AED]/10 to-[#D9FF3F]/10 rounded-full filter blur-[120px] pointer-events-none" />
        
        {/* Dynamic Tagline Crawler Ticker */}
        <div className="w-full border-y border-zinc-900 py-3 mb-10 overflow-hidden">
          <div className="w-full flex items-center justify-between">
            <span className="text-xs font-mono-tech text-[#D9FF3F] tracking-widest uppercase">
              // CURRENT TRANSMISSION STATE:
            </span>
            <span className="text-xs font-mono-tech text-white animate-pulse">
              {taglines[activeTaglineIdx]}
            </span>
          </div>
        </div>

        {/* Hero split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center flex-grow">
          {/* Left Hero Core Narrative */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="inline-block text-xs font-mono-tech text-[#7C3AED] tracking-widest uppercase">
                ADITYA NARAYAN MISHRA — PORTFOLIO
              </span>
              <h1 className="text-6xl sm:text-7xl xl:text-8xl font-bebas text-white leading-none tracking-tight">
                I BUILD <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] via-[#D9FF3F] to-white">
                  INTELLIGENT
                </span> <br />
                EXPERIENCES.
              </h1>
            </div>

            <p className="text-lg text-zinc-400 font-light max-w-xl leading-relaxed">
              Creative developer and AI engineer crafting impactful digital products. Fusing extreme editorial layout, heavy machine learning stacks, and interactive physical designs.
            </p>

            {/* Quick CTAs */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="#achievements" 
                className="group px-6 py-4 rounded-xl bg-[#D9FF3F] text-black font-bebas text-xl tracking-wider flex items-center gap-3 hover:shadow-[0_0_25px_rgba(219,255,63,0.3)] transition-all transform hover:-translate-y-1"
                data-cursor="interactive"
              >
                 Achievements
                <ChevronRight className="w-5 h-5 text-black group-hover:translate-x-1.5 transition-transform" />
              </a>
              <a 
                href="/assets/resume/Aditya_Narayan_Mishra_Resume.pdf"
                className="group px-6 py-4 rounded-xl border border-zinc-800 text-white font-bebas text-xl tracking-wider flex items-center gap-3 bg-zinc-950/40 hover:bg-zinc-900/60 hover:border-zinc-700 transition-all transform hover:-translate-y-1"
                title="Download Resume Scaffold"
              >
                DOWNLOAD RESUME 
                <Download className="w-5 h-5 text-zinc-400 group-hover:translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* Status indicators */}
            <div className="flex flex-wrap gap-6 pt-6 text-xs font-mono-tech text-zinc-500">
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#7C3AED]" /> INDIA
              </span>
              <span className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#D9FF3F]" /> STACK:•  FASTAPI • REACT 
              </span>
            </div>
          </div>

          {/* Right Hero Core 3D Holographic Visuals */}
          <div className="lg:col-span-5 relative">
            <MonogramCanvas />
          </div>
        </div>

        {/* Scroll Indicator Footer */}
        <div className="mt-12 flex justify-between items-center text-xs font-mono-tech text-zinc-600 border-t border-zinc-900 pt-6">
          
          <a href="#about" className="animate-bounce flex items-center gap-2 text-zinc-400 hover:text-[#D9FF3F] transition-colors">
            SCROLL TO EXPLORE <span className="text-lg">↓</span>
          </a>
          
        </div>
      </section>

      {}
      <div className="bg-[#0c0c0e] py-4 border-y border-zinc-900/50 overflow-hidden relative z-10 select-none">
        <div className="flex whitespace-nowrap animate-marquee">
          {Array(4).fill(null).map((_, i) => (
            <div key={i} className="flex gap-8 text-3xl font-bebas text-zinc-800 tracking-wider uppercase px-4 items-center">
              <span>CREATIVE DEVELOPMENT</span>
              <span className="text-[#7C3AED]">•</span>
              <span>AI INNOVATION</span>
              <span className="text-[#D9FF3F]">•</span>
              <span>MACHINE LEARNING SYSTEMS</span>
              <span className="text-zinc-500">•</span>
              <span>IOT HARDWARE ARCHITECTURE</span>
              <span className="text-[#7C3AED]">•</span>
            </div>
          ))}
        </div>
      </div>

      {}
      <section id="about" className="py-14 px-4 md:px-8 relative">
  <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

    {/* Portrait and Stats panel column */}
    <div className="lg:col-span-5 space-y-5">

      {/* Portrait */}
      <div className="relative group overflow-hidden rounded-2xl border border-zinc-800 bg-[#09090b] aspect-[3/4] max-w-[300px] mx-auto">
        <img
          src="/assets/photo.jpg"
          alt="Aditya Narayan Mishra"
          className="w-full h-full object-cover"
        />

        
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 font-mono-tech">

        <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-900 text-center">
          <div className="text-2xl font-bold text-white mb-1">
            +{counters.hackathons}
          </div>
          <div className="text-[9px] text-zinc-500 uppercase tracking-widest">
            HACKATHON WINS
          </div>
        </div>

        <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-900 text-center">
          <div className="text-2xl font-bold text-[#D9FF3F] mb-1">
            +{counters.completions}
          </div>
          <div className="text-[9px] text-zinc-500 uppercase tracking-widest">
            HACKATHON FINALS
          </div>
        </div>

        <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-900 text-center">
          <div className="text-2xl font-bold text-[#7C3AED] mb-1">
            +{counters.projects}
          </div>
          <div className="text-[9px] text-zinc-500 uppercase tracking-widest">
            PROJECTS BUILT
          </div>
        </div>

      </div>
    </div>

    {/* Bio text column */}
    <div className="lg:col-span-7 space-y-6">

      <div className="space-y-3">
        <span className="text-xs font-mono-tech text-[#D9FF3F] uppercase tracking-widest block">
          // SYSTEM LOG: THE DEVELOPER
        </span>

        <h2 className="text-3xl md:text-5xl font-bebas text-white uppercase leading-tight">
          DESIGN.<br />
          ENGINEERING.<br />
          INNOVATION.
        </h2>
      </div>

      <div className="space-y-4 text-zinc-400 font-light leading-relaxed text-sm md:text-base">
        <p>
          I am Aditya Narayan Mishra, a Computer Science Engineering student specialized in fusing massive algorithmic machine learning matrices with creative hardware solutions and interactive editorial interface pipelines.
        </p>

        <p>
          My development philosophy prioritizes deep technical elegance, functional clarity, and futuristic interactivity. From underwater robotics capable of processing visual anomalies via custom ML parameters, to high-traffic web dashboard terminals that aggregate live event diagnostics.
        </p>
      </div>

      {/* Chips */}
      <div className="pt-2 space-y-2">
        <span className="text-xs font-mono-tech text-zinc-500 uppercase block">
          CORE COMPETENCIES:
        </span>

        <div className="flex flex-wrap gap-2">
          {[
            "AI Engineer",
            "Creative Developer",
            "ML Enthusiast",
            "Full-Stack Builder",
            "Problem Solver",
            "Team Player",
            "Fast Learner",
            "Innovator"
          ].map((tag, tIdx) => (
            <span
              key={tIdx}
              className="px-2.5 py-1 rounded-full border border-zinc-800 text-[10px] font-mono-tech text-zinc-300 bg-zinc-900/40 hover:border-[#D9FF3F] hover:text-[#D9FF3F] transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

    </div>
  </div>
</section>

      {}
      <section id="achievements" className="py-24 px-6 md:px-12 bg-[#08080a] relative">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <span className="text-xs font-mono-tech text-[#7C3AED] uppercase tracking-widest block">
                // HISTORICAL MILESTONES
              </span>
              <h2 className="text-5xl md:text-7xl font-bebas text-white uppercase leading-none">
                TURNING IDEAS INTO IMPACT.
              </h2>
            </div>
            <div className="text-right max-w-sm text-zinc-500 font-mono-tech text-xs">
              Every card below is coupled with its respective image folders. Hover to initiate preview triggers; click camera/expand icons to test the Lightbox.
            </div>
          </div>

          {/* Achievement Grid (Featuring Jhalak / Peek Mode) */}
          <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-3">
            {Object.keys(MEDIA_REGISTRY.achievements).map((achKey) => {
              const item = MEDIA_REGISTRY.achievements[achKey];
              return (
                <div key={achKey} className="group relative">
                  {/* Confetti / Particle emitter trigger visualization on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#D9FF3F]/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" />
                  
                  {/* 📸 REPLACE comments inside key achievements */}
                  {/* 📸 REPLACE: /assets/achievements/{id}/cover.jpg */}
                  
                  <MediaGallery
                    folderPath={item.folder}
                    coverImage={item.cover}
                    galleryImages={item.photos}
                    title={item.title}
                    subtitle={`${item.badge} • ${item.organizer}`}
                    type="achievement"
                    onExpand={openLightbox}
                  />
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* {}
      <section id="projects" className="py-24 px-6 md:px-12 relative">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <span className="text-xs font-mono-tech text-[#D9FF3F] uppercase tracking-widest block">
                // CURATED STACK PORTFOLIO
              </span>
              <h2 className="text-5xl md:text-7xl font-bebas text-white uppercase leading-none">
                EXPERIMENTAL PRODUCTION LOGS
              </h2>
            </div>
            <div className="text-zinc-500 font-mono-tech text-xs max-w-sm">
              Click elements to peel back layers. Read problem statements, systems architecture nodes, and metrics calculations dynamically inside the unified Case Study engine.
            </div>
          </div>

          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {Object.keys(MEDIA_REGISTRY.projects).map((projKey, idx) => {
              const project = MEDIA_REGISTRY.projects[projKey];
              // Alternate asymmetric structural column configurations
              const gridColSpan = idx === 0 ? 'lg:col-span-7' : idx === 1 ? 'lg:col-span-5' : 'lg:col-span-12';
              
              return (
                <div key={projKey} className={`${gridColSpan} space-y-4`}>
                  
                  <div 
                    className="relative rounded-3xl border border-zinc-800 bg-zinc-950 p-6 space-y-6 hover:border-[#7C3AED]/80 transition-all duration-300 group hover:shadow-[0_0_40px_rgba(124,58,237,0.1)]"
                    data-cursor="project"
                  >
                    
                    <div className="flex justify-between items-center border-b border-zinc-900 pb-4 text-xs font-mono-tech text-zinc-500">
                      <span>PROJECT INDEX: 0{idx+1}</span>
                      <span className="text-[#D9FF3F] uppercase">{project.subtitle}</span>
                    </div>

                    
                    <div className="aspect-video relative rounded-2xl overflow-hidden bg-black border border-zinc-900">
                      <CreativePlaceholder path={`${project.folder}${project.cover}`} label="Cover Screenshot Image" type="project" />
                      
                      
                      <div className="absolute inset-0 bg-[#7C3AED]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm pointer-events-none">
                        <div className="px-4 py-2 bg-black border border-[#D9FF3F] rounded-lg text-[#D9FF3F] text-xs font-mono-tech flex items-center gap-1.5 animate-bounce">
                          <Eye className="w-4.5 h-4.5" /> PEEL & LAUNCH CASE STUDY
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-4xl font-bebas text-white tracking-wide group-hover:text-[#D9FF3F] transition-colors">
                        {project.title}
                      </h3>
                      
                     
                      <p className="text-sm font-light text-zinc-400 leading-relaxed">
                        {project.caseStudy.problem.substring(0, 160)}...
                      </p>

                      
                      <div className="flex flex-wrap gap-2 pt-2">
                        {["YOLOv8", "Computer Vision", "FastAPI", "IoT"].map((tag, sIdx) => (
                          <span key={sIdx} className="px-2.5 py-1 text-[10px] rounded bg-zinc-900 border border-zinc-800 text-zinc-300 font-mono-tech uppercase">
                            {tag}
                          </span>
                        ))}
                      </div>

                      
                      <div className="flex gap-3 pt-4 border-t border-zinc-900">
                        <button 
                          onClick={() => setActiveCaseStudy(project)}
                          className="flex-1 px-4 py-3 bg-[#7C3AED] hover:bg-[#D9FF3F] text-white hover:text-black font-mono-tech text-xs font-bold rounded-xl transition-all cursor-pointer text-center"
                        >
                          LAUNCH FULL CASE STUDY →
                        </button>
                        <button 
                          onClick={() => openLightbox({
                            folderPath: project.folder,
                            galleryImages: project.screenshots,
                            title: `${project.title} Gallery`,
                            subtitle: project.subtitle
                          })}
                          className="p-3 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-[#D9FF3F] rounded-xl transition-all cursor-pointer"
                          title="Open Media Gallery"
                        >
                          <Camera className="w-4 h-4" />
                        </button>
                      </div>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section> */}

      {}
      <section id="skills" className="py-24 px-6 md:px-12 bg-[#08080a] relative">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <span className="text-xs font-mono-tech text-[#7C3AED] uppercase tracking-widest block">
                // SYSTEM CORE ASSETS
              </span>
              <h2 className="text-5xl md:text-7xl font-bebas text-white uppercase leading-none">
                ENGINEERING INTELLIGENCE CLOUD
              </h2>
            </div>

            {/* Category selection filters */}
            <div className="flex flex-wrap gap-2 font-mono-tech text-xs">
              {["ALL", "PROGRAMMING", "BACKEND", "INTELLIGENCE", "DATABASES", "DEVELOPMENT"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSkillCategory(cat)}
                  className={`px-4 py-2 rounded-lg border transition-all cursor-pointer uppercase ${
                    skillCategory === cat 
                      ? 'bg-[#D9FF3F] text-black border-[#D9FF3F]' 
                      : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Skills Visualization Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: 'Java', category: 'PROGRAMMING', val: 90, icon: <Code2 className="w-5 h-5 text-[#7C3AED]" /> },
              { name: 'Python', category: 'PROGRAMMING', val: 95, icon: <Code2 className="w-5 h-5 text-[#D9FF3F]" /> },
              { name: 'C/C++', category: 'PROGRAMMING', val: 85, icon: <Code2 className="w-5 h-5 text-zinc-400" /> },
              { name: 'React.js', category: 'DEVELOPMENT', val: 90, icon: <Code2 className="w-5 h-5 text-[#7C3AED]" /> },
              { name: 'Flask', category: 'BACKEND', val: 85, icon: <Database className="w-5 h-5 text-[#7C3AED]" /> },
              { name: 'Django', category: 'BACKEND', val: 80, icon: <Database className="w-5 h-5 text-[#D9FF3F]" /> },
              { name: 'FastAPI', category: 'BACKEND', val: 90, icon: <Database className="w-5 h-5 text-[#7C3AED]" /> },
              { name: 'SQL', category: 'DATABASES', val: 85, icon: <Database className="w-5 h-5 text-zinc-400" /> },
              { name: 'Firebase', category: 'DATABASES', val: 85, icon: <Database className="w-5 h-5 text-[#D9FF3F]" /> },
              { name: 'Supabase', category: 'DATABASES', val: 80, icon: <Database className="w-5 h-5 text-white" /> },
              { name: 'Git & GitHub', category: 'DEVELOPMENT', val: 95, icon: <FolderGit2 className="w-5 h-5 text-white" /> },
              { name: 'Machine Learning', category: 'INTELLIGENCE', val: 90, icon: <Cpu className="w-5 h-5 text-[#D9FF3F]" /> },
              { name: 'Deep Learning', category: 'INTELLIGENCE', val: 85, icon: <Cpu className="w-5 h-5 text-[#7C3AED]" /> },
              { name: 'Computer Vision', category: 'INTELLIGENCE', val: 95, icon: <Cpu className="w-5 h-5 text-white" /> },
              
            ].filter(skill => skillCategory === 'ALL' || skill.category === skillCategory).map((skill, sIdx) => (
              <div 
                key={sIdx} 
                className="p-5 rounded-2xl border border-zinc-900 bg-zinc-950 flex flex-col justify-between hover:border-[#D9FF3F] hover:shadow-[0_0_20px_rgba(219,255,63,0.05)] transition-all group"
                data-cursor="interactive"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
                    {skill.icon}
                  </div>
                  <span className="text-[10px] font-mono-tech text-zinc-600 uppercase">
                    {skill.category}
                  </span>
                </div>
                <div>
                  <h4 className="font-bebas text-2xl text-white tracking-wide group-hover:text-[#D9FF3F] transition-colors mb-2">
                    {skill.name}
                  </h4>
                  {/* Metric percentage dynamic bar bar */}
                  <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#7C3AED] to-[#D9FF3F] rounded-full transition-all duration-1000"
                      style={{ width: `${skill.val}%` }}
                    />
                  </div>
                  <div className="flex justify-between items-center text-[9px] font-mono-tech text-zinc-500 mt-1">
                    <span>PROFICIENCY</span>
                    <span>{skill.val}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {}
      {/* <section className="py-24 px-6 md:px-12 relative">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="space-y-4">
            <span className="text-xs font-mono-tech text-[#D9FF3F] uppercase tracking-widest block">
              // VERIFIABLE INTELLECTUAL CAPABILITIES
            </span>
            <h2 className="text-5xl md:text-7xl font-bebas text-white uppercase leading-none">
              VERIFIABLE SCHOLARSHIPS & ACCOLADES
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'AI & ML Expert Certification', issuer: 'Industrial Tech Hub', id: 'cert-01', link: 'https://credentials.example.com/ai-ml' },
              { title: 'Full Stack Systems Engineer', issuer: 'Global Developer Association', id: 'cert-02', link: 'https://credentials.example.com/fs' },
              { title: 'IoT Robotics Specialization', issuer: 'IEEE Robotics Division', id: 'cert-03', link: 'https://credentials.example.com/iot' }
            ].map((cert, cIdx) => (
              <div 
                key={cIdx} 
                className="p-6 rounded-3xl border border-zinc-800 bg-[#0c0c0e] relative overflow-hidden group hover:border-[#7C3AED] transition-all duration-300"
              >
                
                <div className="aspect-[4/3] relative rounded-2xl overflow-hidden bg-black mb-6">
                  <CreativePlaceholder path={`/assets/certificates/${cert.id}.jpg`} label="Collectible certificate image slot" />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <span className="text-[10px] font-mono-tech text-[#D9FF3F] uppercase tracking-wider block mb-1">
                        VERIFIABLE CERTIFICATE
                      </span>
                      <h3 className="text-2xl font-bebas text-white tracking-wide leading-tight group-hover:text-[#7C3AED] transition-colors">
                        {cert.title}
                      </h3>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-zinc-900 text-xs font-mono-tech text-zinc-500">
                    <span>ISSUER: {cert.issuer}</span>
                    <a 
                      href={cert.link} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-[#D9FF3F] hover:text-white flex items-center gap-1 transition-colors"
                      data-cursor="link"
                    >
                      VERIFY <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>*/}

      {}
      <section id="memories" className="py-24 px-6 md:px-12 bg-[#08080a] relative overflow-hidden">
        
        <div className="max-w-7xl mx-auto space-y-12 relative z-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <span className="text-xs font-mono-tech text-[#7C3AED] uppercase tracking-widest block">
                // TEAM BIOGRAPHY & HACKATHON DIARIES
              </span>
              <h2 className="text-5xl md:text-7xl font-bebas text-white uppercase leading-none">
                THE MEMORY WALL
              </h2>
            </div>

            
            <button
              onClick={() => setPolaroidsScatter(!polaroidsScatter)}
              className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-[#D9FF3F] text-white hover:text-black transition-all font-mono-tech text-xs border border-zinc-800 cursor-pointer uppercase tracking-wider"
            >
              MODE: {polaroidsScatter ? 'SCATTER ACTIVE' : 'GRID STACKED'}
            </button>
          </div>

          
          <div className="relative min-h-[500px] bg-black/60 rounded-3xl border border-zinc-900 p-8 flex flex-wrap gap-8 justify-center items-center">
            {MEDIA_REGISTRY.memories.map((memo, mIdx) => {
              
              // Generated pseudo spring rotation and offset offsets to mimic drag scatters
              const rotationDeg = polaroidsScatter ? (mIdx % 2 === 0 ? mIdx * 2.5 - 5 : mIdx * -3 + 4) : 0;
              const hoverOffset = polaroidsScatter ? "hover:scale-105 hover:rotate-0" : "";

              return (
                <div 
                  key={mIdx}
                  className={`w-64 bg-white p-4 pb-6 rounded-lg shadow-xl text-black transition-all duration-300 transform cursor-pointer relative ${hoverOffset}`}
                  style={{ 
                    transform: `rotate(${rotationDeg}deg)`
                  }}
                  onClick={() => openLightbox({
                    folderPath: '/assets/memories/',
                    galleryImages: [{ file: memo.file, caption: memo.caption }],
                    title: `Memory Archive: ${memo.event}`,
                    subtitle: memo.date
                  })}
                  data-cursor="camera"
                >
                  
                  <div className="aspect-square bg-zinc-200 border border-zinc-300 rounded overflow-hidden relative mb-4">
                    <CreativePlaceholder path={`/assets/memories/${memo.file}`} label={memo.event} />
                    
                   
                    <div className="absolute top-1 inset-x-0 mx-auto w-16 h-4 bg-yellow-200/50 backdrop-blur-sm shadow border border-yellow-300/20 transform -rotate-3" />
                  </div>

                 
                  <div className="space-y-2">
                    <p className="font-serif text-sm font-bold tracking-tight text-zinc-800 leading-tight">
                      "{memo.caption}"
                    </p>
                    <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 uppercase">
                      <span>{memo.event}</span>
                      <span>{memo.date}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {} 
      <section className="py-24 px-6 md:px-12 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Education column */}
          <div className="lg:col-span-6 space-y-8">
            <h3 className="text-3xl font-bebas text-white tracking-wider uppercase border-b border-zinc-900 pb-4 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-[#D9FF3F]" /> EDUCATION CHRONICLE
            </h3>
            
            <div className="space-y-6">
              {[
                { title: 'B.Tech in Computer Science Engineering', inst: 'Techno Main Salt Lake', period: '2024 - 2028', desc: 'Focusing on Computer Vision, Artificial Intelligence systems, discrete mathematics, and distributed server architectures.' },
                { title: 'Higher Secondary Schooling (CBSE)', inst: 'Satyanarayan Academy', period: '2022 - 2024', desc: 'Completed my higher secondary education with a focus on physics chemistry and mathematics.' }
              ].map((edu, eIdx) => (
                <div key={eIdx} className="p-6 rounded-2xl border border-zinc-900 bg-zinc-950/40 relative">
                  <div className="absolute top-6 right-6 font-mono-tech text-xs text-[#D9FF3F]">
                    {edu.period}
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2 leading-tight">
                    {edu.title}
                  </h4>
                  <p className="text-xs font-mono-tech text-zinc-500 mb-4">{edu.inst}</p>
                  <p className="text-sm font-light text-zinc-400 leading-relaxed">
                    {edu.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Work / Competition timeline */}
          <div className="lg:col-span-6 space-y-8">
            <h3 className="text-3xl font-bebas text-white tracking-wider uppercase border-b border-zinc-900 pb-4 flex items-center gap-2">
              <Briefcase className="w-6 h-6 text-[#7C3AED]" /> DEVELOPMENT JOURNEY
            </h3>

            <div className="space-y-6">
              {[
                { role: 'Technical Head', team: 'Build Club', period: '2026 - Present', desc: 'Technical head for the Build Club, leading development efforts and mentoring team members.' },
                { role: 'Software Developer', team: 'Build Club', period: '2024 - Present', desc: 'Developed and maintained software solutions for the Build Club, collaborating with team members to deliver high-quality products.' }
              ].map((work, wIdx) => (
                <div key={wIdx} className="p-6 rounded-2xl border border-zinc-900 bg-zinc-950/40 relative">
                  <div className="absolute top-6 right-6 font-mono-tech text-xs text-[#7C3AED]">
                    {work.period}
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2 leading-tight">
                    {work.role}
                  </h4>
                  <p className="text-xs font-mono-tech text-zinc-500 mb-4">{work.team}</p>
                  <p className="text-sm font-light text-zinc-400 leading-relaxed">
                    {work.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {}
      <section id="contact" className="py-24 px-6 md:px-12 bg-black border-t border-zinc-900 relative">
        {/* Animated Background neon wave */}
        <div className="absolute bottom-0 left-0 w-full h-[300px] bg-gradient-to-t from-[#7C3AED]/5 to-transparent neon-wave pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
          
          {/* Headline details column */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-mono-tech text-[#D9FF3F] uppercase tracking-widest block">
                // SYSTEM CORE COMMS
              </span>
              <h2 className="text-5xl md:text-8xl font-bebas text-white uppercase leading-none">
                LET'S BUILD <br />SOMETHING <br />MEANINGFUL.
              </h2>
            </div>

            <p className="text-zinc-400 font-light max-w-md text-base leading-relaxed">
              Have a high-scale IoT framework, complex AI model, or premium frontend platform that requires expert design and execution? Let's connect.
            </p>

            {/* Direct Copy email wrapper */}
            <div className="space-y-3">
              <span className="text-xs font-mono-tech text-zinc-500 uppercase block">DIRECT EMAIL:</span>
              <div className="flex items-center gap-3">
                <button 
                  onClick={copyEmailAddress}
                  className="px-5 py-4 rounded-xl bg-zinc-950 border border-zinc-800 text-white hover:border-[#D9FF3F] font-mono-tech text-sm flex items-center gap-3 transition-all cursor-pointer group"
                  data-cursor="interactive"
                >
                  dithere10@gmail.com
                  {formCopied ? (
                    <span className="text-[#D9FF3F] flex items-center gap-1 text-xs">
                      <Check className="w-4 h-4" /> COPIED!
                    </span>
                  ) : (
                    <Copy className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
                  )}
                </button>
              </div>
            </div>

            {/* Social linkages */}
            <div className="flex gap-4">
              {[
                { icon: <Github className="w-5 h-5" />, href: 'https://github.com/Dithere', handle: '@Dithere' },
                { icon: <Linkedin className="w-5 h-5" />, href: 'https://www.linkedin.com/in/aditya-narayan-mishra-b66011309?utm_source=share_via&utm_content=profile&utm_medium=member_android', handle: '/ad' },
                { icon: <Instagram className="w-5 h-5" />, href: 'https://instagram.com/dity.10', handle: '@dity.10' }
              ].map((soc, sIdx) => (
                <a 
                  key={sIdx} 
                  href={soc.href} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-3.5 rounded-full bg-zinc-950 border border-zinc-900 text-zinc-400 hover:text-white hover:border-[#7C3AED] transition-all"
                  title={soc.handle}
                  data-cursor="link"
                >
                  {soc.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Futuristic Contact Form Card */}
          <div className="lg:col-span-6">
            <div className="p-8 rounded-3xl border border-zinc-800 bg-zinc-950/60 backdrop-blur-md space-y-6">
              
              <div className="flex justify-between items-center border-b border-zinc-900 pb-4 text-xs font-mono-tech text-zinc-500">
                <span>COMMS PROTOCOL v2.0</span>
                <span className="text-[#D9FF3F] animate-pulse">● PORT OPEN</span>
              </div>

              {formSubmitted ? (
                <div className="p-8 border border-[#D9FF3F]/30 rounded-2xl bg-[#D9FF3F]/5 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#D9FF3F]/10 border border-[#D9FF3F]/20 flex items-center justify-center mx-auto">
                    <Sparkles className="w-7 h-7 text-[#D9FF3F] animate-spin" />
                  </div>
                  <h3 className="font-bebas text-3xl text-white tracking-wide">
                    TRANSMISSION DISPATCHED SUCCESS!
                  </h3>
                  <p className="text-zinc-400 font-mono-tech text-xs max-w-sm mx-auto leading-relaxed">
                    Your dynamic payload message has been verified and stored in queue buffers. Aditya will establish immediate contact shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono-tech text-zinc-400 uppercase tracking-widest block">
                      YOUR NAME / ORGANISATION
                    </label>
                    <input 
                      type="text" 
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="e.g. Obys Agency Partner" 
                      className="w-full px-4 py-3.5 rounded-xl bg-black border border-zinc-800 text-white placeholder-zinc-700 text-sm focus:outline-none focus:border-[#7C3AED] transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-mono-tech text-zinc-400 uppercase tracking-widest block">
                      YOUR TRANSMISSION EMAIL
                    </label>
                    <input 
                      type="email" 
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="e.g. partner@agency.com" 
                      className="w-full px-4 py-3.5 rounded-xl bg-black border border-zinc-800 text-white placeholder-zinc-700 text-sm focus:outline-none focus:border-[#7C3AED] transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-mono-tech text-zinc-400 uppercase tracking-widest block">
                      MESSAGE PAYLOAD DETAILED SPECIFICATIONS
                    </label>
                    <textarea 
                      required
                      rows="4"
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="e.g. Designing a high-performance computer vision analytics node..." 
                      className="w-full px-4 py-3.5 rounded-xl bg-black border border-zinc-800 text-white placeholder-zinc-700 text-sm focus:outline-none focus:border-[#7C3AED] transition-all resize-none"
                    />
                  </div>

                  {/* Submit Trigger with magnetic indicator */}
                  <button 
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#D9FF3F] text-black font-bebas text-2xl tracking-wider flex items-center justify-center gap-3 hover:shadow-[0_0_20px_rgba(219,255,63,0.25)] transition-all cursor-pointer"
                    data-cursor="interactive"
                  >
                    DISPATCH TELEMETRY <ChevronRight className="w-5 h-5 text-black" />
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>
      </section>

      {}
      <footer className="py-8 px-6 md:px-12 bg-black border-t border-zinc-950 text-center text-[10px] font-mono-tech text-zinc-700 uppercase tracking-widest">
        © 2026 ADITYA NARAYAN MISHRA • TYPOGRAPHY MEETS TECHNOLOGY • DESIGN × AI ENGINEER
      </footer>

    </div>
  );
}