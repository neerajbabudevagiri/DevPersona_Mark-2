import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import { socials, contactInfo } from '../../data/socials';
import { useTheme } from '../../hooks/useTheme';

export default function Contact() {
  const { isDark } = useTheme();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const getIcon = (iconName: string) => {
    const Icon = (LucideIcons as unknown as Record<string, React.ComponentType<{ size?: number }>>)[iconName];
    return Icon ? <Icon size={18} /> : null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const inputCls = `w-full px-4 py-3 rounded-xl border text-sm transition-colors ${isDark ? 'bg-cosmic-card border-cosmic-border text-text-primary placeholder:text-text-muted focus:border-accent-primary' : 'bg-light-card border-light-border text-light-text placeholder:text-light-text-muted focus:border-accent-primary'}`;

  return (
    <Container id="contact">
      <SectionHeader title="Contact" subtitle="Let's connect — I'm always open to new opportunities and conversations." />
      <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-8">
        {/* Form */}
        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          className={`md:col-span-3 p-8 rounded-2xl border ${isDark ? 'bg-cosmic-card/60 border-cosmic-border' : 'bg-light-card border-light-border shadow-lg'}`}>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <input type="text" placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} required />
              <input type="email" placeholder="Your Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls} required />
            </div>
            <input type="text" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className={inputCls} required />
            <textarea placeholder="Your Message" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${inputCls} resize-none`} required />
            <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-8 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-accent-primary to-accent-nebula w-full justify-center">
              <Send size={16} /> {submitted ? 'Message Sent! ✓' : 'Send Message'}
            </motion.button>
          </form>
        </motion.div>

        {/* Contact Info */}
        <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          className="md:col-span-2 space-y-6">
          <div className={`p-6 rounded-2xl border ${isDark ? 'bg-cosmic-card/60 border-cosmic-border' : 'bg-light-card border-light-border'}`}>
            <h3 className={`text-lg font-semibold mb-5 ${isDark ? 'text-text-primary' : 'text-light-text'}`}>Get in Touch</h3>
            <div className="space-y-4">
              <a href={`mailto:${contactInfo.email}`} className={`flex items-center gap-3 text-sm ${isDark ? 'text-text-secondary hover:text-accent-primary' : 'text-light-text-secondary hover:text-accent-primary'} transition-colors`}>
                <Mail size={18} className="text-accent-primary" />{contactInfo.email}
              </a>
              <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} className={`flex items-center gap-3 text-sm ${isDark ? 'text-text-secondary hover:text-accent-primary' : 'text-light-text-secondary hover:text-accent-primary'} transition-colors`}>
                <Phone size={18} className="text-accent-green" />{contactInfo.phone}
              </a>
              <a href={contactInfo.locationUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm font-medium px-3 py-2 rounded-xl bg-accent-primary/10 text-accent-primary hover:bg-accent-primary/20 transition-colors w-fit">
                <MapPin size={18} />{contactInfo.location}
              </a>
            </div>
          </div>

          <div className={`p-6 rounded-2xl border ${isDark ? 'bg-cosmic-card/60 border-cosmic-border' : 'bg-light-card border-light-border'}`}>
            <h3 className={`text-lg font-semibold mb-5 ${isDark ? 'text-text-primary' : 'text-light-text'}`}>Social Links</h3>
            <div className="grid grid-cols-2 gap-3">
              {socials.map((social) => (
                <motion.a key={social.id} href={social.url} target="_blank" rel="noopener noreferrer" whileHover={{ y: -2 }}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${isDark ? 'bg-cosmic-secondary text-text-secondary hover:text-text-primary hover:bg-cosmic-card-hover' : 'bg-light-secondary text-light-text-secondary hover:text-light-text hover:bg-light-card-hover'}`}>
                  {getIcon(social.icon)}{social.label}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </Container>
  );
}
