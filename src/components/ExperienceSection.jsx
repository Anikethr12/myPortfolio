import { memo } from "react";
import { Briefcase, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const experiences = [
  {
    id: 1,
    title: "Malware Analyst Intern",
    company: "IIITDM Jabalpur",
    location: "Jabalpur, M.P.",
    duration: "Aug 2024 – Dec 2024",
    type: "Internship",
    description:
      "Developed automated malware detection scripts and conducted systematic vulnerability assessments on internal systems.",
    achievements: [
      "Developed automated malware detection scripts, reducing incident response time by 40% and enabling faster threat containment",
      "Conducted systematic vulnerability assessments on internal systems; produced detailed remediation reports with chain-of-custody documentation",
      "Analyzed network traffic using Wireshark and Suricata to detect Advanced Persistent Threats (APTs) and Indicators of Compromise (IOCs)",
      "Triaged security alerts – suspicious logins, privilege escalation, lateral movement – and synthesized threat intelligence into actionable briefings",
    ],
    technologies: ["Python", "Wireshark", "Suricata", "Malware Analysis"],
    accent: "from-cyan-500 to-blue-500",
    dotColor: "bg-cyan-500",
    dotGlow: "shadow-[0_0_10px_rgba(34,211,238,0.5)]",
  },
  {
    id: 2,
    title: "Independent Security Researcher (Bug Bounty)",
    company: "Top 10 Intigriti & Top 100 Bugcrowd",
    location: "Remote",
    duration: "Jan 2022 – Present",
    type: "Security Research",
    description:
      "Specializing in web and API security with a focus on Broken Access Control and GraphQL vulnerabilities.",
    achievements: [
      "Identified and responsibly disclosed 10+ critical/high-severity vulnerabilities (IDOR, Broken Access Control, SQLi, XSS, SSRF) following coordinated disclosure protocols",
      "Specialized in API and GraphQL security assessments, uncovering access control and business logic flaws in SaaS platforms affecting large user bases",
      "Built automated reconnaissance and assessment pipelines to systematically discover and document security gaps across 50+ organizations",
      "Evaluated authentication and authorization mechanisms for privilege escalation risks and multi-tenant data isolation failures",
    ],
    technologies: ["Burp Suite", "GraphQL", "Python", "Automation"],
    accent: "from-blue-500 to-indigo-500",
    dotColor: "bg-blue-500",
    dotGlow: "shadow-[0_0_10px_rgba(59,130,246,0.5)]",
  },
];

export const ExperienceSection = memo(() => {
  return (
    <section id="experience" className="organized-section relative w-full mt-24">
      <div className="w-full max-w-4xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 font-mono tracking-tighter">
            Deployment{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              History
            </span>
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-2xl">
            Professional experience building production-grade systems and
            offensive security research platforms.
          </p>
          <div className="mt-4 h-px bg-gradient-to-r from-cyan-500/50 via-blue-500/30 to-transparent" />
        </motion.div>

        {/* Experience Timeline */}
        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative pl-6 sm:pl-8 before:absolute before:left-[11px] sm:before:left-[15px] before:top-2 before:bottom-[-24px] before:w-px before:bg-white/10 last:before:hidden"
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 sm:left-1 top-2 w-6 h-6 rounded-full bg-[#09090b] border-2 border-white/20 flex items-center justify-center">
                <div
                  className={`w-2 h-2 rounded-full ${exp.dotColor} ${exp.dotGlow}`}
                />
              </div>

              {/* Content Card */}
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/15 hover:bg-white/[0.04] transition-all duration-300">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-zinc-100">
                      {exp.title}
                    </h3>
                    <div
                      className={`text-transparent bg-clip-text bg-gradient-to-r ${exp.accent} font-semibold mt-1`}
                    >
                      {exp.company}
                    </div>
                  </div>
                  <div className="flex flex-col sm:items-end gap-1 text-sm text-zinc-500">
                    <span className="font-medium">{exp.duration}</span>
                    <span>{exp.location}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-zinc-400 text-sm leading-relaxed mb-5">
                  {exp.description}
                </p>

                {/* Achievements */}
                <div className="space-y-2.5 mb-5">
                  {exp.achievements.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-500 shrink-0 mt-1" />
                      <span className="text-zinc-300 text-sm leading-relaxed">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 text-xs font-medium text-zinc-400 bg-white/[0.04] rounded-md border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});