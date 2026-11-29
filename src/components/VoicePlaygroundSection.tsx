"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cake, Instagram, Megaphone, PhoneCall, Radio } from "lucide-react";

interface VoicePlaygroundSectionProps {
  onOpenDemo: () => void;
}

const useCases = [
  {
    id: "birthday",
    title: "Personalized greetings",
    icon: Cake,
    badge: "Customer moments",
    accent: "from-pink-500 to-rose-500",
    summary: "Plan warm birthday and milestone calls using the context and tone you provide.",
  },
  {
    id: "campaign",
    title: "Campaign calling",
    icon: Megaphone,
    badge: "Voice outreach",
    accent: "from-sky-500 to-blue-600",
    summary: "Organize voice outreach for product updates, events, or customer follow-up.",
  },
  {
    id: "updates",
    title: "Brand updates",
    icon: Radio,
    badge: "Your brand voice",
    accent: "from-amber-500 to-orange-500",
    summary: "Share concise updates and offers in a conversational style guided by your brand.",
  },
  {
    id: "social",
    title: "Social follow-up",
    icon: Instagram,
    badge: "Customer conversations",
    accent: "from-violet-500 to-purple-600",
    summary: "Plan follow-up for people who contact your business through social channels.",
  },
];

export function VoicePlaygroundSection({
  onOpenDemo,
}: VoicePlaygroundSectionProps) {
  return (
    <section
      id="voice-demo"
      className="relative border-y border-slate-200/80 bg-slate-50/80 py-20 dark:border-slate-800/80 dark:bg-slate-950/60 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-3.5 py-1 text-xs font-bold text-sky-700 dark:border-sky-500/30 dark:bg-slate-900 dark:text-sky-300">
            <PhoneCall className="h-3.5 w-3.5" />
            <span>AI Voice Assistant</span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-5xl">
            Customer calls, <span className="text-brand-gradient">guided by your business.</span>
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-300 sm:text-lg">
            Shape call workflows with your own goals and brand context. Workspace activity appears only when real account data is available.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {useCases.map(({ id, title, icon: Icon, badge, accent, summary }, index) => (
            <motion.article
              key={id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.07, duration: 0.45 }}
              className="flex flex-col justify-between rounded-[26px] border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} text-white shadow-sm`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{badge}</span>
                </div>
                <h3 className="mt-5 font-display text-lg font-extrabold text-slate-950 dark:text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{summary}</p>
              </div>
              <button
                type="button"
                onClick={onOpenDemo}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 cursor-pointer"
              >
                <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Get started</span>
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
