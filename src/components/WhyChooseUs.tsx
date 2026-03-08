import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Zap, TrendingDown, Settings, Database } from 'lucide-react';

const WhyChooseUs = () => {
  const reasons = [
    {
      title: 'Especialistas em Tecnologia Logística',
      description: 'Experiência prática no setor de transportes, aliada ao desenvolvimento de soluções tecnológicas voltadas para operações logísticas.',
      icon: <ShieldCheck className="text-light-blue" size={24} />,
    },
    {
      title: 'Soluções Personalizadas para Transportadoras',
      description: 'Desenvolvemos sistemas e automações adaptados à realidade operacional de cada empresa.',
      icon: <Settings className="text-light-blue" size={24} />,
    },
    {
      title: 'Expertise em Redução de Custos',
      description: 'Identificamos oportunidades de economia através da auditoria de fretes, análise de dados e otimização de processos.',
      icon: <TrendingDown className="text-light-blue" size={24} />,
    },
    {
      title: 'Automação de Processos Operacionais',
      description: 'Eliminamos tarefas repetitivas através de robôs e automações inteligentes que aumentam a eficiência da operação.',
      icon: <Zap className="text-light-blue" size={24} />,
    },
    {
      title: 'Logística Baseada em Dados',
      description: 'Transformamos dados operacionais em informações estratégicas para apoiar a tomada de decisão.',
      icon: <Database className="text-light-blue" size={24} />,
    },
  ];

  return (
    <section id="why-us" className="py-24 bg-navy-900 relative overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-light-blue rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-light-blue rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold tracking-widest text-light-blue uppercase mb-4">
              Nossa Proposta de Valor
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Por que escolher a GFSystems?
            </h3>
            <div className="text-lg text-white/70 mb-12 space-y-6 leading-relaxed">
              <p>
                Unimos experiência real na operação logística com tecnologia avançada, desenvolvendo soluções capazes de transformar processos complexos em operações mais eficientes, automatizadas e inteligentes.
              </p>
              <p>
                Nosso foco é ajudar empresas de transporte e logística a reduzir custos operacionais, aumentar a produtividade e ter total controle sobre suas operações de frete.
              </p>
              <p>
                Na GFSystems, cada solução é pensada para gerar ganhos reais de eficiência, segurança de dados e melhoria contínua dos processos operacionais.
              </p>
            </div>

            <div className="space-y-8">
              <h4 className="text-2xl font-bold text-white mb-6">Nossos Diferenciais</h4>
              <div className="grid grid-cols-1 gap-6">
                {reasons.map((reason, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4 p-6 bg-navy-800/50 border border-white/5 rounded-2xl hover:border-light-blue/20 transition-all group"
                  >
                    <div className="w-12 h-12 bg-light-blue/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-light-blue/20 transition-colors">
                      {reason.icon}
                    </div>
                    <div>
                      <h5 className="text-white font-bold mb-2">{reason.title}</h5>
                      <p className="text-white/60 text-sm leading-relaxed">{reason.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <div className="relative w-full max-w-md aspect-square bg-navy-800 rounded-3xl border border-white/10 p-8 flex items-center justify-center overflow-hidden shadow-2xl">
              <div className="absolute inset-0 opacity-10">
                <svg width="100%" height="100%" viewBox="0 0 100 100">
                  <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
                  </pattern>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>
              
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-64 h-64 border-2 border-dashed border-light-blue/30 rounded-full flex items-center justify-center"
              >
                <div className="w-48 h-48 border-2 border-dashed border-light-blue/50 rounded-full flex items-center justify-center">
                  <div className="w-32 h-32 bg-light-blue/20 rounded-full flex items-center justify-center">
                    <div className="w-16 h-16 bg-light-blue rounded-full flex items-center justify-center shadow-lg shadow-light-blue/50">
                      <TrendingDown className="text-navy-900" size={32} />
                    </div>
                  </div>
                </div>
              </motion.div>
              
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                <div className="text-xs font-bold uppercase tracking-widest text-light-blue mb-1">Eficiência</div>
                <div className="text-2xl font-bold text-white">+35%</div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
