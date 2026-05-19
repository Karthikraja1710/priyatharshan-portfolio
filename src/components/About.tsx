import { motion } from 'motion/react';
import { resumeData } from '@/src/data/resumeData';
import { Award, BookOpen, Clock, Users } from 'lucide-react';

export function About() {
  const stats = [
    { label: 'Academic Year', value: '3rd Year', icon: <BookOpen className="text-blue-500" /> },
    { label: 'Projects Completed', value: '15+', icon: <Award className="text-purple-500" /> },
    { label: 'Soft Skills', value: '5 Key', icon: <Users className="text-emerald-500" /> },
    { label: 'Learning Mindset', value: 'Data-Driven', icon: <Clock className="text-orange-500" /> },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-display font-bold mb-8">
              Mining Insights from 
              <span className="block text-brand-primary">The Digital Noise</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              {resumeData.summary}
            </p>
            <p className="text-muted-foreground mb-10 leading-relaxed">
              My journey as a student in Artificial Intelligence and Data Science has been driven by a fascination with how data can predict behavior, optimize systems, and solve complex human problems. I don't just see numbers; I see patterns, stories, and opportunities.
            </p>

            <div className="grid grid-cols-2 gap-6">
               {stats.map((stat, i) => (
                 <motion.div
                   key={stat.label}
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: i * 0.1 }}
                   className="p-6 rounded-2xl bg-secondary/50 border border-border"
                 >
                   <div className="mb-4">{stat.icon}</div>
                   <div className="text-2xl font-bold font-display">{stat.value}</div>
                   <div className="text-sm text-muted-foreground">{stat.label}</div>
                 </motion.div>
               ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="h-64 rounded-2xl bg-brand-primary/10 p-1">
                <div className="w-full h-full rounded-xl bg-gradient-to-br from-brand-primary to-blue-600 flex items-center justify-center p-6 text-white text-center">
                  <span className="font-display font-bold text-xl uppercase tracking-widest">Innovation</span>
                </div>
              </div>
              <div className="h-48 rounded-2xl bg-secondary flex items-center justify-center p-6 border border-border">
                <span className="text-3xl font-display font-bold text-muted-foreground/30">ML</span>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="h-48 rounded-2xl bg-secondary flex items-center justify-center p-6 border border-border">
                <span className="text-3xl font-display font-bold text-muted-foreground/30">SQL</span>
              </div>
              <div className="h-64 rounded-2xl bg-brand-secondary/10 p-1">
                <div className="w-full h-full rounded-xl bg-gradient-to-br from-brand-secondary to-purple-600 flex items-center justify-center p-6 text-white text-center">
                   <span className="font-display font-bold text-xl uppercase tracking-widest">Data Science</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
