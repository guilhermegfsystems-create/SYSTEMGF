import React from 'react';
import { motion } from 'motion/react';
import { 
  Bot, 
  CheckCircle2, 
  Zap, 
  ShieldAlert, 
  DollarSign, 
  Layers, 
  TrendingUp,
  Search,
  Code,
  Settings,
  Activity,
  ArrowRight
} from 'lucide-react';

const Automation = () => {
  const capabilities = [
    'Inserção automática de dados em sistemas',
    'Processamento de planilhas e grandes volumes de informação',
    'Geração automática de relatórios operacionais',
    'Auditoria e validação de dados logísticos',
    'Integração de informações entre diferentes sistemas',
    'Monitoramento e execução de rotinas operacionais'
  ];

  const benefits = [
    {
      title: 'Aumento de Produtividade',
      description: 'Reduza o tempo gasto em tarefas repetitivas e aumente a eficiência da equipe.',
      icon: <TrendingUp className="text-light-blue" size={24} />
    },
    {
      title: 'Redução de Erros Operacionais',
      description: 'Processos automatizados reduzem falhas humanas e aumentam a precisão dos dados.',
      icon: <ShieldAlert className="text-light-blue" size={24} />
    },
    {
      title: 'Redução de Custos',
      description: 'Menos atividades manuais significam menor custo operacional.',
      icon: <DollarSign className="text-light-blue" size={24} />
    },
    {
      title: 'Padronização de Processos',
      description: 'A automação garante que todas as tarefas sejam executadas de forma padronizada.',
      icon: <Layers className="text-light-blue" size={24} />
    },
    {
      title: 'Escalabilidade Operacional',
      description: 'Processos podem ser executados rapidamente mesmo com grandes volumes de dados.',
      icon: <Zap className="text-light-blue" size={24} />
    }
  ];

  const steps = [
    {
      title: 'Análise do Processo',
      description: 'Nossa equipe analisa a rotina operacional e identifica atividades repetitivas que podem ser automatizadas.',
      icon: <Search size={24} />
    },
    {
      title: 'Desenvolvimento da Automação',
      description: 'Criamos um robô personalizado de acordo com as necessidades do processo.',
      icon: <Code size={24} />
    },
    {
      title: 'Implementação',
      description: 'O robô é integrado ao ambiente operacional da empresa.',
      icon: <Settings size={24} />
    },
    {
      title: 'Monitoramento e Suporte',
      description: 'A GFSystems acompanha o funcionamento da automação para garantir máxima eficiência.',
      icon: <Activity size={24} />
    }
  ];

  return (
    <section id="automation" className="py-24 bg-navy-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold tracking-widest text-light-blue uppercase mb-4">
              Automação de Processos
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
              Automação Inteligente para Processos Operacionais
            </h3>
            <div className="space-y-6 text-lg text-white/70 leading-relaxed">
              <p>
                A GFSystems desenvolveu um robô de automação capaz de executar tarefas operacionais repetitivas de forma automática, rápida e segura.
              </p>
              <p>
                Nosso objetivo é eliminar atividades manuais que consomem tempo da operação, permitindo que as equipes se concentrem em tarefas estratégicas e de maior valor para o negócio.
              </p>
              <p>
                Utilizando tecnologia de automação, nossos robôs simulam a interação humana com sistemas, executando rotinas operacionais com precisão e sem interrupções.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 bg-navy-800 p-8 rounded-3xl border border-white/10 shadow-2xl">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-light-blue/20 rounded-xl flex items-center justify-center text-light-blue">
                  <Bot size={28} />
                </div>
                <h4 className="text-xl font-bold text-white">O que Robô pode fazer</h4>
              </div>
              
              <ul className="space-y-4">
                {capabilities.map((item, index) => (
                  <motion.li 
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3 text-white/70"
                  >
                    <CheckCircle2 className="text-light-blue mt-1 flex-shrink-0" size={18} />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-10 p-4 bg-navy-900/50 rounded-xl border border-white/5">
                <p className="text-sm text-white/50 italic">
                  "Nosso robô pode operar 24 horas por dia, 7 dias por semana, garantindo maior eficiência e produtividade para sua operação."
                </p>
              </div>
            </div>
            
            {/* Decorative background elements */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-light-blue/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-light-blue/5 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>

        {/* Benefits Section */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-white mb-4">Benefícios da Automação</h3>
            <div className="w-20 h-1 bg-light-blue mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-navy-800/50 border border-white/5 rounded-2xl hover:border-light-blue/30 transition-all group"
              >
                <div className="mb-6 p-3 bg-navy-900 w-fit rounded-xl group-hover:bg-light-blue/10 transition-colors">
                  {benefit.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{benefit.title}</h4>
                <p className="text-white/60 leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* How it Works Section */}
        <div className="bg-navy-800 rounded-3xl p-8 md:p-16 border border-white/10 relative overflow-hidden">
          <div className="relative z-10">
            <div className="text-center mb-16">
              <h3 className="text-3xl font-bold text-white mb-4">Como Funciona</h3>
              <p className="text-white/50">Processo simplificado para implementação da sua automação</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              {steps.map((step, index) => (
                <div key={index} className="relative">
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-[2px] bg-gradient-to-r from-light-blue/50 to-transparent -ml-6 z-0" />
                  )}
                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-light-blue text-navy-900 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-light-blue/20">
                      {step.icon}
                    </div>
                    <div className="text-light-blue font-bold text-sm mb-2 uppercase tracking-widest">Passo 0{index + 1}</div>
                    <h4 className="text-xl font-bold text-white mb-3">{step.title}</h4>
                    <p className="text-white/60 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <a 
                href="#contact" 
                className="inline-flex items-center gap-2 bg-white text-navy-900 px-8 py-4 rounded-full font-bold hover:bg-light-blue transition-all"
              >
                Solicitar Demonstração <ArrowRight size={20} />
              </a>
            </div>
          </div>

          {/* Background pattern */}
          <div className="absolute top-0 right-0 w-full h-full opacity-[0.03] pointer-events-none">
            <div className="absolute top-0 right-0 w-96 h-96 border-4 border-white rounded-full -mr-48 -mt-48" />
            <div className="absolute bottom-0 left-0 w-64 h-64 border-2 border-white rounded-full -ml-32 -mb-32" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Automation;
