import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Terminal, Award, Quote, Maximize2, X } from "lucide-react";
import { useState, memo } from "react";

const compliments = [
  {
    id: 1,
    team: "Security Team [LB]",
    context: "Critical Account Takeover Chain",
    text: "Hey, Aniket The way you chained these three medium-severity issues into a critical account takeover was genuinely creative. This is where most researchers lack behind.",
    screenshot: "/screenshots/compliment-lb.png",
    accent: "text-red-400",
    border: "border-red-500/20",
    bg: "bg-red-500/5",
  },
  {
    id: 2,
    team: "Vulnerability Triage [CM10]",
    context: "Detailed Remediation Strategy",
    text: "Thank you for your report! We were able to confirm and have passed this on to the appropriate team to address this issue and also you not only did you find the vulnerability, but you also suggested a solid remediation path. That kind of extra effort doesn't go unnoticed.",
    screenshot: "/screenshots/compliment-cm10.png",
    accent: "text-cyan-400",
    border: "border-cyan-500/20",
    bg: "bg-cyan-500/5",
  },
  {
    id: 3,
    team: "Security Engineering [Soufyan7]",
    context: "Business Logic Analysis",
    text: "Honestly, the way you documented the soft vs. hard limit behavior shows a level of business logic understanding we rarely see from researchers... your bounty is already queued regardless, we just want to fully understand the blast radius.",
    screenshot: "/screenshots/compliment-soufyan7-1.png",
    accent: "text-emerald-400",
    border: "border-emerald-500/20",
    bg: "bg-emerald-500/5",
  },
  {
    id: 4,
    team: "API Security Lead [Soufyan7]",
    context: "Deep-Dive GraphQL Research",
    text: "We've had three other researchers touch this same GraphQL endpoint and every single one stopped at introspection. You're the only one who kept digging, chained the exposed schema into an actual unauthenticated PII query...",
    screenshot: "/screenshots/compliment-soufyan7-2.png",
    accent: "text-blue-400",
    border: "border-blue-500/20",
    bg: "bg-blue-500/5",
  },
  {
    id: 5,
    team: "Triage Team [Need_mana]",
    context: "Attack Chain Documentation",
    text: "We rarely see researchers take the time to map out the full attack chain like this. Outstanding work on the business logic bypass. We had a look at your report and we have been able to reproduce your PoC.",
    screenshot: "/screenshots/compliment-needmana.png",
    accent: "text-amber-400",
    border: "border-amber-500/20",
    bg: "bg-amber-500/5",
  },
  {
    id: 6,
    team: "Security Engineering",
    context: "Vulnerability Disclosure",
    text: "Feedback regarding recent high-impact vulnerability research and proof-of-concept submission.",
    screenshot: "/screenshots/compliment-6.png",
    accent: "text-purple-400",
    border: "border-purple-500/20",
    bg: "bg-purple-500/5",
  },
  {
    id: 7,
    team: "Vulnerability Triage",
    context: "Security Assessment",
    text: "Review and acknowledgment of the reported security vulnerability and its potential business impact.",
    screenshot: "/screenshots/compliment-7.png",
    accent: "text-rose-400",
    border: "border-rose-500/20",
    bg: "bg-rose-500/5",
  },
  {
    id: 8,
    team: "AppSec Team",
    context: "Technical Review",
    text: "Acknowledgment of the technical depth and clarity of the reported exploit chain.",
    screenshot: "/screenshots/compliment-8.png",
    accent: "text-cyan-400",
    border: "border-cyan-500/20",
    bg: "bg-cyan-500/5",
  },
  {
    id: 9,
    team: "Security Operations",
    context: "Incident Response",
    text: "Feedback on the reported vulnerability affecting critical infrastructure components.",
    screenshot: "/screenshots/compliment-9.png",
    accent: "text-emerald-400",
    border: "border-emerald-500/20",
    bg: "bg-emerald-500/5",
  },
  {
    id: 10,
    team: "Bug Bounty Triage",
    context: "Report Validation",
    text: "Top 10 on Intigriti",
    screenshot: "/screenshots/compliment-10.png",
    accent: "text-blue-400",
    border: "border-blue-500/20",
    bg: "bg-blue-500/5",
  },
  {
    id: 11,
    team: "Security Engineering",
    context: "Remediation Planning",
    text: "Discussion regarding the mitigation strategy for the identified security flaw.",
    screenshot: "/screenshots/compliment-11.png",
    accent: "text-amber-400",
    border: "border-amber-500/20",
    bg: "bg-amber-500/5",
  },
  {
    id: 12,
    team: "Vulnerability Management",
    context: "Impact Analysis",
    text: "Acknowledgment of the severity and potential blast radius of the reported issue.",
    screenshot: "/screenshots/compliment-12.png",
    accent: "text-red-400",
    border: "border-red-500/20",
    bg: "bg-red-500/5",
  },
  {
    id: 13,
    team: "AppSec Lead",
    context: "Code Review",
    text: "Feedback on the underlying code vulnerability that allowed the exploit to occur.",
    screenshot: "/screenshots/compliment-13.png",
    accent: "text-indigo-400",
    border: "border-indigo-500/20",
    bg: "bg-indigo-500/5",
  },
  {
    id: 14,
    team: "Security Team",
    context: "Bounty Awarded",
    text: "Final confirmation and acknowledgment of the successful vulnerability disclosure.",
    screenshot: "/screenshots/compliment-14.png",
    accent: "text-teal-400",
    border: "border-teal-500/20",
    bg: "bg-teal-500/5",
  },
];

