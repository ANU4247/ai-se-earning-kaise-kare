import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { 
  Zap, 
  CheckCircle2, 
  Smartphone, 
  Code2, 
  Wallet, 
  Building2, 
  Clock, 
  GraduationCap,
  ChevronDown,
  ShoppingCart,
  Bolt,
  Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Admin from './components/Admin';

// --- Components ---

const Navbar = ({ config, timeLeft }: { config: any; timeLeft: number }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-background/80 backdrop-blur-xl py-4 shadow-2xl' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center relative">
        <div className="text-xl font-bold font-serif italic tracking-tight text-primary z-10">
          India Ka AI Product Blueprint
        </div>
        
        <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
          <div className="text-red-500 font-mono font-bold text-2xl tracking-widest drop-shadow-[0_0_8px_rgba(239,68,68,0.8)] animate-pulse">
            {formatTime(timeLeft)}
          </div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-red-400/70 font-bold -mt-1">
            Offer Ending Soon
          </div>
        </div>

        <div className="flex items-center gap-6 z-10">
          <a 
            href={config?.hero?.ctaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary-fixed text-on-primary px-6 py-2.5 rounded-full font-bold text-sm hover:scale-105 transition-transform duration-300 shadow-lg shadow-tertiary/10"
          >
            {config?.navbar?.ctaText || 'Join the Blueprint'}
          </a>
        </div>
      </div>
    </header>
  );
};

const Hero = ({ config }: { config: any }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Video/Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background z-10" />
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover opacity-40"
          poster="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=1920"
        >
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="relative z-20 container mx-auto px-6 text-center max-w-5xl">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-primary leading-tight tracking-tight mb-8"
        >
          {config?.hero?.title}
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-secondary text-lg md:text-xl mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          {config?.hero?.subtitle}
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20"
        >
          <a 
            href={config?.hero?.ctaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary-fixed text-on-primary px-10 py-5 rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(134,239,172,0.3)] transition-all duration-500 flex items-center gap-3 group"
          >
            <Zap className="w-5 h-5 fill-current" />
            <span>{config?.hero?.ctaText}</span>
          </a>
          
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <img 
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-background object-cover" 
                  src={`https://i.pravatar.cc/150?u=user${i}`}
                  alt="User"
                  referrerPolicy="no-referrer"
                />
              ))}
              <div className="w-10 h-10 rounded-full bg-surface-high border-2 border-background flex items-center justify-center text-[10px] font-bold">
                1.5K+
              </div>
            </div>
            <span className="text-secondary text-xs font-medium uppercase tracking-widest">Join 1,500+ Students</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/5 pt-12">
          {[
            { label: 'Beginners Paid', value: '1,500+' },
            { label: 'Month 6 Target', value: '₹30,000' },
            { label: 'To First Sale', value: '30 Days' },
            { label: 'Capital Needed', value: '₹0' },
          ].map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center"
            >
              <div className="text-tertiary font-serif text-3xl md:text-4xl">{stat.value}</div>
              <div className="text-[10px] uppercase tracking-widest text-secondary mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductShowcase = ({ config }: { config: any }) => {
  const features = [
    "7 AI Products breakdown", "7-Day build system",
    "Idea validation", "Pricing psychology",
    "Sales machine scripts", "30-Day launch playbook",
    "Scale roadmap", "Bonus promos/tools"
  ];

  return (
    <section className="py-32 bg-surface-low overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative group"
          >
            <div className="absolute -inset-4 bg-tertiary/10 blur-3xl group-hover:bg-tertiary/20 transition-all duration-700" />
            {config?.product?.image && (
              <img 
                src={config.product.image} 
                alt="India Ka AI Product Blueprint Ebook" 
                className="relative rounded-2xl shadow-2xl transition-transform duration-700 group-hover:scale-[1.02] w-full max-w-md mx-auto"
                referrerPolicy="no-referrer"
              />
            )}
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-primary mb-8 leading-tight">
              {config?.product?.title}
            </h2>
            <p className="text-secondary mb-10 text-lg leading-relaxed">
              {config?.product?.description}
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
              {features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 group">
                  <CheckCircle2 className="w-5 h-5 text-tertiary shrink-0 transition-transform group-hover:scale-110" />
                  <span className="text-secondary">{feature}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const AudienceGrid = () => {
  const cards = [
    { icon: Smartphone, title: 'Just Smartphone + Wi-Fi', desc: 'No high-end laptop needed. Build your entire empire from your phone if you have to.' },
    { icon: Code2, title: 'Zero Coding', desc: 'If you can chat on WhatsApp, you can build these AI products. No technical skills required.' },
    { icon: Wallet, title: 'Zero Capital', desc: 'We use free tools and organic growth strategies. No ads or expensive subscriptions.' },
    { icon: Building2, title: 'Tier 2/3 City', desc: "Doesn't matter if you are in Mumbai or Madurai. Opportunity is now equal for everyone." },
    { icon: Clock, title: '1 Hour/Day', desc: 'Designed for busy students and professionals. Build your side hustle in your free time.' },
    { icon: GraduationCap, title: 'Student/Fresher', desc: "Start your career with 'AI Builder' on your resume instead of 'Unemployed'." },
  ];

  return (
    <section className="py-32">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl text-primary mb-4 italic"
          >
            This Is For You If...
          </motion.h2>
          <div className="w-24 h-1 bg-tertiary mx-auto opacity-50" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="liquid-glass p-8 rounded-xl text-center group"
            >
              <div className="mb-6 inline-flex p-4 rounded-full bg-tertiary/5 text-tertiary group-hover:bg-tertiary/10 transition-colors">
                <card.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-primary">{card.title}</h3>
              <p className="text-secondary text-sm leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PainPoints = () => {
  const quotes = [
    "I use ChatGPT daily but have NO idea how to make money from AI.",
    "I want to start a side hustle but don't have capital for inventory or ads.",
    "I see others earning in USD, but I don't know the Indian market hacks.",
    "Tutorials on YouTube are too technical and outdated.",
    "I'm scared AI will take my job and I'm not prepared for it.",
    "I start learning things but never finish or launch anything."
  ];

  return (
    <section className="py-32 bg-surface-high/30">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-1">
            <h2 className="font-serif text-5xl text-primary leading-tight mb-6">
              Sound <br/><span className="italic text-tertiary">Familiar?</span>
            </h2>
            <p className="text-secondary text-lg">Stop being a spectator in the AI revolution. Start being a creator.</p>
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {quotes.map((quote, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-surface-high/50 rounded-lg border-l-4 border-tertiary/30 hover:border-tertiary transition-colors"
              >
                <p className="text-secondary font-medium leading-relaxed italic">"{quote}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Transformation = () => {
  const steps = [
    { num: '01', title: 'Day 7 Live', desc: 'Your first AI automation is live and people are actually clicking your link.' },
    { num: '02', title: '₹8,466 Revenue', desc: 'You wake up to a Stripe notification. Your first automated sale happened while you slept.' },
    { num: '03', title: '₹0 Capital', desc: "Every rupee earned is pure profit because you didn't spend a paisa on inventory." },
    { num: '04', title: '₹30K Target', desc: 'A predictable system that you can scale to full-time income within 6 months.' },
  ];

  return (
    <section className="py-32">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl md:text-5xl text-primary mb-4 italic">Imagine This...</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center group"
            >
              <div className="text-6xl font-serif text-tertiary/10 mb-4 transition-colors group-hover:text-tertiary/20">{step.num}</div>
              <h3 className="text-xl font-bold mb-2 text-primary">{step.title}</h3>
              <p className="text-secondary text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Bonuses = () => {
  const bonusItems = [
    { title: '50 Power Prompts', desc: 'Copy-paste prompts that turn AI into a professional developer and designer.' },
    { title: 'Free Tool Stack', desc: 'Curated list of 12+ free tools to build anything without expensive subscriptions.' },
    { title: 'Pre-Launch Checklist', desc: 'The exact 15-point checklist we use before setting any AI product live.' },
    { title: 'WhatsApp Scripts', desc: 'High-converting chat scripts that close sales without being "salesy".' },
  ];

  return (
    <section className="py-32 bg-tertiary/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl text-primary mb-4">The 'Fast-Track' <span className="italic">Bonuses</span></h2>
            <p className="text-secondary">Valued at ₹1,596 — Free when you join today.</p>
          </div>
          <div className="bg-tertiary text-on-primary px-8 py-4 rounded-xl font-bold text-center shadow-xl shadow-tertiary/10">
            <div className="text-xs uppercase tracking-widest opacity-70 mb-1">Total Savings</div>
            <div className="text-2xl">₹1,596 FREE</div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bonusItems.map((bonus, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="bg-surface-high p-8 rounded-xl border border-white/5 group hover:border-tertiary/30 transition-all"
            >
              <Star className="w-6 h-6 text-tertiary mb-4" />
              <h3 className="font-bold mb-2 text-primary">{bonus.title}</h3>
              <p className="text-secondary text-xs leading-relaxed">{bonus.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    { name: 'Rahul K.', city: 'Jaipur', amount: '₹8,466', time: 'Earned in Week 1', text: "I didn't believe AI could build products until I followed the 7-day system. Launched my content tool and got 4 sales on Day 2!" },
    { name: 'Priya M.', city: 'Bengaluru', amount: '₹12,200', time: 'Earned in 14 Days', text: "The sales machine scripts are gold. I set it up once and now my WhatsApp is constantly buzzing with payment screenshots." },
    { name: 'Arjun S.', city: 'Pune', amount: '₹5,900', time: 'First 48 Hours', text: "Zero coding meant zero coding. I built a logo generator bot without touching a single line of Python. Insane ROI!" },
    { name: 'Neha V.', city: 'Indore', amount: '₹21,000', time: 'Month 1 Outcome', text: "The blueprint gave me the confidence to quit my boring data entry job. I am now a full-time AI product builder." },
  ];

  return (
    <section className="py-32 overflow-hidden">
      <div className="container mx-auto px-6 mb-16 text-center">
        <h2 className="font-serif text-4xl md:text-5xl text-primary italic mb-4">Real Results. Real People.</h2>
      </div>
      
      <div className="flex gap-8 animate-scroll w-max px-6">
        {[...testimonials, ...testimonials].map((t, i) => (
          <div key={i} className="w-80 liquid-glass p-8 rounded-2xl flex-shrink-0">
            <div className="flex items-center gap-4 mb-6">
              <img 
                className="w-12 h-12 rounded-full border border-tertiary/30 object-cover" 
                src={`https://i.pravatar.cc/150?u=${t.name}`} 
                alt={t.name}
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="font-bold text-primary">{t.name}</div>
                <div className="text-[10px] text-tertiary uppercase tracking-widest">{t.city}</div>
              </div>
            </div>
            <div className="text-3xl font-serif text-primary mb-2">{t.amount}</div>
            <div className="text-xs text-secondary italic mb-4">{t.time}</div>
            <p className="text-secondary text-sm leading-relaxed italic">"{t.text}"</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    { q: 'Is coding really not required?', a: '100%. We use "No-Code" AI wrappers and automation platforms. If you can use a mouse and a keyboard, you are over-qualified.' },
    { q: 'I live in a small village, will this work?', a: 'Yes. All you need is a basic internet connection. The digital world doesn\'t care about your pin code.' },
    { q: 'How much time do I need daily?', a: '60 minutes of focused work is enough to launch your first product in 7 days.' },
    { q: 'What if I don\'t have a product idea?', a: 'The blueprint includes 7 ready-to-launch product ideas that are currently high-demand in the Indian market.' },
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-32 bg-surface-low">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="font-serif text-4xl text-center text-primary mb-16 italic">Every Doubt Answered</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-surface-high/50 rounded-xl border border-white/5 overflow-hidden">
              <button 
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full p-6 text-left flex justify-between items-center group"
              >
                <span className="font-bold text-lg text-primary group-hover:text-tertiary transition-colors">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-tertiary transition-transform duration-300 ${openIdx === i ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openIdx === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-secondary text-sm leading-relaxed border-t border-white/5">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FinalCTA = ({ config, timeLeft }: { config: any; timeLeft: number }) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return { mins: mins.toString().padStart(2, '0'), secs: secs.toString().padStart(2, '0') };
  };

  const { mins, secs } = formatTime(timeLeft);

  return (
    <section className="py-40 relative overflow-hidden text-center bg-background">
      <div className="absolute inset-0 bg-tertiary/5 blur-[120px] rounded-full translate-y-1/2" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-5xl md:text-7xl text-primary mb-8 leading-tight"
        >
          Stop Browsing. <br/><span className="italic text-tertiary">Start Building.</span>
        </motion.h2>
        
        <div className="bg-surface-high inline-block px-8 py-4 rounded-full border border-tertiary/20 mb-12">
          <span className="text-tertiary font-bold mr-2">Hurry!</span>
          <span className="text-secondary">Launch Price Ends Soon — Goes Back to ₹999 When Timer Hits Zero</span>
        </div>

        <div className="flex justify-center gap-8 mb-16">
          {[
            { label: 'Hours', val: '00' },
            { label: 'Minutes', val: mins },
            { label: 'Seconds', val: secs },
          ].map((unit, i) => (
            <React.Fragment key={i}>
              <div>
                <div className="text-4xl md:text-6xl font-serif text-primary">{unit.val}</div>
                <div className="text-[10px] uppercase tracking-widest text-secondary mt-2">{unit.label}</div>
              </div>
              {i < 2 && <div className="text-4xl md:text-6xl font-serif text-tertiary/30">:</div>}
            </React.Fragment>
          ))}
        </div>

        <a 
          href={config?.hero?.ctaLink}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-primary-fixed text-on-primary px-12 py-6 rounded-full font-bold text-xl hover:shadow-[0_0_40px_rgba(134,239,172,0.2)] transition-all duration-500 flex items-center gap-3 mx-auto group"
        >
          <Zap className="w-6 h-6 fill-current" />
          <span>{config?.hero?.ctaText}</span>
        </a>
        
        <p className="mt-8 text-secondary text-sm flex items-center justify-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-tertiary" />
          Safe & Secure Payment via Razorpay. Instant Email Delivery.
        </p>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-background w-full py-20 px-6 border-t border-white/5">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="font-serif text-primary text-2xl italic">
          India Ka AI Product Blueprint
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          {['Admin Login', 'Privacy', 'Terms', 'Support'].map((link) => (
            link === 'Admin Login' ? (
              <Link key={link} to="/admin" className="text-xs uppercase tracking-widest text-secondary hover:text-tertiary transition-colors">
                {link}
              </Link>
            ) : (
              <a key={link} href="#" className="text-xs uppercase tracking-widest text-secondary hover:text-tertiary transition-colors">
                {link}
              </a>
            )
          ))}
        </div>
        <div className="text-xs uppercase tracking-widest text-secondary/50 text-center">
          © 2024 India Ka AI Product Blueprint. Editorial Excellence.
        </div>
      </div>
    </footer>
  );
};

const FloatingActions = ({ config }: { config: any }) => {
  return (
    <div className="fixed bottom-8 left-0 right-0 px-8 pointer-events-none z-50 flex justify-end items-end">
      <a 
        href={config?.hero?.ctaLink}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto flex items-center justify-center bg-primary-fixed text-on-primary rounded-full py-4 px-8 shadow-2xl hover:scale-110 transition-transform font-bold gap-2"
      >
        <Bolt className="w-5 h-5 fill-current" />
        {config?.floating?.ctaText || 'BUY NOW'}
      </a>
    </div>
  );
};

const Notification = () => {
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(0);
  const buyers = [
    { name: 'Rahul K.', city: 'Jaipur' },
    { name: 'Priya M.', city: 'Bengaluru' },
    { name: 'Amit S.', city: 'Pune' },
    { name: 'Sneha V.', city: 'Indore' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(true);
      setTimeout(() => setVisible(false), 4000);
      setCurrent((prev) => (prev + 1) % buyers.length);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div 
          initial={{ opacity: 0, x: -20, y: 20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: -20, y: 20 }}
          className="fixed bottom-24 left-8 z-[60] liquid-glass p-4 rounded-xl border border-tertiary/20 max-w-xs"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-tertiary/20 flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-tertiary" />
            </div>
            <div>
              <div className="text-xs font-bold text-primary">{buyers[current].name} from {buyers[current].city}</div>
              <div className="text-[10px] text-secondary">just bought the blueprint!</div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- Main App ---

const LandingPage = () => {
  const [config, setConfig] = useState<any>(null);
  const [timeLeft, setTimeLeft] = useState(14 * 60);

  useEffect(() => {
    fetch('/api/config')
      .then(res => res.json())
      .then(data => setConfig(data));

    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!config) return <div className="min-h-screen flex items-center justify-center text-white">Loading Landing Page...</div>;

  return (
    <div className="min-h-screen">
      <Navbar config={config} timeLeft={timeLeft} />
      <main>
        <Hero config={config} />
        <ProductShowcase config={config} />
        <AudienceGrid />
        <PainPoints />
        <Transformation />
        <Bonuses />
        <Testimonials />
        <FAQ />
        <FinalCTA config={config} timeLeft={timeLeft} />
      </main>
      <Footer />
      <FloatingActions config={config} />
      <Notification />
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}
