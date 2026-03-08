import React from 'react';
import { motion } from 'motion/react';
import { Search, Code2, Cpu, BarChart3 } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: 'Auditoria de Frete',
      description: 'Auditoria detalhada de faturas de frete, identificação de erros de faturamento e recuperação de custos.',
      icon: <Search className="text-light-blue" size={32} />,
      delay: 0.1
    },
    {
      title: 'TMS em Desenvolvimento',
      description: 'Sistemas de Gestão de Transporte personalizados, projetados para otimizar as operações logísticas.',
      icon: <Code2 className="text-light-blue" size={32} />,
      delay: 0.2
    },
    {
      title: 'Automação de Processos',
      description: 'Automação de processos logísticos e operacionais repetitivos através de robôs inteligentes.',
      icon: <Cpu className="text-light-blue" size={32} />,
      delay: 0.3,
      link: '#automation'
    },
    {
      title: 'Inteligência de Dados e Logística',
      description: 'Dashboards avançados, relatórios e análises para tomada de decisão.',
      icon: <BarChart3 className="text-light-blue" size={32} />,
      delay: 0.4
    }
  ];

  return (
    <section id="services" className="py-24 bg-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-widest text-light-blue uppercase mb-4"
          >
            Nossas Soluções
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white"
          >
            Serviços Logísticos Especializados
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const CardContent = (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: service.delay, duration: 0.5 }}
                whileHover={{ y: -10 }}
                className="h-full bg-navy-900 border border-white/5 p-8 rounded-2xl hover:border-light-blue/30 transition-all duration-300 group shadow-xl"
              >
                <div className="w-16 h-16 bg-light-blue/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-light-blue/20 transition-colors">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-4 group-hover:text-light-blue transition-colors">
                  {service.title}
                </h4>
                <p className="text-white/60 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );

            return service.link ? (
              <a key={index} href={service.link}>
                {CardContent}
              </a>
            ) : (
              <div key={index}>
                {CardContent}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
