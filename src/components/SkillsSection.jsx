import { useState, memo } from "react";
import { motion } from "framer-motion";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGithub,
  FaDocker,
  FaSass,
  FaAws,
  FaGoogle,
  FaDatabase,
  FaCode,
  FaTools,
  FaPalette,
  FaShieldAlt,
  FaBug,
  FaTerminal,
  FaNetworkWired,
  FaRobot,
  FaCloud,
  FaSearch
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiMongodb,
  SiPostgresql,
  SiDjango,
  SiFirebase,
  SiCloudinary,
  SiTypescript,
  SiNextdotjs,
  SiGraphql,
  SiExpress,
  SiVuedotjs,
  SiRedux,
  SiPython,
  SiFastapi
} from "react-icons/si";

const skills = [
  // Cybersecurity & Forensics
  { name: "Malware Analysis", category: "forensics", level: 90, color: "from-red-500 to-rose-600" },
  { name: "Digital Forensics", category: "forensics", level: 85, color: "from-red-500 to-rose-600" },
  { name: "Incident Response", category: "forensics", level: 88, color: "from-red-500 to-rose-600" },
  { name: "Vulnerability Assessment", category: "forensics", level: 95, color: "from-red-500 to-rose-600" },
  { name: "Web & API Security", category: "forensics", level: 95, color: "from-red-500 to-rose-600" },
  { name: "IDOR", category: "forensics", level: 95, color: "from-red-500 to-rose-600" },
  { name: "SQL Injection", category: "forensics", level: 92, color: "from-red-500 to-rose-600" },
  { name: "XSS", category: "forensics", level: 92, color: "from-red-500 to-rose-600" },
  { name: "SSRF", category: "forensics", level: 90, color: "from-red-500 to-rose-600" },
  { name: "Authorization Bypass", category: "forensics", level: 95, color: "from-red-500 to-rose-600" },

  // Frameworks & Compliance
  { name: "NIST SP 800-53", category: "compliance", level: 85, color: "from-blue-500 to-indigo-600" },
  { name: "NIST CSF", category: "compliance", level: 88, color: "from-blue-500 to-indigo-600" },
  { name: "FISMA Awareness", category: "compliance", level: 82, color: "from-blue-500 to-indigo-600" },
  { name: "OWASP Top 10", category: "compliance", level: 95, color: "from-blue-500 to-indigo-600" },
  { name: "CVSS Scoring", category: "compliance", level: 90, color: "from-blue-500 to-indigo-600" },

  // Security Tools
  { name: "Burp Suite", category: "tools", level: 98, color: "from-orange-500 to-orange-700" },
  { name: "Wireshark", category: "tools", level: 92, color: "from-blue-400 to-blue-600" },
  { name: "Nmap", category: "tools", level: 95, color: "from-zinc-500 to-zinc-700" },
  { name: "Metasploit", category: "tools", level: 90, color: "from-blue-500 to-blue-700" },
  { name: "Nessus", category: "tools", level: 88, color: "from-blue-500 to-blue-700" },
  { name: "Qualys", category: "tools", level: 85, color: "from-red-500 to-red-700" },
  { name: "OWASP ZAP", category: "tools", level: 90, color: "from-blue-500 to-blue-700" },
  { name: "SQLmap", category: "tools", level: 94, color: "from-purple-500 to-purple-700" },
  { name: "Nuclei", category: "tools", level: 96, color: "from-teal-500 to-teal-700" },
  { name: "Amass", category: "tools", level: 92, color: "from-purple-500 to-purple-700" },
  { name: "GraphQL Voyager", category: "tools", level: 95, color: "from-pink-400 to-pink-600" },

  // Programming & Scripting
  { name: "Python", category: "programming", level: 96, color: "from-yellow-400 to-blue-500" },
  { name: "Bash", category: "programming", level: 94, color: "from-zinc-500 to-zinc-700" },
  { name: "JavaScript", category: "programming", level: 92, color: "from-yellow-400 to-yellow-600" },
  { name: "SQL", category: "programming", level: 90, color: "from-blue-400 to-blue-600" },
  { name: "PowerShell", category: "programming", level: 88, color: "from-blue-500 to-blue-700" },

  // Cloud & Infrastructure
  { name: "AWS", category: "cloud", level: 88, color: "from-orange-400 to-orange-600" },
  { name: "Azure", category: "cloud", level: 85, color: "from-blue-400 to-blue-600" },
  { name: "IAM Security", category: "cloud", level: 92, color: "from-red-400 to-red-600" },
  { name: "Privilege Escalation", category: "cloud", level: 94, color: "from-red-500 to-rose-600" },
  { name: "Asset Enumeration", category: "cloud", level: 96, color: "from-purple-400 to-purple-600" },
];

