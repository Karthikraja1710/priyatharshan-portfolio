import { motion } from 'motion/react';
import { resumeData } from '@/src/data/resumeData';
import { GraduationCap, Award, Calendar } from 'lucide-react';

export function Education() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-display font-bold mb-16 text-center">Academic Foundation</h2>
        
        <div className="max-w-4xl mx-auto">
          {resumeData.education.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative p-10 rounded-[2.5rem] glass border border-border overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-12 opacity-[0.03] rotate-12">
                <GraduationCap size={160} />
              </div>
              
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold mb-6">
                  <Calendar size={14} /> {edu.period}
                </div>
                
                <h3 className="text-3xl font-display font-bold mb-3">{edu.degree}</h3>
                <p className="text-xl text-muted-foreground mb-2">{edu.institution}</p>
                <p className="text-sm text-muted-foreground font-medium mb-8">{edu.university}</p>
                
                <div className="flex flex-wrap gap-4">
                  {edu.highlights.map(h => (
                    <div key={h} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary border border-border text-sm">
                      <Award size={16} className="text-brand-secondary" />
                      {h}
                    </div>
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

