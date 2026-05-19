import { motion } from 'motion/react';
import { ArrowRight, Download, Github, Linkedin, FileText, Database, Code, Cpu, Mail } from 'lucide-react';
import { resumeData } from '@/src/data/resumeData';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-brand-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-secondary/20 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-semibold mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
            </span>
            AVAILABLE FOR OPPORTUNITIES
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">{resumeData.name.split(' ')[0]}</span>
            <br />
            <span className="text-4xl md:text-6xl text-muted-foreground">{resumeData.role}</span>
          </h1>

          <p className="text-lg text-muted-foreground max-w-xl mb-8 leading-relaxed">
            Transforming raw data into meaningful stories. Specialist in SQL, Python, and AI-driven analytics. Currently pursuing my B.E. in Artificial Intelligence & Data Science.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold flex items-center gap-2 shadow-lg hover:shadow-brand-primary/20 transition-all"
            >
              View My Work <ArrowRight size={18} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#"
              className="px-8 py-4 bg-secondary text-secondary-foreground rounded-full font-semibold flex items-center gap-2 border border-border hover:bg-muted transition-all"
            >
              Download CV <Download size={18} />
            </motion.a>
          </div>

          <div className="flex gap-6">
            <a href={resumeData.links.github} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              <Github size={24} />
            </a>
            <a href={resumeData.links.linkedin} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              <Linkedin size={24} />
            </a>
            <a href={`mailto:${resumeData.email}`} className="text-muted-foreground hover:text-foreground transition-colors">
              <Mail size={24} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 w-full aspect-square rounded-3xl overflow-hidden glass p-8 flex items-center justify-center">
            <div className="grid grid-cols-2 gap-6 w-full">
               {[
                 { icon: <Database className="text-blue-500" />, label: "SQL/Python", value: "95%" },
                 { icon: <Code className="text-purple-500" />, label: "Development", value: "88%" },
                 { icon: <Cpu className="text-emerald-500" />, label: "AI/ML", value: "80%" },
                 { icon: <FileText className="text-orange-500" />, label: "Statistics", value: "90%" }
               ].map((stat, i) => (
                 <motion.div
                   key={stat.label}
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.5 + i * 0.1 }}
                   className="p-6 rounded-2xl bg-background/50 border border-white/10 flex flex-col items-center gap-3"
                 >
                   {stat.icon}
                   <span className="text-sm font-medium text-muted-foreground">{stat.label}</span>
                   <span className="text-2xl font-display font-bold">{stat.value}</span>
                 </motion.div>
               ))}
            </div>
          </div>
          
          {/* Decorative Rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-dashed border-muted-foreground/20 rounded-full animate-[spin_30s_linear_infinite]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-dashed border-muted-foreground/10 rounded-full animate-[spin_60s_linear_infinite_reverse]" />
        </motion.div>
      </div>
    </section>
  );
}
