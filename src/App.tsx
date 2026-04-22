/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Award, 
  Users, 
  ChevronRight, 
  Phone, 
  User, 
  CheckCircle2, 
  Menu, 
  X,
  ArrowRight
} from 'lucide-react';

// --- Components ---

const Background = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px] animate-pulse" />
    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/20 blur-[120px] animate-pulse delay-700" />
    <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] rounded-full bg-indigo-600/10 blur-[100px]" />
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-4xl">
      <div className="glass rounded-full px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
            <BookOpen size={18} className="text-white" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">EduFuture</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {['Asosiy', 'Kurslar', 'Ustozlar', 'Afzalliklar'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="hover:text-purple-400 transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <button className="bg-white text-slate-900 px-5 py-2 rounded-full text-sm font-semibold hover:bg-purple-100 transition-colors shadow-lg">
            Kirish
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-0 right-0 glass rounded-3xl p-6 md:hidden flex flex-col gap-4 text-center"
          >
            {['Asosiy', 'Kurslar', 'Ustozlar', 'Afzalliklar'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-lg font-medium py-2 hover:text-purple-400"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="bg-gradient-to-r from-purple-500 to-blue-500 py-3 rounded-2xl font-bold">
              Kirish
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ onCtaClick }: { onCtaClick: () => void }) => (
  <section className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm font-medium mb-8"
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
      </span>
      Yangi kurslar ochiq!
    </motion.div>

    <motion.h1 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="font-display text-5xl md:text-7xl font-bold mb-6 leading-tight max-w-4xl"
    >
      Kelajak bilimlarini <br />
      <span className="text-gradient">biz bilan o'rganing!</span>
    </motion.h1>

    <motion.p 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="text-slate-400 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed"
    >
      Eng zamonaviy texnologiyalar, tajribali ustozlar va xalqaro darajadagi 
      metodika asosida o'z kelajagingizni bugundan quring.
    </motion.p>

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="flex flex-col sm:flex-row gap-4"
    >
      <button 
        onClick={onCtaClick}
        className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-purple-500/25 transition-all active:scale-95 flex items-center gap-2"
      >
        Ro'yxatdan o'tish
        <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
      </button>
      <button className="px-8 py-4 glass rounded-2xl font-bold text-lg hover:bg-white/10 transition-colors">
        Kurslarni ko'rish
      </button>
    </motion.div>
  </section>
);

