"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView, AnimatePresence, useMotionValueEvent } from "framer-motion";
import {
  Menu, X, Camera, Phone, Mail, MapPin,
  School, Hospital, LayoutDashboard, Calendar,
  ShoppingCart, Globe, Palette, Video, ChevronRight,
  ChevronLeft, MessageSquare, ArrowUp, ExternalLink, User, Star, Sparkles, Code2, Zap
} from "lucide-react";

const smoothScrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    const offset = 100;
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: "smooth" });
  }
};

// --- Navbar ---
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const sections = ["home", "services", "founder", "portfolio", "testimonials", "contact"];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "الرئيسية", href: "home" },
    { name: "خدماتنا", href: "services" },
    { name: "عن المؤسس", href: "founder" },
    { name: "أعمالنا", href: "portfolio" },
    { name: "آراء العملاء", href: "testimonials" },
    { name: "تواصل معنا", href: "contact" },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    smoothScrollTo(href);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
      className={`fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-700 ease-out w-[95%] sm:w-[92%] md:w-[80%] max-w-7xl rounded-[1.5rem] sm:rounded-[2rem] border border-white/40 shadow-2xl
        ${isScrolled ? "py-2.5 sm:py-3 bg-white/95 backdrop-blur-2xl shadow-primary/5 border-primary/5" : "py-4 sm:py-5 bg-white/80 backdrop-blur-xl"}`}
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between">
        <button onClick={() => handleNavClick("home")} className="flex items-center gap-2 group cursor-pointer">
          <img
            src="/portfolio/CODUX%206.png"
            alt="Codux Logo"
            className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl shadow-lg object-contain bg-primary/10 p-1 border border-primary/15 group-hover:scale-110 transition-transform duration-300"
          />
          <span className="text-lg sm:text-xl font-bold text-primary hidden sm:block">codux</span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.href)}
              className={`relative px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 cursor-pointer
                ${activeSection === link.href
                  ? "text-primary bg-primary/8"
                  : "text-foreground/60 hover:text-primary hover:bg-primary/5"
                }`}
            >
              {link.name}
              {activeSection === link.href && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary rounded-full"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
          <a
            href="https://wa.me/+9647765223157"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-white px-5 py-2.5 rounded-full font-medium shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5 ml-2 cursor-pointer text-sm inline-block"
          >
            ابدأ رحلتك
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-primary p-2 rounded-xl hover:bg-primary/5 transition-colors cursor-pointer"
        >
          <AnimatePresence mode="wait">
            {mobileMenuOpen ? (
              <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                <X className="w-6 h-6" />
              </motion.div>
            ) : (
              <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                <Menu className="w-6 h-6" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-[110%] sm:top-[115%] left-2 right-2 bg-white/98 backdrop-blur-2xl border border-primary/8 p-4 sm:p-6 lg:hidden flex flex-col gap-1 shadow-2xl shadow-primary/10 rounded-[1.5rem] sm:rounded-[2rem]"
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => handleNavClick(link.href)}
                className={`text-base sm:text-lg font-semibold px-5 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl transition-all duration-200 text-right cursor-pointer
                  ${activeSection === link.href
                    ? "text-primary bg-primary/8"
                    : "text-foreground/70 hover:text-primary hover:bg-primary/5"
                  }`}
              >
                {link.name}
              </motion.button>
            ))}
            <motion.a
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: navLinks.length * 0.04 }}
              href="https://wa.me/+9647765223157"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white px-6 py-3.5 sm:py-4 rounded-2xl font-bold text-center mt-3 shadow-lg shadow-primary/20 cursor-pointer text-sm sm:text-base block"
            >
              ابدأ رحلتك معنا
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

