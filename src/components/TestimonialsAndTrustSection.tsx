"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Settings, UserRound } from "lucide-react";

const workspacePrinciples = [
  {
    title: "Set your own profile",
    description: "Add your business details and decide what information belongs in your workspace.",
    icon: UserRound,
  },
  {
    title: "Review brand guidance",
    description: "Provide brand context and review it before approving it for use.",
    icon: CheckCircle2,
  },
  {
    title: "Manage your setup",
    description: "Check account connection status and update workspace preferences in settings.",
    icon: Settings,
  },
];

export function TestimonialsAndTrustSection() {
  return (
    <section id="workspace" className="overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">Your workspace</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Built around <span className="text-brand-gradient">your information.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Start with a clean workspace. Add your own profile, brand context, and connected accounts as you set things up.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {workspacePrinciples.map(({ title, description, icon: Icon }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
              className="glass-panel rounded-3xl p-6 text-left"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/12 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-400">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-950 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
