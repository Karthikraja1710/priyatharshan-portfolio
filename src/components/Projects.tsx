import { motion } from 'motion/react';
import { resumeData } from '@/src/data/resumeData';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

export function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-display font-bold mb-4">Featured Work</h2>
            <p className="text-muted-foreground">
              A selection of my most significant projects, ranging from AI blood bank systems to machine learning expense predictors.
            </p>
          </div>
          <div className="flex gap-4">
             {['All', 'AI/ML', 'Full Stack', 'Analysis'].map(cat => (
               <button key={cat} className="px-4 py-1.5 rounded-full text-sm font-medium border border-border hover:border-brand-primary hover:text-brand-primary transition-all">
                 {cat}
               </button>
             ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resumeData.projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative h-full flex flex-col rounded-3xl bg-background border border-border overflow-hidden hover:shadow-2xl transition-all"
            >
              <div className="aspect-video relative overflow-hidden bg-secondary">
                 <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20 group-hover:scale-110 transition-transform duration-500" />
                 <div className="absolute top-4 left-4">
                   <span className="px-3 py-1 rounded-full bg-background/80 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider border border-white/20">
                     {project.type}
                   </span>
                 </div>
                 <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-background/40 backdrop-blur-sm">
                   <div className="flex gap-4">
                     <a href={project.github} target="_blank" rel="noreferrer" className="p-3 rounded-full bg-primary text-primary-foreground hover:scale-110 transition-transform">
                       <Github size={20} />
                     </a>
                     <a href={project.link} target="_blank" rel="noreferrer" className="p-3 rounded-full bg-primary text-primary-foreground hover:scale-110 transition-transform">
                       <ExternalLink size={20} />
                     </a>
                   </div>
                 </div>
              </div>

              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-brand-primary transition-colors flex items-center justify-between">
                  {project.title}
                  <ArrowUpRight size={20} className="opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 transition-all" />
                </h3>
                <p className="text-sm font-medium text-brand-secondary mb-4">{project.caption}</p>
                <p className="text-muted-foreground text-sm mb-6 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="mt-auto pt-6 flex flex-wrap gap-2">
                  {project.tech.map(t => (
                    <span key={t} className="px-3 py-1 rounded-full bg-secondary text-[11px] font-medium text-muted-foreground border border-border">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
