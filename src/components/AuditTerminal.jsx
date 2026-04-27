import React, { useState, useEffect, useRef, memo } from "react";
import { motion } from "framer-motion";
import { Terminal, Shield, Activity, Lock } from "lucide-react";

const LOG_MESSAGES = [
  // ... (keep messages)
  "INITIALIZING SECURITY AUDIT...",
  "SCANNING NETWORK INTERFACES...",
  "DETECTION: ACTIVE PORT SCAN DETECTED FROM 192.168.1.45",
  "NEUTRALIZING THREAT...",
  "BYPASSING FIREWALL... [SUCCESS]",
  "ENCRYPTION: AES-256 CHANNEL ESTABLISHED",
  "0xDEADC0DE - BUFFER OVERFLOW ATTEMPT DETECTED",
  "MITIGATING RCE VULNERABILITY IN CORE KERNEL",
  "SYSTEM STATUS: SECURE",
  "LISTENING ON PORT 4444...",
  "DECODING BASE64 PAYLOAD...",
  "INJECTING PAYLOAD INTO REMOTE PROCESS [PID: 4022]",
  "SHELL ACCESS GRANTED.",
  "CLEANING UP LOGS...",
  "EXITING TERMINAL.",
];

export const AuditTerminal = memo(() => {
  const [logs, setLogs] = useState([]);
  const containerRef = useRef(null);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < LOG_MESSAGES.length) {
        setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${LOG_MESSAGES[index]}`]);
        index++;
      } else {
        index = 0;
        setLogs([]);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <section className="organized-section relative group overflow-hidden mt-12 mb-20">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Shield size={120} className="text-cyan-500" />
      </div>

      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-cyan-500/20 border border-cyan-500/30">
          <Terminal size={20} className="text-cyan-400" />
        </div>
        <h2 className="text-2xl font-mono font-bold text-white tracking-tighter uppercase">
          Live <span className="text-cyan-400">Security Audit</span>
        </h2>
      </div>

      <div className="relative rounded-xl bg-black/60 border border-cyan-500/30 overflow-hidden shadow-2xl">
        <div className="terminal-header">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
          </div>
          <span className="text-[10px] text-zinc-500 font-mono ml-4 uppercase tracking-widest">
            anikethr12@cyber-node: ~
          </span>
        </div>

        <div 
          ref={containerRef}
          className="p-6 h-64 overflow-y-auto font-mono text-xs sm:text-sm custom-scrollbar bg-cyan-950/10"
        >
          {logs.map((log, i) => (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              key={i}
              className="mb-2 flex gap-3"
            >
              <span className="text-cyan-500/50 shrink-0">#</span>
              <span className={log.includes("SUCCESS") || log.includes("SECURE") ? "text-emerald-400" : log.includes("DETECTED") ? "text-rose-400" : "text-zinc-300"}>
                {log}
              </span>
            </motion.div>
          ))}
          <div className="w-2 h-4 bg-cyan-500/50 animate-pulse inline-block" />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-4 opacity-60">
        <div className="flex items-center gap-2 text-[10px] text-zinc-500 font-mono">
          <Activity size={12} className="text-cyan-500" />
          CPU LOAD: 24%
        </div>
        <div className="flex items-center gap-2 text-[10px] text-zinc-500 font-mono">
          <Lock size={12} className="text-emerald-500" />
          ENCRYPTION: AES-256
        </div>
      </div>
    </section>
  );
});