const Features = () => {
  const cards = [
    {
      icon: <BookOpen className="text-purple-400" size={32} />,
      title: "Sifatli ta'lim",
      desc: "Dunyoning eng yaxshi o'quv dasturlari asosida yaratilgan kurslar."
    },
    {
      icon: <Award className="text-blue-400" size={32} />,
      title: "Sertifikat",
      desc: "Kursni tamomlagandan so'ng xalqaro tan olinadigan sertifikatga ega bo'ling."
    },
    {
      icon: <Users className="text-indigo-400" size={32} />,
      title: "Tajribali ustozlar",
      desc: "Sizga o'z sohasining top mutaxassislari bilim beradi."
    }
  ];

  return (
    <section id="afzalliklar" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-display text-4xl font-bold mb-4">Nega aynan biz?</h2>
        <p className="text-slate-400">Bizning asosiy farqlarimiz va imkoniyatlarimiz.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="glass-dark p-8 rounded-3xl group hover:border-purple-500/50 transition-all hover:-translate-y-2"
          >
            <div className="mb-6 p-4 w-fit rounded-2xl bg-white/5 group-hover:bg-purple-500/10 transition-colors">
              {card.icon}
            </div>
            <h3 className="text-2xl font-bold mb-3">{card.title}</h3>
            <p className="text-slate-400 leading-relaxed">{card.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Teachers = () => {
  const teachers = [
    {
      name: "Iroda",
      subject: "English Language (IELTS 8.5)",
      bio: "10 yildan ortiq tajriba, xalqaro darajadagi mutaxassis va juda ko'plab muvaffaqiyatli o'quvchilar ustozi.",
      image: "IT",
      gradient: "from-pink-500 to-rose-500"
    },
    {
      name: "Marhabo",
      subject: "General English & Grammar",
      bio: "Grammatikani oson va qiziqarli usulda o'rgatuvchi mahoratli ustoz. 5 yillik tajribaga ega.",
      image: "MT",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      name: "Muslima",
      subject: "Speaking & Academic writing",
      bio: "Og'zaki nutqni rivojlantirish va akademik yozish bo'yicha kuchli bilimga ega bo'lgan mutaxassis.",
      image: "MT",
      gradient: "from-purple-500 to-indigo-500"
    }
  ];

  return (
    <section id="ustozlar" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-display text-4xl font-bold mb-4">Bizning mahoratli ustozlarimiz</h2>
        <p className="text-slate-400">Sizga o'z sohasining haqiqiy ustalari ta'lim berishadi.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {teachers.map((t, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-[2.5rem] flex flex-col items-center text-center group"
          >
            <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-3xl font-bold mb-6 shadow-xl ring-4 ring-white/5`}>
              {t.image}
            </div>
            <h3 className="text-2xl font-bold mb-1">{t.name}</h3>
            <span className="text-purple-400 font-medium mb-4 text-sm uppercase tracking-wider">{t.subject}</span>
            <p className="text-slate-400 text-sm leading-relaxed">{t.bio}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const RegistrationForm = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');

  const validatePhone = (value: string) => {
    const uzbPhoneRegex = /^\+998\s?\d{2}\s?\d{3}\s?\d{2}\s?\d{2}$/;
    const simpleRegex = /^\+?998\d{9}$/;
    
    // Remove spaces for easier validation if needed, or just check format
    const cleaned = value.replace(/\s/g, '');
    
    if (!value) {
      setPhoneError('Telefon raqami kiritilishi shart');
      return false;
    } else if (!simpleRegex.test(cleaned)) {
      setPhoneError('Xato format! Namuna: +998901234567');
      return false;
    }
    
    setPhoneError('');
    return true;
  };

  const handlePhoneChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPhone(value);
    if (phoneError) validatePhone(value);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (!validatePhone(phone)) return;

    setStatus('loading');
    setTimeout(() => setStatus('success'), 1500);
  };

  return (
    <section id="kurslar" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="glass-dark rounded-[3rem] p-8 md:p-16 relative overflow-hidden grid lg:grid-cols-2 gap-12 items-center">
        {/* Background glow for form section */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-purple-500/5 blur-[100px] -z-10" />

        <div>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            O'z kelajagingizni <br /> 
            <span className="text-purple-400">bugun tanlang</span>
          </h2>
          <p className="text-slate-400 text-lg mb-8 leading-relaxed">
            Formani to'ldiring va bizning mutaxassislarimiz siz bilan 
            bog'lanib, bepul maslahat berishadi.
          </p>

          <div className="space-y-6">
            {[
              "24/7 yordam va qo'llab-quvvatlash",
              "Bepul birinchi dars",
              "Individual yondashuv"
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 className="text-purple-500" size={20} />
                <span className="font-medium text-slate-300">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          {status === 'success' ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass p-12 rounded-3xl text-center flex flex-col items-center justify-center min-h-[400px]"
            >
              <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-6">
                <CheckCircle2 color="#22c55e" size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-2">Muvaffaqiyatli!</h3>
              <p className="text-slate-400">Tez orada siz bilan bog'lanamiz.</p>
              <button 
                onClick={() => {
                  setStatus('idle');
                  setPhone('');
                  setPhoneError('');
                }}
                className="mt-8 text-purple-400 hover:underline font-medium"
              >
                Yana yuborish
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="glass p-8 md:p-10 rounded-3xl flex flex-col gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-400 flex items-center gap-2">
                  <User size={14} /> To'liq ism
                </label>
                <input 
                  required
                  type="text" 
                  placeholder="Ism-sharifingizni kiriting"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all placeholder:text-slate-600"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-400 flex items-center justify-between">
                  <span className="flex items-center gap-2"><Phone size={14} /> Telefon raqami</span>
                  {phoneError && (
                    <motion.span 
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-red-400 text-xs font-normal"
                    >
                      {phoneError}
                    </motion.span>
                  )}
                </label>
                <input 
                  required
                  type="tel" 
                  value={phone}
                  onChange={handlePhoneChange}
                  onBlur={() => validatePhone(phone)}
                  placeholder="+998 90 123 45 67"
                  className={`w-full bg-white/5 border rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 transition-all placeholder:text-slate-600 ${
                    phoneError 
                      ? 'border-red-500/50 focus:ring-red-500/30' 
                      : 'border-white/10 focus:ring-purple-500/50'
                  }`}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-400 flex items-center gap-2">
                  <BookOpen size={14} /> Kursni tanlang
                </label>
                <select 
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all appearance-none cursor-pointer"
                >
                  <option value="" disabled selected className="bg-slate-900">Kursni tanlang</option>
                  <option value="english" className="bg-slate-900">English Language (IELTS/General)</option>
                  <option value="frontend" className="bg-slate-900">Frontend Development</option>
                  <option value="backend" className="bg-slate-900">Backend Development</option>
                  <option value="design" className="bg-slate-900">UX/UI Design</option>
                  <option value="marketing" className="bg-slate-900">Digital Marketing</option>
                </select>
              </div>

              <button 
                disabled={status === 'loading'}
                className="mt-2 w-full bg-white text-slate-900 py-4 rounded-2xl font-bold text-lg hover:bg-purple-100 transition-colors shadow-xl disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {status === 'loading' ? (
                  <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    Yuborish
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12 px-6 border-t border-white/5 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 opacity-60 text-sm">
    <div className="flex items-center gap-2">
      <div className="w-6 h-6 rounded bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
        <BookOpen size={12} className="text-white" />
      </div>
      <span className="font-display font-bold">EduFuture</span>
    </div>
    <div className="flex items-center gap-8">
      <a href="#" className="hover:text-purple-400">Telegram</a>
      <a href="#" className="hover:text-purple-400">Instagram</a>
      <a href="#" className="hover:text-purple-400">Facebook</a>
    </div>
    <p>© 2024 EduFuture. Barcha huquqlar himoyalangan.</p>
  </footer>
)

export default function App() {
  const scrollToForm = () => {
    const el = document.getElementById('kurslar');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen selection:bg-purple-500/30 selection:text-white">
      <Background />
      <Navbar />
      
      <main>
        <Hero onCtaClick={scrollToForm} />
        <Features />
        <Teachers />
        <RegistrationForm />
      </main>

      <Footer />
    </div>
  );
}