export const RecognitionSection = memo(() => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="acknowledgments" className="relative w-full py-12">
      <div className="w-full max-w-4xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
            <span className="text-xs font-mono text-cyan-500/70 tracking-widest uppercase">Verified Recognition</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 font-mono tracking-tighter">
            Security Team{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Acknowledgments
            </span>
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-2xl font-mono">
            Direct feedback and proof of impact from security engineers and triage teams. 
            Click on any report to view the original screenshot.
          </p>
          <div className="mt-4 h-px bg-gradient-to-r from-cyan-500/50 via-blue-500/30 to-transparent" />
        </motion.div>

        {/* Compliments List */}
        <div className="space-y-8">
          {compliments.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`relative p-6 rounded-2xl border ${item.border} ${item.bg} transition-all duration-300 group overflow-hidden`}
            >
              <div className="flex flex-col lg:flex-row gap-8 items-start">
                {/* Left: Text Content */}
                <div className="flex-1 space-y-4">
                  <div className="flex items-start gap-4">
                    <div className={`p-2 rounded-lg bg-zinc-900/50 border ${item.border} ${item.accent}`}>
                      <Quote className="w-5 h-5 opacity-80" />
                    </div>
                    <div>
                      <h3 className={`text-sm font-bold font-mono tracking-tight ${item.accent}`}>
                        {item.team}
                      </h3>
                      <div className="text-[10px] text-zinc-500 font-mono flex items-center gap-1.5 mt-0.5 uppercase tracking-wider">
                        <Terminal className="w-3 h-3" />
                        {item.context}
                      </div>
                    </div>
                  </div>

                  <p className="text-zinc-300 text-sm leading-relaxed font-sans italic">
                    "{item.text}"
                  </p>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-1 h-1 rounded-full ${item.accent.replace('text', 'bg')}`} />
                      <span className="text-[10px] text-zinc-600 font-mono uppercase tracking-widest">Proof Attached</span>
                    </div>
                    <Award className={`w-4 h-4 opacity-20 group-hover:opacity-50 transition-opacity ${item.accent}`} />
                  </div>
                </div>

                {/* Right: Screenshot Preview */}
                <div className="w-full lg:w-72 shrink-0">
                  <div 
                    onClick={() => setSelectedImage(item.screenshot)}
                    className="relative rounded-xl overflow-hidden border border-white/10 cursor-pointer group/img"
                  >
                    <img 
                      src={item.screenshot} 
                      alt="Security Report Screenshot" 
                      loading="lazy"
                      decoding="async"
                      className="w-full h-40 object-cover object-top filter brightness-75 group-hover/img:brightness-100 group-hover/img:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="flex flex-col items-center gap-2">
                        <Maximize2 className="w-6 h-6 text-white" />
                        <span className="text-[10px] text-white font-mono uppercase tracking-tighter">Expand Report</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 sm:p-8"
          >
            <button 
              className="absolute top-8 right-8 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6 text-white" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-5xl w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage} 
                alt="Full Report Proof" 
                className="max-w-full max-h-full object-contain rounded-lg border border-white/10 shadow-2xl shadow-cyan-500/10"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
});
