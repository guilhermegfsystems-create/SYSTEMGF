import React from 'react';
import { Linkedin, Mail, MessageCircle, Github, Twitter, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <a href="#home" className="text-2xl font-bold tracking-tighter flex items-center gap-2">
              <span className="text-light-blue">GF</span>
              <span className="text-white">Systems</span>
            </a>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Soluções em Gestão de Transportes. 
              Especializada em TMS, Auditoria de Frete e Automação Operacional para a indústria logística.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/gfsystems.tech?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-white/50 hover:bg-light-blue hover:text-navy-900 transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-white/50 hover:bg-light-blue hover:text-navy-900 transition-all">
                <Linkedin size={18} />
              </a>
              <a href="mailto:comercial.gfsystems@gmail.com" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-white/50 hover:bg-light-blue hover:text-navy-900 transition-all">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Links Rápidos</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-white/50 hover:text-light-blue text-sm transition-colors">Início</a></li>
              <li><a href="#about" className="text-white/50 hover:text-light-blue text-sm transition-colors">Sobre Nós</a></li>
              <li><a href="#services" className="text-white/50 hover:text-light-blue text-sm transition-colors">Nossos Serviços</a></li>
              <li><a href="#automation" className="text-white/50 hover:text-light-blue text-sm transition-colors">Automação</a></li>
              <li><a href="#contact" className="text-white/50 hover:text-light-blue text-sm transition-colors">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Serviços</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="text-white/50 hover:text-light-blue text-sm transition-colors">Auditoria de Frete</a></li>
              <li><a href="#services" className="text-white/50 hover:text-light-blue text-sm transition-colors">Desenvolvimento de TMS</a></li>
              <li><a href="#automation" className="text-white/50 hover:text-light-blue text-sm transition-colors">Automação de Processos</a></li>
              <li><a href="#services" className="text-white/50 hover:text-light-blue text-sm transition-colors">Inteligência Logística</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Newsletter</h4>
            <p className="text-white/50 text-sm mb-6">Fique atualizado com as últimas tendências em tecnologia logística.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Seu e-mail"
                className="w-full bg-navy-800 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-light-blue transition-all"
              />
              <button className="absolute right-2 top-2 bg-light-blue text-navy-900 px-3 py-1 rounded-md text-xs font-bold hover:bg-light-blue/80 transition-colors">
                Participar
              </button>
            </div>
          </div>

        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/30 text-xs font-medium uppercase tracking-widest">
            © {currentYear} GFSystems. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-8">
            <a href="#" className="text-white/30 hover:text-white text-xs transition-colors">Política de Privacidade</a>
            <a href="#" className="text-white/30 hover:text-white text-xs transition-colors">Termos de Serviço</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
