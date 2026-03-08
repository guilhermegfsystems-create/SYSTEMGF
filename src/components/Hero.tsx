import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background with a professional logistics tech image */}
      <div className="absolute inset-0 z-0 bg-navy-900">
        <div className="absolute inset-0 opacity-40 flex items-center justify-center pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=1920&h=1080" 
            alt="GFSystems Logistics Tech" 
            className="w-full h-full object-cover mix-blend-overlay"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/60 via-navy-900/80 to-navy-900" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-light-blue uppercase bg-light-blue/10 border border-light-blue/20 rounded-full">
            Especialistas em Tecnologia Logística
          </span>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-8 leading-[1.1]">
            Soluções Inteligentes em <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-light-blue to-white">
              Gestão de Transportes
            </span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/70 mb-12 leading-relaxed">
            Auditoria de Fretes, Sistemas TMS e Automação Operacional para Empresas de Logística.
            Otimize sua cadeia de suprimentos com inteligência baseada em dados.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 bg-light-blue text-navy-900 font-bold rounded-full flex items-center justify-center gap-2 transition-all shadow-lg shadow-light-blue/20"
            >
              Falar com um Especialista <ArrowRight size={20} />
            </motion.a>
            
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#services"
              className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-full border border-white/10 flex items-center justify-center gap-2 transition-all"
            >
              Nossas Soluções <ChevronRight size={20} />
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-1.5 bg-light-blue rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
