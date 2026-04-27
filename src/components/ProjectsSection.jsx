import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "NovaInject",
    description:
      "Automated SQL injection assessment tool for systematic vulnerability discovery and structured evidence collection for security reporting. Designed for high-speed exploitation and deep payload analysis.",
    tags: ["Python", "SQLi", "Exploitation", "Automation"],
    githubUrl: "https://github.com/Anikethr12/novainject",
    featured: true,
    accent: "from-cyan-500 to-blue-500",
  },
  {
    id: 2,
    title: "AeroScan",
    description:
      "Reconnaissance and asset enumeration engine that maps digital attack surfaces across large infrastructures to support investigative security audits and vulnerability research.",
    tags: ["Go", "Recon", "Asset Enumeration", "Cloud"],
    githubUrl: "https://github.com/Anikethr12/aeroscan",
    featured: true,
    accent: "from-blue-500 to-indigo-500",
  },
  {
    id: 3,
    title: "StrikeForce XSS",
    description:
      "Automated XSS discovery framework with payload orchestration and DOM-based detection designed for responsible vulnerability disclosure and large-scale web audits.",
    tags: ["Python", "XSS", "DOM Analysis", "Security"],
    githubUrl: "https://github.com/Anikethr12/strikeforce-xss",
    accent: "from-cyan-400 to-blue-400",
  },
  {
    id: 4,
    title: "Vanguard Assist",
    description:
      "AI-powered security co-pilot for real-time vulnerability analysis, remediation guidance, and automated security reporting to streamline the triage process.",
    tags: ["AI", "Security Co-pilot", "Remediation", "Python"],
    githubUrl: "https://github.com/Anikethr12/vanguardassist",
    accent: "from-blue-600 to-cyan-600",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="organized-section relative w-full mt-24">
      <div className="w-full max-w-4xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Featured{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Projects
            </span>
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-2xl">
            Selected offensive security tools and research projects engineered for precision and scale.
          </p>
          <div className="mt-4 h-px bg-gradient-to-r from-cyan-500/50 via-blue-500/30 to-transparent" />
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`group relative flex flex-col rounded-2xl bg-[#0a0a0c] border border-white/[0.06] hover:border-white/15 transition-all duration-300 h-full overflow-hidden hover:shadow-lg hover:shadow-black/20 ${
                project.featured ? "md:col-span-1" : ""
              }`}
            >
              {/* Accent Strip */}
              <div
                className={`h-1 w-full bg-gradient-to-r ${project.accent} opacity-60 group-hover:opacity-100 transition-opacity`}
              />

              <div className="p-6 flex flex-col flex-1">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    {project.featured && (
                      <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-white/5 border border-white/10 rounded-md text-zinc-400">
                        Featured
                      </span>
                    )}
                  </div>
                  <div className="flex gap-1.5">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 text-zinc-500 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                        title="Source Code"
                      >
                        <Github size={15} />
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 text-zinc-500 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                        title="Live Demo"
                      >
                        <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-zinc-100 mb-2 group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                {/* Footer Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 text-xs font-medium text-zinc-400 bg-white/[0.04] rounded-md border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/Anikethr12"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 text-zinc-300 font-medium hover:bg-white/5 hover:text-white transition-all group"
          >
            <Github size={16} />
            View All on GitHub
            <ArrowUpRight
              size={14}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
