"use client";

import React from "react";
import { motion } from "framer-motion";
import { CalendarCheck, FileText, Instagram, PhoneCall } from "lucide-react";

const workflows = [
  {
    title: "Voice campaigns",
    description: "Prepare outbound calling workflows using your campaign goals and brand guidance.",
    icon: PhoneCall,
    color: "from-sky-500 to-blue-600",
  },
  {
    title: "Instagram conversations",
    description: "Keep customer messages and follow-up work organized in one workspace.",
    icon: Instagram,
    color: "from-pink-500 to-rose-500",
  },
  {
    title: "Content planning",
    description: "Create and review social content before adding it to your publishing workflow.",
    icon: CalendarCheck,
    color: "from-violet-500 to-purple-600",
  },
  {
    title: "Conversation summaries",
    description: "Keep call and message notes clear so follow-up work is easier to manage.",
    icon: FileText,
    color: "from-emerald-500 to-teal-600",
  },
];

export function ProactiveSection() {
  return (
    <section className="border-y border-slate-200/80 bg-slate-50/80 py-20 dark:border-slate-800/80 dark:bg-slate-950/60 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">Connected workflows</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-5xl">
            Customer work, <span className="text-brand-gradient">in one place.</span>
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
            Organize calling, conversations, content, and follow-up around your business.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {workflows.map(({ title, description, icon: Icon, color }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.06, duration: 0.4 }}
              className="rounded-[26px] border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${color} text-white`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-lg font-extrabold text-slate-950 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
