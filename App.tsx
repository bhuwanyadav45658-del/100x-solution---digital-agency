import React, { useState } from 'react';
import { HeroScene } from './components/3d/HeroScene';
import { ServiceIcon } from './components/3d/ServiceIcons';
import { SectionWrapper } from './components/ui/SectionWrapper';
import { ProjectModal } from './components/ui/ProjectModal';
import { ContactModal } from './components/ui/ContactModal';
import { Navbar } from './components/Navbar';
import { CheckCircle, ArrowRight, Code, Zap, Smartphone, ShoppingCart, Globe, Layers, BarChart, Database, Rocket, Instagram } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { DemoProject } from './types';

const PROJECTS: DemoProject[] = [
  {
    id: 1,
    title: "Searchiva",
    category: "SaaS Platform",
    description: "A high-density data visualization platform for fintech startups using React and D3. Features real-time websocket updates, customizable widgets, and dark mode optimizations.",
    image: "https://searchiva.100xsolutions.live/",
    accentColor: "cyan",
    url: "https://searchiva.100xsolutions.live/"
  },
  {
    id: 2,
    title: "Calculator",
    category: "Developer Tool",
    description: "A powerful calculator and mathematical computation tool. Perform complex calculations with ease and precision.",
    image: "https://calculator.100xsolutions.live/",
    accentColor: "purple",
    url: "https://calculator.100xsolutions.live/"
  },
  {
    id: 3,
    title: "Know Your Law India",
    category: "Corporate Website",
    description: "Legal information platform providing easy access to Indian laws and regulations. Built for accessibility and clarity.",
    image: "https://know-your-law-india.100xsolutions.live/",
    accentColor: "pink",
    url: "https://know-your-law-india.100xsolutions.live/"
  },
  {
    id: 4,
    title: "Tools Hub",
    category: "Developer Tool",
    description: "A comprehensive collection of developer tools and utilities. Everything you need for development in one place.",
    image: "https://100xsolutions.live/tools",
    accentColor: "cyan",
    url: "https://100xsolutions.live/tools"
  }
];

