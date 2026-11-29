"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileText, Instagram, MessageSquare, PhoneCall } from "lucide-react";

const capabilities = [
  {
    title: "Voice calling",
    description: "Prepare call workflows and organize follow-up around the needs of your business.",
    icon: PhoneCall,
  },
  {
    title: "Customer conversations",
    description: "Bring customer messages and call notes into a workspace built for follow-through.",
    icon: MessageSquare,
  },
  {
    title: "Social content",
    description: "Create drafts for your social channels and keep your brand guidance close by.",
    icon: Instagram,
  },
  {
    title: "Reviewable records",
    description: "Keep your workspace information organized without inventing activity or performance figures.",
    icon: FileText,
  },
];

export function ResultsAndMetricsSection() {
  return (
    <section id="results" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">One workspace</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-5xl">
            The tools to manage <span className="text-brand-gradient">customer conversations.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Connect your accounts to work with your own information. Performance figures appear only when real data is available.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map(({ title, description, icon: Icon }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.07, duration: 0.45 }}
              className="glass-panel rounded-3xl p-6"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500/12 text-sky-600 dark:bg-sky-400/15 dark:text-sky-400">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-extrabold text-slate-950 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
