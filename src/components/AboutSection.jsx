import { memo } from "react";
import { Briefcase, Code, GraduationCap, Rocket, Heart, Award, Target } from "lucide-react";
import { motion } from "framer-motion";

export const AboutSection = memo(() => {
  return (
    <section id="about" className="organized-section relative group">
      <div className="w-full max-w-5xl mx-auto relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            About{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Me
            </span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-2xl">
            Cybersecurity researcher and top-ranked bug bounty hunter specializing in web and API security. 
            Recognized by global organizations for high-impact findings and technical depth in vulnerability research.
          </p>
          <div className="mt-4 h-px bg-gradient-to-r from-cyan-500/50 via-blue-500/30 to-transparent" />
        </motion.div>

        {/* Content Cards */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/15 hover:bg-white/[0.04] transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-zinc-100 font-mono">Investigation Log</h3>
              </div>

              <p className="text-zinc-400 leading-relaxed text-[15px] sm:text-base mb-4">
                Currently pursuing a Bachelor of Technology in Electronics and Communication Engineering at{" "}
                <span className="text-blue-400 font-semibold">IIITDM Jabalpur</span> (2022 – 2026).
                My academic foundation is complemented by deep technical expertise in Web & API security,
                specifically in Broken Access Control, IDOR, and GraphQL vulnerabilities.
              </p>

              <p className="text-zinc-400 leading-relaxed text-[15px] sm:text-base">
                I've identified and responsibly disclosed critical vulnerabilities across multiple global SaaS platforms,
                earning recognition on security leaderboards. My approach combines automated reconnaissance with
                deep manual analysis to uncover complex business logic and authorization flaws.
              </p>

              <div className="mt-4 pt-4 border-t border-white/10">
                <h4 className="text-lg font-bold text-zinc-200 mb-2">Certifications</h4>
                <ul className="list-disc list-outside ml-4 space-y-1 text-zinc-400 leading-relaxed text-[15px] sm:text-base">
                  <li>Certified Ethical Hacker (CEH) – EC-Council</li>
                  <li>Certified Cyber Security Technician (CCT) – EC-Council</li>
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/15 hover:bg-white/[0.04] transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/20">
                  <Code className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-zinc-100 font-mono">Arsenal & Tooling</h3>
              </div>

              <p className="text-zinc-400 leading-relaxed text-[15px] sm:text-base">
                Specializing in{" "}
                <span className="text-blue-400 font-semibold">Offensive Security Research</span>,
                I build custom tooling for scalable vulnerability discovery. My arsenal includes{" "}
                <span className="text-blue-400 font-semibold">Burp Suite</span>,{" "}
                <span className="text-blue-400 font-semibold">Python</span>, and{" "}
                <span className="text-blue-400 font-semibold">GraphQL Voyager</span>.
                I focus on automating reconnaissance and exploit development to maintain a high-impact presence in the 
                global bug bounty community.
              </p>
            </motion.div>
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
          >
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("main-scroll-area").scrollTo({
                  top: document.getElementById("contact").offsetTop - 40,
                  behavior: "smooth",
                });
              }}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-white text-black font-semibold hover:bg-zinc-200 transition-all hover:shadow-lg hover:shadow-white/10 group"
            >
              <Heart className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              Let's Connect
            </a>

            <a
              href="/projects/Aniket_Bhatti_Resume.pdf"
              download
              className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full border border-white/15 text-white font-medium hover:bg-white/5 transition-all group"
            >
              <Award className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              Download Resume
            </a>
          </motion.div>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            {
              icon: Code,
              title: "Penetration Testing",
              desc: "Conducting thorough security assessments and identifying critical vulnerabilities to protect enterprise systems.",
              gradient: "from-cyan-500 to-blue-500",
              shadow: "shadow-cyan-500/20",
              hover: "group-hover:text-cyan-400",
            },
            {
              icon: Rocket,
              title: "AI & Innovation",
              desc: "Building intelligent systems and integrating machine learning solutions into real-world applications.",
              gradient: "from-blue-500 to-indigo-500",
              shadow: "shadow-blue-500/20",
              hover: "group-hover:text-blue-400",
            },
            {
              icon: Target,
              title: "Problem Solving",
              desc: "Tackling complex challenges through algorithmic thinking and delivering innovative solutions.",
              gradient: "from-indigo-500 to-violet-600",
              shadow: "shadow-indigo-500/20",
              hover: "group-hover:text-indigo-400",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-[#09090b] border border-white/[0.06] hover:border-white/15 transition-all text-center group"
            >
              <div
                className={`p-3 rounded-2xl bg-gradient-to-r ${item.gradient} text-white ${item.shadow} shadow-lg mx-auto mb-5 w-fit group-hover:scale-110 transition-transform duration-300`}
              >
                <item.icon className="h-6 w-6" />
              </div>
              <h4
                className={`font-bold text-lg text-zinc-100 mb-3 ${item.hover} transition-colors duration-300`}
              >
                {item.title}
              </h4>
              <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: "Top 10", label: "Intigriti Rank", gradient: "from-blue-400 to-cyan-400" },
            { value: "10+", label: "Critical Findings", gradient: "from-purple-400 to-pink-400" },
            { value: "50+", label: "Orgs Audited", gradient: "from-green-400 to-emerald-400" },
            { value: "Top 100", label: "Bugcrowd Rank", gradient: "from-orange-400 to-red-400" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="text-center p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/15 hover:bg-white/[0.04] transition-all"
            >
              <div
                className={`text-3xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-1`}
              >
                {stat.value}
              </div>
              <div className="text-zinc-500 text-xs font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});