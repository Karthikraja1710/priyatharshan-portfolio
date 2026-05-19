import { motion } from 'motion/react';
import { resumeData } from '@/src/data/resumeData';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-display font-bold mb-16 text-center text-primary-foreground">Professional Workshops & Internships</h2>
        
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2 hidden md:block" />

          {resumeData.experience.map((item, idx) => (
            <div key={item.title} className="relative mb-16 md:mb-24 last:mb-0">
               {/* Dot */}
              <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 rounded-full bg-brand-primary -translate-x-1/2 z-10 hidden md:block shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
              
              <div className={`flex flex-col md:flex-row items-center gap-8 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <motion.div 
                  initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="w-full md:w-1/2 p-8 rounded-3xl glass border border-border shadow-sm hover:shadow-xl transition-all"
                >
                  <div className="flex items-center gap-2 text-brand-primary mb-4 text-sm font-bold uppercase tracking-wider">
                     <Briefcase size={16} />
                     {item.organization}
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-2">{item.title}</h3>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
                    <span className="flex items-center gap-1.5"><Calendar size={14} /> {item.period}</span>
                    <span className="flex items-center gap-1.5"><MapPin size={14} /> Remote / Hub</span>
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.highlights.map(h => (
                      <span key={h} className="px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-[10px] font-bold">
                        {h}
                      </span>
                    ))}
                  </div>
                </motion.div>
                <div className="hidden md:block w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