const iconMap = {
  Python: SiPython,
  JavaScript: FaJs,
  Bash: FaTerminal,
  SQL: FaDatabase,
  "Burp Suite": FaShieldAlt,
  "Wireshark": FaNetworkWired,
  "GraphQL Voyager": SiGraphql,
  "AWS": FaAws,
  "Azure": FaGoogle,
};

const categories = [
  { name: "all", label: "All Skills", icon: FaCode, color: "from-cyan-500 to-blue-500" },
  { name: "forensics", label: "Cybersecurity & Forensics", icon: FaShieldAlt, color: "from-red-500 to-rose-600" },
  { name: "compliance", label: "Frameworks & Compliance", icon: FaShieldAlt, color: "from-blue-500 to-indigo-600" },
  { name: "tools", label: "Security Tools", icon: FaBug, color: "from-cyan-600 to-blue-700" },
  { name: "programming", label: "Programming", icon: FaTerminal, color: "from-blue-600 to-indigo-700" },
  { name: "cloud", label: "Cloud Security", icon: FaCloud, color: "from-cyan-400 to-blue-500" },
];

export const SkillsSection = memo(() => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="organized-section relative mt-24">
      <div className="w-full max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Technical{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Skills
            </span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-2xl">
            A comprehensive overview of my expertise across penetration testing, security tools,
            and cloud security.
          </p>
          <div className="mt-4 h-px bg-gradient-to-r from-cyan-500/50 via-blue-500/30 to-transparent" />
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <button
                key={category.name}
                onClick={() => setActiveCategory(category.name)}
                className={`group relative px-6 py-3 rounded-2xl transition-all duration-300 transform hover:scale-105 border ${
                  activeCategory === category.name
                    ? "bg-gradient-to-r " + category.color + " text-white border-transparent shadow-lg"
                    : "bg-white/[0.02] border-white/10 text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${
                    activeCategory === category.name ? "text-white" : "text-primary"
                  }`} />
                  <span className="font-semibold">{category.label}</span>
                </div>
                
                {activeCategory === category.name && (
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/20 to-transparent opacity-50"></div>
                )}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {filteredSkills.map((skill, index) => {
            const Icon = iconMap[skill.name] || FaShieldAlt;
            return (
              <div
                key={skill.name}
                className="group p-5 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all hover:-translate-y-1 hover:bg-white/[0.04]"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex flex-col items-center gap-3 text-center">
                  <div className={`p-4 rounded-2xl bg-[#09090b] shadow-inner text-white group-hover:scale-110 transition-transform duration-300 relative overflow-hidden flex items-center justify-center`}>
                    <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-20`}></div>
                    <Icon className="w-8 h-8 relative z-10 drop-shadow-md" />
                  </div>
                  <div className="w-full">
                    <h3 className="font-bold text-zinc-200 group-hover:text-white transition-colors duration-300 text-sm">
                      {skill.name}
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Skills Summary */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-8 rounded-2xl bg-[#09090b] border border-white/10 hover:border-white/20 transition-all group">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-blue-500/20">
              <FaShieldAlt className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-zinc-100 mb-3 group-hover:text-cyan-400 transition-colors">Penetration Testing</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Expertise in identifying and exploiting vulnerabilities across web apps, APIs, and business logic.
            </p>
          </div>
          
          <div className="text-center p-8 rounded-2xl bg-[#09090b] border border-white/10 hover:border-white/20 transition-all group">
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-cyan-500/20">
              <FaBug className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-zinc-100 mb-3 group-hover:text-blue-400 transition-colors">Security Tools</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Proficient in using industry-standard tools for automated scanning, manual exploitation, and reconnaissance.
            </p>
          </div>
          
          <div className="text-center p-8 rounded-2xl bg-[#09090b] border border-white/10 hover:border-white/20 transition-all group">
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-cyan-500/20">
              <FaCloud className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-zinc-100 mb-3 group-hover:text-cyan-400 transition-colors">Cloud Security</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Securing cloud infrastructure, detecting misconfigurations, and managing IAM policies effectively.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
});
