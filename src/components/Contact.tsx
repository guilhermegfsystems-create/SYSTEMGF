import React from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold tracking-widest text-light-blue uppercase mb-4">
              Entre em Contato
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Contate Nossa Equipe
            </h3>
            <p className="text-lg text-white/70 mb-12 leading-relaxed">
              Fale diretamente com nossos especialistas e descubra como a GFSystems pode transformar suas operações logísticas. 
              Estamos prontos para construir o futuro da sua gestão de transportes juntos.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-light-blue/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="text-light-blue" size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-1">E-mail</h4>
                  <p className="text-white/60">comercial.gfsystems@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-light-blue/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="text-light-blue" size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-1">Telefone</h4>
                  <p className="text-white/60">+55 11 97344-2460</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-light-blue/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-light-blue" size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-1">Nosso Escritório</h4>
                  <p className="text-white/60">São Paulo, SP - Brasil</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-navy-900 p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-white/70 ml-1">Nome Completo</label>
                  <input 
                    type="text" 
                    placeholder="Seu Nome"
                    className="w-full bg-navy-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-light-blue transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-white/70 ml-1">E-mail Corporativo</label>
                  <input 
                    type="email" 
                    placeholder="seu@email.com"
                    className="w-full bg-navy-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-light-blue transition-all"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-white/70 ml-1">Empresa</label>
                <input 
                  type="text" 
                  placeholder="Sua Empresa"
                  className="w-full bg-navy-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-light-blue transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-white/70 ml-1">Mensagem</label>
                <textarea 
                  rows={4}
                  placeholder="Como podemos ajudar?"
                  className="w-full bg-navy-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-light-blue transition-all resize-none"
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-light-blue text-navy-900 font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-light-blue/20"
              >
                Enviar Mensagem <Send size={18} />
              </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