// --- Hero ---
const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 80]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center pt-24 sm:pt-20 overflow-hidden bg-gradient-to-br from-[#F3F0FF] via-[#F8F9FF] to-[#E8FFF5]">
      {/* Background decorations */}
      <motion.div style={{ opacity, scale }} className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/[0.04] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/[0.08] rounded-full blur-[100px]" />
      </motion.div>
      <div className="absolute top-1/4 -right-20 w-72 sm:w-96 h-72 sm:h-96 bg-primary/[0.06] rounded-full blur-[100px] sm:blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -left-20 w-64 sm:w-96 h-64 sm:h-96 bg-secondary/[0.1] rounded-full blur-[80px] sm:blur-[100px]" />

      {/* Floating decorative elements */}
      <div className="absolute top-1/3 left-[8%] hidden md:block">
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="w-16 h-16 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center backdrop-blur-sm"
        >
          <Code2 className="w-7 h-7 text-primary/30" />
        </motion.div>
      </div>
      <div className="absolute bottom-1/3 right-[8%] hidden md:block">
        <motion.div
          animate={{ y: [0, 12, 0], rotate: [0, -8, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="w-20 h-20 rounded-3xl bg-secondary/10 border border-secondary/20 flex items-center justify-center backdrop-blur-sm"
        >
          <Sparkles className="w-8 h-8 text-secondary/40" />
        </motion.div>
      </div>
      <div className="absolute top-1/2 right-[15%] hidden lg:block">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
          className="w-12 h-12 rounded-xl bg-primary/5 border border-primary/8 flex items-center justify-center backdrop-blur-sm"
        >
          <Zap className="w-5 h-5 text-primary/25" />
        </motion.div>
      </div>

      <motion.div style={{ y, opacity }} className="container mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-primary/[0.08] border border-primary/10 text-primary text-xs sm:text-sm font-bold mb-6 sm:mb-8 backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            أنت في كودكس، حيث نبدع للأفضل
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#1A1A2E] leading-[1.2] mb-6 sm:mb-8"
          >
            كودكس.. حيث تتحول{" "}
            <span className="text-gradient">الأفكار</span>
            <br className="hidden sm:block" /> إلى واقع رقمي مبهر
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="text-base sm:text-lg md:text-xl text-[#4A4A5A] max-w-2xl mx-auto mb-8 sm:mb-12 leading-relaxed font-medium px-4"
          >
            نحن شريكك التقني لتحقيق التحول الرقمي بلمسات فنية ومعايير برمجية عالمية. نبني لك أنظمة تخدم طموحك وتسهل حياة عملائك.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4"
          >
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => smoothScrollTo("contact")}
              className="w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 bg-primary text-white rounded-2xl font-bold text-base sm:text-lg shadow-xl shadow-primary/25 flex items-center justify-center gap-2 group cursor-pointer hover:shadow-primary/35 transition-shadow duration-300"
            >
              ابدأ رحلتك معنا
              <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => smoothScrollTo("portfolio")}
              className="w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 bg-white/70 backdrop-blur-sm border border-primary/10 text-[#1A1A2E] rounded-2xl font-bold text-base sm:text-lg hover:bg-white transition-all duration-300 shadow-md cursor-pointer"
            >
              شاهد أعمالنا
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 rounded-full border-2 border-primary/20 flex items-start justify-center pt-2"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-primary/40" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

// --- Service Card (Timeline - Desktop) ---
const TimelineServiceCard = ({ icon: Icon, title, description, index }: any) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const isRight = index % 2 === 0;

  return (
    <div ref={ref} className="relative grid grid-cols-[1fr_50px_1fr] sm:grid-cols-[1fr_60px_1fr] items-center gap-0 mb-12 sm:mb-16 last:mb-0">
      <div className="flex justify-end">
        {!isRight && (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-sm glass rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-lg border border-white/40 text-right group hover:shadow-xl hover:shadow-primary/8 hover:border-primary/15 transition-all duration-500 cursor-default"
          >
            <div className="flex items-center justify-end gap-3 mb-3 sm:mb-4">
              <h3 className="text-lg sm:text-xl font-bold text-foreground">{title}</h3>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center text-primary bg-primary/5 group-hover:bg-primary group-hover:text-white transition-all duration-500 flex-shrink-0">
                <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
            </div>
            <p className="text-foreground/55 text-sm sm:text-base leading-relaxed">{description}</p>
          </motion.div>
        )}
      </div>

      <div className="flex flex-col items-center relative z-10">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 200 }}
          className="relative"
        >
          <motion.div
            animate={isInView ? { scale: [1, 1.8, 1], opacity: [0.4, 0, 0.4] } : {}}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full bg-primary/20"
          />
          <div className={`relative w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm shadow-lg transition-all duration-700 ${isInView ? "bg-primary text-white shadow-primary/40" : "bg-white/80 text-primary/40 border border-primary/20"}`}>
            {index + 1}
          </div>
        </motion.div>
      </div>

      <div className="flex justify-start">
        {isRight && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-sm glass rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-lg border border-white/40 text-right group hover:shadow-xl hover:shadow-primary/8 hover:border-primary/15 transition-all duration-500 cursor-default"
          >
            <div className="flex items-center justify-end gap-3 mb-3 sm:mb-4">
              <h3 className="text-lg sm:text-xl font-bold text-foreground">{title}</h3>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center text-primary bg-primary/5 group-hover:bg-primary group-hover:text-white transition-all duration-500 flex-shrink-0">
                <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
            </div>
            <p className="text-foreground/55 text-sm sm:text-base leading-relaxed">{description}</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

// --- Services ---
const ServicesSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const services = [
    { icon: School, title: "أنظمة مدارس متكاملة", description: "إدارة الفصول، الطلاب، الحضور والانصراف، والنتائج مع واجهات ذكية لذوي الخبرة والمبتدئين." },
    { icon: Hospital, title: "أنظمة مستشفيات", description: "حلول لإدارة المرضى، الفواتير الطبية، والمخزون الصيدلاني بدقة عالية وأمان فائق." },
    { icon: Calendar, title: "أنظمة حجز مواعيد", description: "جدولة ذكية للمجمعات الطبية، مراكز التجميل، أو أي نشاط يتطلب دقة في الوقت." },
    { icon: LayoutDashboard, title: "أنظمة مجمعات", description: "تحكم كامل في المجمعات التجارية والسكنية مع نظام تتبع مالي وإداري دقيق." },
    { icon: ShoppingCart, title: "متاجر إلكترونية", description: "بناء تجربة تسوق عالمية تدعم الدفع الإلكتروني وتتبع الشحن بتصاميم عصرية." },
    { icon: Globe, title: "مواقع تعريفية", description: "هويتك الرقمية التي تعكس احترافيتك بجودة بناء وسرعة تحميل استثنائية." },
    { icon: Palette, title: "تصميم جرافيك", description: "هوية بصرية كاملة (لوجو، براند بوك، مطبوعات) بلمسات إبداعية لا تُنسى." },
    { icon: Video, title: "خدمات مونتاج", description: "صناعة فيديوهات دعائية واحترافية تخطف الأنظار وتعزز من وصول علامتك التجارية." },
  ];

  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 bg-white/20 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 sm:mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/5 text-primary text-xs sm:text-sm font-bold mb-4">
            خدماتنا
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            خدمات <span className="text-primary">كودكس</span> المتميزة
          </h2>
          <div className="w-20 sm:w-24 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </motion.div>

        {/* Desktop: Timeline layout */}
        <div className="hidden md:block">
          <div ref={containerRef} className="relative max-w-5xl mx-auto">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-primary/10 -translate-x-1/2" />
            <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 overflow-hidden">
              <motion.div
                style={{ height: lineHeight }}
                className="w-full bg-gradient-to-b from-primary via-primary to-secondary shadow-[0_0_12px_rgba(73,44,136,0.3)]"
              />
            </div>
            <div className="relative">
              {services.map((s, i) => (
                <TimelineServiceCard key={i} {...s} index={i} />
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: Stacked list */}
        <div className="md:hidden space-y-3 sm:space-y-4">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="glass rounded-2xl p-4 sm:p-5 border border-white/40 flex items-start gap-3 sm:gap-4 group hover:shadow-lg hover:shadow-primary/5 transition-all duration-400"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/8 flex items-center justify-center text-primary flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="text-right flex-1 min-w-0">
                  <h3 className="font-bold text-foreground text-base sm:text-lg mb-1">{s.title}</h3>
                  <p className="text-foreground/55 text-xs sm:text-sm leading-relaxed">{s.description}</p>
                </div>
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-primary/10 text-primary text-[10px] sm:text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// --- Founder ---
const FounderSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="founder" className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-primary/3 -z-10" />

      <div className="container mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="glass border-white/20 rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-8 md:p-12 lg:p-16 flex flex-col md:flex-row items-center gap-8 sm:gap-12 shadow-2xl relative"
        >
          <div className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 shrink-0">
            <motion.div
              initial={{ rotate: 0 }}
              animate={isInView ? { rotate: 6 } : {}}
              transition={{ duration: 1, delay: 0.3 }}
              className="absolute inset-0 bg-primary/15 rounded-[1.5rem] sm:rounded-[2rem] border-2 border-secondary/20"
            />
            <div className="relative w-full h-full bg-zinc-200 rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden border-4 border-white shadow-xl">
              <img
                src="/portfolio/Gemini_Generated_Image_dbvai3dbvai3dbva.png"
                alt="حسين زيد سالم - المدير التنفيذي"
                className="w-full h-full object-cover object-center transition-transform hover:scale-105 duration-700"
              />
            </div>
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
              className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 glass bg-white/80 p-3 sm:p-4 rounded-2xl sm:rounded-3xl shadow-xl flex flex-col items-center"
            >
              <span className="text-2xl sm:text-3xl font-black text-primary leading-none">8+</span>
              <span className="text-[10px] sm:text-xs font-bold text-foreground/50 mt-1 uppercase tracking-wider">سنوات خبرة</span>
            </motion.div>
          </div>

          <div className="flex-1 text-center md:text-right">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6 justify-center md:justify-end"
            >
              <div className="w-8 sm:w-12 h-1 bg-primary rounded-full" />
              <span className="text-primary font-bold tracking-[0.15em] sm:tracking-[0.2em] uppercase text-xs sm:text-sm">المدير التنفيذي</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground mb-4 sm:mb-6 leading-tight"
            >
              حسين زيد سالم
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-base sm:text-lg md:text-xl text-foreground/60 leading-relaxed mb-6 sm:mb-8 font-medium"
            >
              خبير تقني وخريج علوم حاسوب، يمتلك في حقيبته 8 سنوات من الشغف والابتكار البرمجي. حسين ليس مجرد مبرمج، بل هو مهندس حلول ساهم في بناء قصص نجاح لأكثر من 150+ مشروع وبرنامج ذكي.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 mb-8 sm:mb-10"
            >
              <div className="p-3 sm:p-5 glass-dark rounded-xl sm:rounded-2xl border-white/10">
                <h4 className="text-primary font-bold text-sm sm:text-lg mb-1">مهندس حلول</h4>
                <p className="text-[10px] sm:text-sm text-foreground/50 font-medium">تحويل التحديات لواقع رقمي</p>
              </div>
              <div className="p-3 sm:p-5 glass-dark rounded-xl sm:rounded-2xl border-white/10">
                <h4 className="text-primary font-bold text-sm sm:text-lg mb-1">خريج علوم حاسوب</h4>
                <p className="text-[10px] sm:text-sm text-foreground/50 font-medium">أسس علمية صلبة</p>
              </div>
            </motion.div>

            <motion.blockquote
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="border-r-4 border-secondary pr-5 sm:pr-6 text-lg sm:text-xl md:text-2xl font-bold text-primary/70 py-3 sm:py-4"
            >
              &ldquo;نحن في كودكس نبني المستقبل بعين المبدع وعقل المبرمج&rdquo;
            </motion.blockquote>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// --- Portfolio ---
const PortfolioSection = () => {
  const projects = [
    { title: "نظام كودكس المدرسي", desc: "لوحة تحكم متكاملة لإدارة الفصول، الطلاب، والنتائج مع واجهة سلسة ومريحة.", image: "/portfolio/codex_portfolio_1_1775400488047.png", tag: "نظام إداري" },
    { title: "منصة الشفاء الطبية", desc: "نظام متطور لإدارة حجوزات المرضى والمراكز الطبية بأدق معايير الجودة.", image: "/portfolio/codex_portfolio_2_1775400508461.png", tag: "نظام طبي" },
    { title: "متجر النخبة", desc: "تجربة تسوق إلكترونية حديثة بأداء سريع وتصميم يبرز المنتجات.", image: "/portfolio/07e0c58145808b8087796c5dc7e26cc4.jpg", tag: "متجر إلكتروني" },
    { title: "نظام إدارة المجمعات", desc: "تطبيق متطور يوفر تحكماً استثنائياً في إدارة الممتلكات العقارية.", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1615&auto=format&fit=crop", tag: "تطبيق عقاري" },
  ];

  return (
    <section id="portfolio" className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-white to-primary/5 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between mb-12 sm:mb-16 gap-6 sm:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center md:text-right max-w-xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-primary text-xs sm:text-sm font-bold mb-4">
              معرض الأعمال
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4 leading-tight">
              معرض{" "}
              <span className="text-secondary relative">
                أعمالنا
                <span className="absolute -bottom-1 left-0 right-0 h-1.5 bg-secondary/30 rounded-full" />
              </span>
            </h2>
            <p className="text-base sm:text-lg text-foreground/45 font-medium">شاهد كيف حولنا الرؤى إلى ابتكارات رقمية تلهم العالم.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link href="https://instagram.com" target="_blank" className="flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-white border border-primary/10 text-primary font-bold rounded-full hover:bg-primary/5 hover:border-primary/20 transition-all duration-300 shadow-sm group text-sm">
              <Camera className="w-4 h-4 sm:w-5 sm:h-5 text-secondary" />
              <span>المزيد على Instagram</span>
              <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 opacity-50 group-hover:opacity-100 group-hover:-translate-x-1 transition-all duration-300" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative bg-white rounded-2xl sm:rounded-[24px] overflow-hidden border border-white/50 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_25px_50px_-15px_rgba(73,44,136,0.15)] transition-all duration-500 flex flex-col card-lift"
            >
              <div className="relative h-48 sm:h-52 md:h-60 w-full overflow-hidden bg-slate-50 shrink-0">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center pb-6 gap-3 z-10">
                  <Link href="https://wa.me/xxx" target="_blank" aria-label="تواصل عبر الواتساب" className="w-11 h-11 bg-secondary text-primary rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Phone className="w-5 h-5" />
                  </Link>
                  <Link href="https://instagram.com" target="_blank" aria-label="شاهد على انستغرام" className="w-11 h-11 bg-white/90 text-primary rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Camera className="w-5 h-5" />
                  </Link>
                </div>
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] sm:text-xs font-bold text-primary shadow-sm">
                    {p.tag}
                  </span>
                </div>
              </div>

              <div className="p-4 sm:p-5 md:p-6 relative z-20 bg-white flex-1 flex flex-col">
                <div className="w-8 sm:w-10 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-3 sm:mb-4 opacity-80" />
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-primary mb-1.5 sm:mb-2">{p.title}</h3>
                <p className="text-xs sm:text-sm text-foreground/50 leading-relaxed font-medium flex-1">{p.desc}</p>
                <div className="mt-3 sm:mt-4 flex items-center gap-1.5 text-primary/60 group-hover:text-primary transition-colors duration-300">
                  <span className="text-xs sm:text-sm font-medium">التفاصيل</span>
                  <ChevronLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Testimonials ---
const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const reviews = [
    { name: "أحمد الفالح", company: "مدارس النبراس", text: "تعاملنا مع كودكس لبناء نظام مدرسي متكامل، وكانت النتيجة مبهرة من حيث سهولة الاستخدام والدعم الفني السريع. أنصح بهم بشدة.", rating: 5, avatar: "أ" },
    { name: "سارة المنصور", company: "مجمع الشفاء", text: "احترافية عالية في تنفيذ أنظمة الحجز الطبي، حسين وفريقه يهتمون بأدق التفاصيل البرمجية التي تضمن سير العمل بسلاسة.", rating: 5, avatar: "س" },
    { name: "محمد العتيبي", company: "متجر الفخامة", text: "المتجر الإلكتروني الذي بنته لنا كودكس زاد من مبيعاتنا بشكل ملحوظ بفضل سرعته وتصميمه الجذاب وسهولة التسوق.", rating: 5, avatar: "م" },
  ];

  const next = () => { setDirection(1); setCurrentIndex((prev) => (prev + 1) % reviews.length); };
  const prev = () => { setDirection(-1); setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length); };

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, []);

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 60 : -60, opacity: 0, scale: 0.96 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d: number) => ({ x: d > 0 ? -60 : 60, opacity: 0, scale: 0.96 }),
  };

  return (
    <section id="testimonials" className="py-16 sm:py-20 lg:py-24 bg-[#FAFAFB] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-primary text-xs sm:text-sm font-bold mb-4">
            آراء العملاء
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-3 sm:mb-4">
            آراء <span className="text-secondary">العملاء</span>
          </h2>
          <p className="text-primary/50 text-sm sm:text-lg">نفخر بشركاء النجاح الذين وضعوا ثقتهم بنا</p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative px-4 sm:px-8 md:px-16">
          <div className="relative min-h-[280px] sm:min-h-[300px] flex items-center justify-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="w-full bg-white p-6 sm:p-8 md:p-12 lg:p-14 rounded-2xl sm:rounded-[20px] shadow-[0_15px_50px_-15px_rgba(73,44,136,0.08)] border border-primary/5 text-center relative z-10"
              >
                <div className="absolute top-5 left-5 sm:top-8 sm:left-8 opacity-[0.03] pointer-events-none">
                  <MessageSquare className="w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 text-primary" />
                </div>

                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary/8 flex items-center justify-center text-primary font-bold text-lg sm:text-xl mx-auto mb-4 sm:mb-6">
                  {reviews[currentIndex].avatar}
                </div>

                <div className="flex justify-center gap-1 mb-5 sm:mb-8">
                  {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-secondary fill-secondary" />
                  ))}
                </div>

                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-foreground/80 font-medium mb-8 sm:mb-12 leading-relaxed max-w-3xl mx-auto">
                  &ldquo;{reviews[currentIndex].text}&rdquo;
                </p>

                <div className="flex flex-col items-center justify-center">
                  <div className="w-8 sm:w-12 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-3 sm:mb-5 opacity-80" />
                  <h4 className="text-base sm:text-lg md:text-xl font-bold text-primary mb-0.5 sm:mb-1">{reviews[currentIndex].name}</h4>
                  <p className="text-primary/45 text-xs sm:text-sm font-medium">{reviews[currentIndex].company}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            onClick={prev}
            aria-label="السابق"
            className="absolute -left-1 sm:-left-2 md:left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-white border border-primary/10 flex items-center justify-center text-primary shadow-lg hover:bg-primary hover:text-white hover:scale-110 hover:shadow-primary/20 transition-all duration-300 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
          </button>
          <button
            onClick={next}
            aria-label="التالي"
            className="absolute -right-1 sm:-right-2 md:right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-white border border-primary/10 flex items-center justify-center text-primary shadow-lg hover:bg-primary hover:text-white hover:scale-110 hover:shadow-primary/20 transition-all duration-300 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6 sm:mt-8">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > currentIndex ? 1 : -1); setCurrentIndex(i); }}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  i === currentIndex ? "w-8 h-2.5 bg-primary" : "w-2.5 h-2.5 bg-primary/20 hover:bg-primary/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Contact ---
