import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Github, Linkedin, Send, MessageSquare } from 'lucide-react';
import { resumeData } from '@/src/data/resumeData';

export function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-display font-bold mb-6 tracking-tighter">
              Let's craft the 
              <span className="block text-brand-primary">Next Data Story.</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
              I'm always open to discussing data analysis projects, AI research opportunities, or internship roles. Let's build something insightful together.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center text-muted-foreground group-hover:bg-brand-primary group-hover:text-white transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider mb-1">Email Me</div>
                  <a href={`mailto:${resumeData.email}`} className="text-xl font-display font-bold hover:text-brand-primary transition-colors">
                    {resumeData.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center text-muted-foreground group-hover:bg-brand-primary group-hover:text-white transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider mb-1">Call Me</div>
                  <a href={`tel:${resumeData.phone}`} className="text-xl font-display font-bold hover:text-brand-primary transition-colors">
                    {resumeData.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center text-muted-foreground group-hover:bg-brand-primary group-hover:text-white transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider mb-1">Location</div>
                  <div className="text-xl font-display font-bold">
                    {resumeData.location}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 flex gap-4">
              <a href={resumeData.links.github} target="_blank" rel="noreferrer" className="p-4 rounded-full border border-border hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all shadow-sm">
                <Github size={20} />
              </a>
              <a href={resumeData.links.linkedin} target="_blank" rel="noreferrer" className="p-4 rounded-full border border-border hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all shadow-sm">
                <Linkedin size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-10 rounded-[2.5rem] bg-secondary/50 border border-border relative"
          >
            <div className="absolute top-4 right-10 flex gap-2">
               <div className="w-3 h-3 rounded-full bg-red-500/20" />
               <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
               <div className="w-3 h-3 rounded-full bg-green-500/20" />
            </div>
            
            <form className="space-y-6 pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium px-1">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full px-6 py-4 rounded-2xl bg-background border border-border focus:ring-2 focus:ring-brand-primary outline-none transition-all placeholder:text-muted-foreground/50" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium px-1">Email Address</label>
                  <input type="email" placeholder="john@example.com" className="w-full px-6 py-4 rounded-2xl bg-background border border-border focus:ring-2 focus:ring-brand-primary outline-none transition-all placeholder:text-muted-foreground/50" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium px-1">Subject</label>
                <input type="text" placeholder="Project Inquiry" className="w-full px-6 py-4 rounded-2xl bg-background border border-border focus:ring-2 focus:ring-brand-primary outline-none transition-all placeholder:text-muted-foreground/50" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium px-1">Message</label>
                <textarea rows={5} placeholder="Tell me about your project..." className="w-full px-6 py-4 rounded-2xl bg-background border border-border focus:ring-2 focus:ring-brand-primary outline-none transition-all placeholder:text-muted-foreground/50 resize-none" />
              </div>
              <button disabled className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-brand-primary transition-all shadow-lg active:scale-[0.98]">
                Send Message <Send size={18} />
              </button>
              <p className="text-[10px] text-center text-muted-foreground uppercase tracking-widest pt-2">
                Form is in placeholder mode • contact via email directly
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
