import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Phone } from 'lucide-react';

const WhatsAppBubble = () => {
  const [isOpen, setIsOpen] = useState(false);

  const contacts = [
    {
      name: 'Opção de Contato 1',
      number: '+55 11 97344-2460',
      link: 'https://wa.me/5511973442460'
    },
    {
      name: 'Opção de Contato 2',
      number: '+55 11 97432-4160',
      link: 'https://wa.me/5511974324160'
    }
  ];

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-20 right-0 w-72 bg-navy-800 border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="bg-light-blue p-4 flex justify-between items-center">
              <div className="flex items-center gap-2 text-navy-900 font-bold">
                <MessageCircle size={20} />
                <span>Suporte WhatsApp</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-navy-900/50 hover:text-navy-900 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-4 space-y-3">
              <p className="text-xs text-white/50 font-medium uppercase tracking-wider mb-2">Escolha um especialista:</p>
              {contacts.map((contact, index) => (
                <a
                  key={index}
                  href={contact.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-3 bg-navy-900 border border-white/5 rounded-xl hover:border-light-blue/30 hover:bg-navy-700 transition-all group"
                >
                  <div className="w-10 h-10 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 group-hover:bg-green-500 group-hover:text-white transition-all">
                    <Phone size={18} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{contact.name}</div>
                    <div className="text-xs text-white/50">{contact.number}</div>
                  </div>
                </a>
              ))}
            </div>
            
            <div className="p-4 bg-navy-900/50 text-center">
              <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold">GFSystems - Soluções em Gestão de Transportes</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 ${
          isOpen ? 'bg-white text-navy-900' : 'bg-green-500 text-white'
        }`}
      >
        {isOpen ? <X size={32} /> : <MessageCircle size={32} />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full border-2 border-navy-900 flex items-center justify-center text-[10px] font-bold">2</span>
        )}
      </motion.button>
    </div>
  );
};

export default WhatsAppBubble;
