import React from 'react';
import { X, ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import { DemoProject } from '../../types';

interface ProjectModalProps {
  project: DemoProject;
  onClose: () => void;
}

const colorStyles = {
  cyan: {
    badge: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    button: "bg-cyan-600 hover:bg-cyan-500"
  },
  purple: {
    badge: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    button: "bg-purple-600 hover:bg-purple-500"
  },
  pink: {
    badge: "text-pink-400 bg-pink-500/10 border-pink-500/20",
    button: "bg-pink-600 hover:bg-pink-500"
  }
};

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const styles = colorStyles[project.accentColor];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" 
        onClick={onClose}
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-slate-900 border border-white/10 w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl shadow-black/50 z-10"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition z-20 backdrop-blur-md"
        >
          <X size={20} />
        </button>

        <div className="h-64 md:h-80 overflow-hidden relative group">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-90" />
        </div>

        <div className="p-8">
          <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border ${styles.badge}`}>
            {project.category}
          </div>
          
          <h3 className="text-3xl md:text-4xl font-bold mb-4">{project.title}</h3>
          <p className="text-slate-300 mb-8 leading-relaxed text-lg">
            {project.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); alert("This is a demo link. In a real app, this would take you to the live site."); }}
              className={`flex items-center justify-center gap-2 px-8 py-3 ${styles.button} text-white rounded-lg font-bold transition shadow-lg transform active:scale-95`}
            >
              <ExternalLink size={18} />
              Visit Live Site
            </a>
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); alert("This is a demo link. In a real app, this would open the GitHub repository."); }}
              className="flex items-center justify-center gap-2 px-8 py-3 border border-white/10 hover:border-white/30 bg-white/5 hover:bg-white/10 text-white rounded-lg font-bold transition transform active:scale-95"
            >
              <Github size={18} />
              View Code
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};