const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<DemoProject | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);

  const handleOpenProject = (project: DemoProject) => {
    setSelectedProject(project);
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
  };

  const handleScrollToPortfolio = () => {
    const portfolioSection = document.getElementById('portfolio');
    if (portfolioSection) {
      portfolioSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-cyan-500 selection:text-white">
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={handleCloseProject} />
        )}
        {isContactOpen && (
          <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
        )}
      </AnimatePresence>

      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex items-center overflow-hidden">
        {/* Full Screen 3D Scene Background */}
        <div className="absolute inset-0 w-full h-full z-0">
          <HeroScene />
        </div>

        {/* Background Gradients Overlay */}
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-900/30 rounded-full blur-[100px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-cyan-900/20 rounded-full blur-[100px]" />
        </div>

        {/* Content Overlay */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 w-full relative z-10">
          <div className="space-y-6">
            <div className="inline-block px-3 py-1 border border-cyan-500/30 rounded-full bg-cyan-950/30 backdrop-blur-sm">
                <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">Digital Innovation Lab</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Future-Ready <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                Websites & Apps
              </span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-lg leading-relaxed">
              100x Solution designs high-performance websites, progressive web apps, and eCommerce platforms that drive growth and deliver seamless user experiences.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={() => setIsContactOpen(true)}
                className="px-8 py-4 bg-white text-slate-900 font-bold rounded-lg hover:bg-slate-100 transition shadow-[0_0_20px_rgba(255,255,255,0.3)] flex items-center justify-center gap-2"
              >
                Start Your Project <ArrowRight className="w-4 h-4" />
              </button>
              <button 
                onClick={handleScrollToPortfolio}
                className="px-8 py-4 border border-white/20 hover:border-white/50 bg-white/5 backdrop-blur-sm rounded-lg font-semibold transition flex items-center justify-center"
              >
                View Our Work
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT MINI */}
      <SectionWrapper className="text-center">
        <h2 className="text-2xl md:text-3xl font-light text-slate-300 max-w-4xl mx-auto leading-relaxed">
          "We craft <span className="text-white font-semibold">fast, scalable, and beautifully designed</span> digital platforms tailored to your business goals. From marketing websites to complex web applications and online stores, we build solutions that perform."
        </h2>
      </SectionWrapper>

      {/* 3. SERVICES SECTION */}
      <SectionWrapper id="services">
        <div className="mb-12">
           <h3 className="text-cyan-400 font-bold tracking-wider uppercase text-sm mb-2">Our Expertise</h3>
           <h2 className="text-4xl md:text-5xl font-bold">Digital Solutions</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Custom Web */}
          <div className="glass-panel p-8 rounded-2xl hover:border-cyan-500/30 transition-colors group">
            <ServiceIcon type="web" />
            <div className="mt-4">
               <h3 className="text-2xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">Custom Web Development</h3>
               <p className="text-slate-400 leading-relaxed mb-6">
                 High-performance, modern websites built with the latest technologies. Fully responsive, SEO-friendly, and optimized for speed.
               </p>
               <ul className="space-y-2">
                 <li className="flex items-center text-sm text-slate-300"><Code className="w-4 h-4 mr-2 text-cyan-500"/> React / Next.js Experts</li>
                 <li className="flex items-center text-sm text-slate-300"><Zap className="w-4 h-4 mr-2 text-cyan-500"/> 99+ Performance Score</li>
               </ul>
            </div>
          </div>

          {/* PWAs */}
          <div className="glass-panel p-8 rounded-2xl hover:border-purple-500/30 transition-colors group">
            <ServiceIcon type="pwa" />
            <div className="mt-4">
               <h3 className="text-2xl font-bold mb-3 group-hover:text-purple-400 transition-colors">Progressive Web Apps</h3>
               <p className="text-slate-400 leading-relaxed mb-6">
                 App-like experiences delivered through the web. Offline support, push notifications, and installable on mobile devices.
               </p>
               <ul className="space-y-2">
                 <li className="flex items-center text-sm text-slate-300"><Smartphone className="w-4 h-4 mr-2 text-purple-500"/> Mobile First Design</li>
                 <li className="flex items-center text-sm text-slate-300"><Database className="w-4 h-4 mr-2 text-purple-500"/> Offline Functionality</li>
               </ul>
            </div>
          </div>

          {/* eCommerce */}
          <div className="glass-panel p-8 rounded-2xl hover:border-pink-500/30 transition-colors group">
            <ServiceIcon type="ecom" />
            <div className="mt-4">
               <h3 className="text-2xl font-bold mb-3 group-hover:text-pink-400 transition-colors">eCommerce Solutions</h3>
               <p className="text-slate-400 leading-relaxed mb-6">
                 Powerful online stores with secure payments, product management, order tracking, and scalable infrastructure.
               </p>
               <ul className="space-y-2">
                 <li className="flex items-center text-sm text-slate-300"><ShoppingCart className="w-4 h-4 mr-2 text-pink-500"/> High Conversion UI</li>
                 <li className="flex items-center text-sm text-slate-300"><BarChart className="w-4 h-4 mr-2 text-pink-500"/> Analytics Integrated</li>
               </ul>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* 4. DIGITAL TOOLS SECTION */}
      <SectionWrapper id="portfolio" className="bg-slate-900/50 rounded-3xl my-20">
         <div className="text-center mb-16 pt-10">
           <h2 className="text-4xl md:text-5xl font-bold mb-4">See Our Digital Tools</h2>
           <p className="text-slate-400">Explore our live projects and tools.</p>
         </div>

         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 pb-10">
           {PROJECTS.map((project) => {
             // Dynamic border color class based on accent
             const borderColorClass = project.accentColor === 'cyan' ? 'hover:border-cyan-500/50' : 
                                      project.accentColor === 'purple' ? 'hover:border-purple-500/50' : 
                                      'hover:border-pink-500/50';
             
             const textColorClass = project.accentColor === 'cyan' ? 'text-cyan-400' : 
                                    project.accentColor === 'purple' ? 'text-purple-400' : 
                                    'text-pink-400';
             
             const gradientClass = project.accentColor === 'cyan' ? 'from-cyan-600/20 to-blue-600/20' : 
                                   project.accentColor === 'purple' ? 'from-purple-600/20 to-pink-600/20' : 
                                   'from-pink-600/20 to-rose-600/20';

             return (
               <a 
                 key={project.id} 
                 href={project.url} 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className={`group relative overflow-hidden rounded-xl bg-slate-800 border border-white/5 ${borderColorClass} transition-all duration-300 flex flex-col hover:-translate-y-2 hover:shadow-xl`}
               >
                  <div className={`h-48 overflow-hidden bg-gradient-to-br ${gradientClass} relative flex items-center justify-center`}>
                     <div className="text-center p-4">
                        <Globe className={`w-16 h-16 mx-auto mb-2 ${textColorClass}`} />
                        <div className={`text-sm font-mono text-slate-400 bg-slate-900/50 rounded px-2 py-1 backdrop-blur`}>
                           {project.url.replace('https://', '').replace('/', '')}
                        </div>
                     </div>
                  </div>
                  <div className="p-6 relative flex flex-col flex-grow">
                     <div className={`text-xs ${textColorClass} font-bold uppercase tracking-wider mb-2`}>{project.category}</div>
                     <h3 className="text-xl font-bold mb-2 group-hover:text-white transition-colors">{project.title}</h3>
                     <p className="text-slate-400 text-sm mb-4 line-clamp-2 flex-grow">{project.description}</p>
                     <div className="flex gap-3 mt-auto">
                       <span className={`text-sm font-semibold text-white flex items-center hover:${textColorClass} transition`}>
                         Try Now <ArrowRight className="w-3 h-3 ml-1" />
                       </span>
                     </div>
                  </div>
               </a>
             );
           })}
         </div>
      </SectionWrapper>

      {/* 5. PROCESS SECTION */}
      <SectionWrapper id="process">
        <div className="text-center mb-16">
           <h2 className="text-3xl md:text-4xl font-bold">How We Build</h2>
        </div>
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent -translate-y-1/2 z-0" />
          
          <div className="grid md:grid-cols-4 gap-8 relative z-10">
            {[
              { title: "Discovery", icon: <Globe className="w-6 h-6" />, desc: "We map out your goals and technical requirements." },
              { title: "Design", icon: <Layers className="w-6 h-6" />, desc: "High-fidelity UI/UX prototyping and system architecture." },
              { title: "Build", icon: <Code className="w-6 h-6" />, desc: "Agile development with rigorous testing cycles." },
              { title: "Launch", icon: <Rocket className="w-6 h-6" />, desc: "Deployment, optimization, and growth monitoring." }
            ].map((step, idx) => (
              <div key={idx} className="bg-slate-900 border border-white/10 p-6 rounded-xl text-center hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-2 shadow-lg">
                <div className="w-12 h-12 mx-auto bg-slate-800 rounded-full flex items-center justify-center mb-4 text-cyan-400 border border-white/5">
                  {step.icon}
                </div>
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-slate-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* 6. WHY US & STATS */}
      <SectionWrapper id="benefits" className="grid md:grid-cols-2 gap-16 items-center">
         <div>
            <h2 className="text-4xl font-bold mb-6">Why 100x Solution?</h2>
            <div className="space-y-4">
              {[
                "Custom-built architecture, no cookie-cutter templates",
                "Mobile-first, responsive design principles",
                "Secure, scalable, and cloud-ready codebases",
                "Long-term technical support and maintenance"
              ].map((item, i) => (
                <div key={i} className="flex items-start">
                   <CheckCircle className="w-6 h-6 text-cyan-500 mr-3 shrink-0" />
                   <span className="text-slate-300 text-lg">{item}</span>
                </div>
              ))}
            </div>
         </div>
         <div className="grid grid-cols-2 gap-4">
            <div className="glass-panel p-6 rounded-xl text-center">
               <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-2">99%</div>
               <div className="text-sm text-slate-400 uppercase tracking-wider">Lighthouse Score</div>
            </div>
            <div className="glass-panel p-6 rounded-xl text-center">
               <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 mb-2">&lt;2s</div>
               <div className="text-sm text-slate-400 uppercase tracking-wider">Load Time</div>
            </div>
            <div className="glass-panel p-6 rounded-xl text-center col-span-2">
               <div className="text-4xl font-bold text-white mb-2">100+</div>
               <div className="text-sm text-slate-400 uppercase tracking-wider">Projects Delivered Successfully</div>
            </div>
         </div>
      </SectionWrapper>

      {/* 7. CTA SECTION */}
      <section id="contact" className="py-24 px-4 relative overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-blue-950 opacity-50 z-0" />
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 z-0" />
         
         <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 neon-glow inline-block text-white">Let's Build Your Next <br/> Digital Platform</h2>
            <p className="text-xl text-slate-300 mb-10">Ready to scale your business with a high-performance website or app?</p>
            <button 
              onClick={() => setIsContactOpen(true)}
              className="px-10 py-5 bg-cyan-500 text-white font-bold rounded-full text-lg hover:bg-cyan-400 transition transform hover:scale-105 shadow-[0_0_40px_rgba(6,182,212,0.4)]"
            >
              Get a Free Consultation
            </button>
         </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="bg-black border-t border-white/10 py-12 px-4 md:px-8">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
               <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                  <Rocket className="text-cyan-600 w-6 h-6" />
                  <span className="text-xl font-bold">100x Solution</span>
               </div>
               <p className="text-slate-500 text-sm mb-2">AI & Digital Product Agency</p>
               <a href="mailto:100xsolutions.team@gmail.com" className="text-sm text-cyan-500 hover:text-cyan-400 transition font-medium">
                  100xsolutions.team@gmail.com
               </a>
            </div>
            <div className="flex space-x-6 text-slate-400">
               <a href="https://instagram.com/100xsolution.live" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 hover:border-purple-500/60 hover:from-purple-600/40 hover:to-pink-600/40 transition-all duration-300 hover:scale-105">
               <Instagram className="w-5 h-5 text-pink-400 group-hover:text-pink-300 transition-colors" />
               <span className="font-medium group-hover:text-white transition-colors">@100xsolution.live</span>
            </a>
            </div>
            <div className="text-slate-500 text-sm">
               &copy; {new Date().getFullYear()} 100x Solution. All rights reserved.
            </div>
         </div>
      </footer>
    </div>
  );
};

export default App;