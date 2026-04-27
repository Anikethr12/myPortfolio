"use client";

import { Send, Github, Linkedin, Twitter, Mail, MessageSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { motion } from "framer-motion";

export const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("access_key", "2ba7fcee-2f52-4f04-85ba-2332cabcd0f2");
    formData.append("message", message);
    formData.append("subject", "New Portfolio Message from " + new Date().toLocaleString());

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        toast({
          title: "Message Sent!",
          description: "Thanks for reaching out. I'll get back to you as soon as possible.",
        });
        setMessage("");
      } else {
        throw new Error("Form submission failed");
      }
    } catch (err) {
      console.error(err);
      toast({
        title: "Submission Failed",
        description: "There was an error sending your message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="organized-section relative w-full mt-24">
      <div className="w-full max-w-4xl px-4 sm:px-6 mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Get In{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Touch
            </span>
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-lg mx-auto">
            Interested in working together or have a question? I'd love to hear
            from you.
          </p>
          <div className="mt-4 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent max-w-md mx-auto" />
        </motion.div>

        {/* Message Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative max-w-2xl mx-auto"
        >
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 p-2 bg-[#111113] border border-white/[0.08] rounded-2xl shadow-2xl focus-within:border-white/20 transition-colors"
          >
            <div className="flex items-start gap-3 flex-1 px-2">
              <MessageSquare
                size={18}
                className="text-zinc-600 mt-3.5 shrink-0"
              />
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                className="flex-1 bg-transparent border-none outline-none resize-none py-3 text-zinc-200 placeholder:text-zinc-600 custom-scrollbar min-h-[50px] max-h-[150px] text-sm"
                rows={1}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
              />
            </div>
            <div className="flex items-center justify-end px-2 pb-2 sm:pb-0">
              <button
                type="submit"
                disabled={!message.trim() || isSubmitting}
                className="p-3 rounded-xl bg-white text-black font-semibold disabled:bg-white/10 disabled:text-zinc-600 transition-all hover:bg-zinc-200 hover:shadow-md"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                ) : (
                  <Send size={18} />
                )}
              </button>
            </div>
          </form>

          {/* Contact Links */}
          <div className="mt-8 flex flex-wrap justify-center gap-6">
            <a
              href="mailto:anirumble6776@gmail.com"
              className="flex items-center gap-2 text-sm text-zinc-500 hover:text-white transition-colors"
            >
              <Mail size={15} /> anirumble6776@gmail.com
            </a>
            <div className="w-px h-4 bg-white/10 hidden sm:block" />
            <div className="flex gap-4 items-center">
              <a
                href="https://github.com/Anikethr12"
                target="_blank"
                rel="noreferrer"
                className="text-zinc-500 hover:text-white transition-colors"
                title="GitHub"
              >
                <Github size={17} />
              </a>
              <a
                href="https://www.linkedin.com/in/aniketbhatti/"
                target="_blank"
                rel="noreferrer"
                className="text-zinc-500 hover:text-white transition-colors"
                title="LinkedIn"
              >
                <Linkedin size={17} />
              </a>
              <a
                href="https://x.com/aniketbhatti"
                target="_blank"
                rel="noreferrer"
                className="text-zinc-500 hover:text-white transition-colors"
                title="Twitter"
              >
                <Twitter size={17} />
              </a>
              <div className="w-px h-4 bg-white/10 mx-1" />
              <a
                href="https://www.intigriti.com/researcher/profile/aniketbhatti"
                target="_blank"
                rel="noreferrer"
                className="text-zinc-500 hover:text-cyan-400 transition-colors font-mono text-[10px] font-bold border border-white/10 px-1.5 py-0.5 rounded hover:border-cyan-400/30"
              >
                INTIGRITI
              </a>
              <a
                href="https://bugcrowd.com/aniketbhatti"
                target="_blank"
                rel="noreferrer"
                className="text-zinc-500 hover:text-blue-400 transition-colors font-mono text-[10px] font-bold border border-white/10 px-1.5 py-0.5 rounded hover:border-blue-400/30"
              >
                BUGCROWD
              </a>
            </div>
          </div>

          <div className="mt-12 text-center">
            <a
              href="#acknowledgments"
              className="inline-flex items-center gap-2 text-xs font-mono text-zinc-500 hover:text-white transition-all group"
            >
              <span className="w-8 h-px bg-white/10 group-hover:w-12 transition-all"></span>
              View Security Acknowledgments
              <span className="w-8 h-px bg-white/10 group-hover:w-12 transition-all"></span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