const ContactSection = () => {
  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-white to-[#F8F9FF] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-72 sm:w-96 h-72 sm:h-96 bg-primary/5 rounded-full blur-[80px] sm:blur-[100px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-secondary/10 rounded-full blur-[80px] sm:blur-[100px] translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="w-full text-right">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/5 text-primary text-xs sm:text-sm font-bold mb-4 sm:mb-6">
              تواصل معنا
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6 sm:mb-8 leading-tight">
              دعنا نتحدث عن <br className="hidden sm:block" />
              <span className="text-foreground relative">
                مشروعك
                <span className="absolute bottom-1.5 sm:bottom-2 left-0 right-0 h-2.5 sm:h-3 bg-secondary/30 -z-10 rounded-full" />
              </span>{" "}
              القادم
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-foreground/45 mb-10 sm:mb-12 leading-relaxed max-w-2xl">
              فريق كودكس جاهز لتحويل طموحاتك لواقع ملموس. لا تتردد في التواصل معنا للحصول على استشارة تقنية مجانية واحترافية.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-3xl">
              <motion.div
                whileHover={{ y: -5, scale: 1.01 }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-5 sm:gap-6 p-5 sm:p-6 bg-white/50 backdrop-blur-sm border border-white/50 rounded-2xl sm:rounded-3xl hover:bg-white hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 group"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-secondary/15 flex items-center justify-center text-primary shadow-sm group-hover:scale-110 group-hover:bg-secondary/25 transition-all duration-500 flex-shrink-0">
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="text-right">
                  <h4 className="font-bold text-primary/80 mb-0.5 text-sm sm:text-base">اتصل بنا</h4>
                  <p className="text-foreground/65 font-medium text-sm sm:text-base" dir="ltr">07765223157</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -5, scale: 1.01 }}
                transition={{ duration: 0.3 }}
                onClick={() => window.open("https://www.instagram.com/c0d.ux?igsh=MWQ1dzBuaG83NnZjNQ==", "_blank")}
                className="flex items-center gap-5 sm:gap-6 p-5 sm:p-6 bg-white/50 backdrop-blur-sm border border-white/50 rounded-2xl sm:rounded-3xl hover:bg-white hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 group cursor-pointer"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-pink-500/15 to-purple-500/15 flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-all duration-500 flex-shrink-0">
                  <Camera className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="text-right">
                  <h4 className="font-bold text-primary/80 mb-0.5 text-sm sm:text-base">تابعنا على انستغرام</h4>
                  <p className="text-foreground/65 font-medium text-sm sm:text-base">@c0d.ux</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// --- Footer ---
const Footer = () => {
  return (
    <footer className="bg-primary py-12 sm:py-16 lg:py-20 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-secondary/10 rounded-full blur-[100px] sm:blur-[120px] -mr-24 sm:-mr-48 -mt-24 sm:-mt-48 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-white/5 rounded-full blur-[80px] sm:blur-[100px] -ml-12 sm:-ml-24 -mb-12 sm:-mb-24" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[2rem] sm:rounded-[3.5rem] p-6 sm:p-8 md:p-12 lg:p-16 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.4)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 mb-12 sm:mb-16 lg:mb-20 text-right">
            <div className="space-y-5 sm:space-y-6">
              <Link href="/" className="flex items-center justify-end gap-3 group">
                <img
                  src="/portfolio/CODUX%206.png"
                  alt="Codux Logo"
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl object-contain bg-white/10 p-2 border border-white/20 group-hover:scale-110 transition-transform duration-300"
                />
                <span className="text-xl sm:text-2xl font-bold tracking-tight">كودكس</span>
              </Link>
              <p className="text-white/45 text-sm sm:text-base leading-relaxed font-medium">
                نحن في كودكس نبني المستقبل بعين المبدع وعقل المبرمج. حلول تقنية تليق بطموحاتكم وتدفع بأعمالكم نحو الريادة.
              </p>
              <div className="flex justify-end gap-3 sm:gap-4">
                {[Camera, MessageSquare, Phone].map((Icon, i) => (
                  <Link key={i} href="#" className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-secondary hover:text-primary transition-all duration-300 shadow-lg hover:-translate-y-1">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-lg sm:text-xl font-bold mb-6 sm:mb-8 text-secondary">روابط سريعة</h4>
              <ul className="space-y-3 sm:space-y-4 text-white/45 text-sm sm:text-base font-medium">
                <li><button onClick={() => smoothScrollTo("home")} className="hover:text-white transition-colors duration-300 cursor-pointer">الرئيسية</button></li>
                <li><button onClick={() => smoothScrollTo("services")} className="hover:text-white transition-colors duration-300 cursor-pointer">خدماتنا</button></li>
                <li><button onClick={() => smoothScrollTo("portfolio")} className="hover:text-white transition-colors duration-300 cursor-pointer">أعمالنا</button></li>
                <li><button onClick={() => smoothScrollTo("contact")} className="hover:text-white transition-colors duration-300 cursor-pointer">تواصل معنا</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg sm:text-xl font-bold mb-6 sm:mb-8 text-secondary">الخدمات</h4>
              <ul className="space-y-3 sm:space-y-4 text-white/45 text-sm sm:text-base font-medium">
                <li><span className="hover:text-white transition-colors duration-300">أنظمة إدارية</span></li>
                <li><span className="hover:text-white transition-colors duration-300">تطبيقات ويب</span></li>
                <li><span className="hover:text-secondary transition-colors duration-300">هوية بصرية</span></li>
                <li><span className="hover:text-secondary transition-colors duration-300">مونتاج احترافي</span></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg sm:text-xl font-bold mb-6 sm:mb-8 text-secondary">تواصل مباشرة</h4>
              <Link href="https://wa.me/xxx" target="_blank" className="bg-secondary text-primary px-5 sm:px-6 py-4 sm:py-5 rounded-xl sm:rounded-[1.5rem] font-bold flex items-center justify-center gap-3 shadow-[0_15px_30px_-10px_rgba(115,248,203,0.3)] hover:shadow-secondary/20 hover:-translate-y-1 transition-all duration-300 text-sm sm:text-base">
                <MessageSquare className="w-5 h-5" />
                <span>عبر WhatsApp</span>
              </Link>
              <div className="mt-6 sm:mt-8 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/5 text-center">
                <p className="text-[10px] sm:text-xs text-white/40 mb-1">ساعات العمل</p>
                <p className="text-xs sm:text-sm font-bold">الأحد - الخميس (9ص - 5م)</p>
              </div>
            </div>
          </div>

          <div className="pt-8 sm:pt-10 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 text-white/30 text-xs sm:text-sm font-medium text-center sm:text-right">
            <p className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
              تأسست كودكس منذ عام 2024 (سنتين من الإبداع)
            </p>
            <p>© جميع الحقوق محفوظة لمنصة كودكس البرمجية 2026</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Scroll To Top ---
const ScrollToTop = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const handle = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 sm:bottom-10 sm:right-10 z-50 w-11 h-11 sm:w-14 sm:h-14 bg-secondary text-primary rounded-full shadow-2xl shadow-secondary/30 flex items-center justify-center hover:-translate-y-1 hover:shadow-secondary/40 transition-all duration-300 cursor-pointer"
          aria-label="العودة للأعلى"
        >
          <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

// --- Main Page ---
export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <Hero />
      <ServicesSection />
      <FounderSection />
      <PortfolioSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
      <ScrollToTop />
    </main>
  );
}
