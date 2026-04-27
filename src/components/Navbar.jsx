import { cn } from "@/lib/utils";
import { Menu, X, Home, User, Sparkles, Briefcase, FolderKanban, Mail, Award, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "Home", href: "#hero", icon: Home },
  { name: "About", href: "#about", icon: User },
  { name: "Skills", href: "#skills", icon: Sparkles },
  { name: "Experience", href: "#experience", icon: Briefcase },
  { name: "Recognition", href: "#acknowledgments", icon: Award },
  { name: "Projects", href: "#projects", icon: FolderKanban },
  { name: "Contact", href: "#contact", icon: Mail },
];

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollArea = document.getElementById("main-scroll-area");
      if (scrollArea) {
        setScrolled(scrollArea.scrollTop > 50);
      }
    };

    const scrollArea = document.getElementById("main-scroll-area");
    if (scrollArea) {
      scrollArea.addEventListener("scroll", handleScroll);
    }

    const observerOptions = {
      root: scrollArea,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0,
    };

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    navItems.forEach((item) => {
      const id = item.href.substring(1);
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      observer.disconnect();
      if (scrollArea) scrollArea.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const id = href.substring(1);
    const element = document.getElementById(id);
    const mainScrollArea = document.getElementById("main-scroll-area");
    if (element && mainScrollArea) {
      mainScrollArea.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
      setActiveSection(id);
    }
    setIsMenuOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 py-4 md:px-8",
        scrolled ? "md:py-3" : "md:py-6"
      )}
    >
      <nav
        className={cn(
          "max-w-6xl mx-auto flex items-center justify-between px-6 py-3 rounded-2xl border transition-all duration-300",
          scrolled 
            ? "bg-[#09090b] border-cyan-500/30 shadow-2xl shadow-cyan-500/10" 
            : "bg-[#09090b]/90 border-white/10"
        )}
      >
        {/* Logo / Name */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg overflow-hidden border border-cyan-500/30">
            <img src="/projects/profile.jpeg?v=2" alt="AB" className="w-full h-full object-cover" />
          </div>
          <span className="text-sm font-bold tracking-tighter text-white font-mono hidden sm:block">
            ANIKET <span className="text-cyan-400">BHATTI</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-mono transition-all relative group",
                  isActive ? "text-cyan-400" : "text-zinc-400 hover:text-white"
                )}
              >
                {item.name}
                {isActive && (
                  <motion.div
                    layoutId="active-nav"
                    className="absolute inset-0 bg-cyan-500/10 border border-cyan-500/20 rounded-xl -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Socials / Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-3">
            <a href="https://github.com/Anikethr12" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-cyan-400 transition-colors">
              <FaGithub size={18} />
            </a>
            <a href="https://www.linkedin.com/in/aniketbhatti/" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-cyan-400 transition-colors">
              <FaLinkedin size={18} />
            </a>
            <div className="w-px h-4 bg-white/10 mx-1" />
            <a 
              href="/projects/Aniket_Bhatti_Resume.pdf" 
              download 
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[10px] font-bold uppercase tracking-wider hover:bg-cyan-500/20 transition-all"
            >
              <Download size={14} />
              CV
            </a>
          </div>
          
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-4 right-4 bg-[#09090b] border border-white/10 rounded-2xl p-4 md:hidden shadow-2xl"
          >
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 text-sm text-zinc-300 hover:bg-white/10 hover:text-white transition-all font-mono"
                >
                  <item.icon size={16} className="text-cyan-500" />
                  {item.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
