import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const About = () => {
  const expertise = [
    'Auditoria e otimização de custos de frete',
    'Desenvolvimento de sistemas TMS personalizados',
    'Automação de processos operacionais repetitivos',
    'Inteligência de dados aplicada à logística',
    'Monitoramento de desempenho operacional',
  ];

  return (
    <section id="about" className="py-24 bg-navy-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold tracking-widest text-light-blue uppercase mb-4">
              Nossa Identidade
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Sobre a GFSystems
            </h3>
            <div className="text-lg text-white/70 mb-8 space-y-6 leading-relaxed">
              <p>
                A GFSystems nasceu a partir da experiência prática de dois profissionais que atuavam diretamente em operações de auditoria de fretes e gestão logística. Durante o dia a dia das operações, foram identificados diversos gaps operacionais, processos manuais ineficientes e oportunidades claras de melhoria dentro da gestão de transportes.
              </p>
              <p>
                A partir dessa visão, surgiu a iniciativa de desenvolver soluções tecnológicas capazes de transformar processos operacionais complexos em rotinas mais eficientes, automatizadas e inteligentes.
              </p>
              <p>
                Assim foi criada a GFSystems, com o objetivo de desenvolver sistemas especializados, automações operacionais e ferramentas de gestão logística que auxiliem empresas a reduzir custos, aumentar a produtividade e ter maior controle sobre suas operações.
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-white mb-6">Com foco em inovação, eficiência e inteligência operacional, a GFSystems trabalha no desenvolvimento de soluções voltadas para:</h4>
              {expertise.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="text-light-blue flex-shrink-0" size={20} />
                  <span className="text-white/80">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=800&h=600" 
                alt="GFSystems Soluções Logísticas" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-navy-900/10 mix-blend-multiply" />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-light-blue/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-light-blue/20 rounded-full blur-3xl" />
            

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
