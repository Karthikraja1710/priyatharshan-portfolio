import { motion } from 'motion/react';
import { resumeData } from '@/src/data/resumeData';
import * as Icons from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

export function Skills() {
  const chartData = [
    { subject: 'Analysis', A: 95, fullMark: 100 },
    { subject: 'ML', A: 85, fullMark: 100 },
    { subject: 'VIS', A: 90, fullMark: 100 },
    { subject: 'Dev', A: 80, fullMark: 100 },
    { subject: 'Stats', A: 92, fullMark: 100 },
    { subject: 'SQL', A: 98, fullMark: 100 },
  ];

  return (
    <section id="skills" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Technical Prowess</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Categorized skills and core competencies built through hands-on projects and continuous academic learning.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            {resumeData.skills.map((skillGroup, idx) => {
              const Icon = (Icons as any)[skillGroup.icon] || Icons.Code;
              return (
                <motion.div
                  key={skillGroup.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-8 rounded-3xl bg-background border border-border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
                >
                  <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary mb-6">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-display font-bold mb-4">{skillGroup.category}</h3>
                  <ul className="space-y-3">
                    {skillGroup.items.map(item => (
                      <li key={item} className="flex items-center gap-3 text-muted-foreground text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-primary shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-5 h-[400px] glass rounded-3xl p-6 hidden lg:block"
          >
            <h4 className="text-lg font-display font-bold mb-4 text-center">Skill Distribution</h4>
            <ResponsiveContainer width="100%" height="90%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                <PolarGrid stroke="currentColor" opacity={0.1} />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'currentColor', fontSize: 12, opacity: 0.6 }} />
                <Radar
                  name="Skills"
                  dataKey="A"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.4}
                />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
        
        <div className="mt-16 flex flex-wrap justify-center gap-6">
           {resumeData.softSkills.map((skill, i) => (
             <span key={skill} className="px-4 py-2 rounded-full border border-border bg-background text-sm font-medium text-muted-foreground shadow-sm">
                {skill}
             </span>
           ))}
        </div>
      </div>
    </section>
  );
}
