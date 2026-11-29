"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Instagram, MessageSquareHeart, PhoneCall, Sparkles, TrendingUp } from "lucide-react";

const capabilities = [
  {
    id: "voice",
    tab: "Voice workflows",
    headline: "Calls shaped by your instructions.",
    description: "Provide the context and guidance for a calling workflow, then review available call information in your workspace.",
    icon: PhoneCall,
    badge: "Voice",
    accent: "from-sky-500 to-blue-600",
    details: ["Add your campaign context", "Choose available voice settings", "Review call information when connected"],
  },
  {
    id: "instagram",
    tab: "Instagram content",
    headline: "Social content guided by your brand.",
    description: "Use your brand context to prepare social content and manage related account workflows.",
    icon: Instagram,
    badge: "Social content",
    accent: "from-pink-500 to-orange-500",
    details: ["Add brand guidance", "Prepare content drafts", "Manage account connection settings"],
  },
  {
    id: "messages",
    tab: "Customer messages",
    headline: "Keep customer conversations organized.",
    description: "Bring messaging workflows together with the account details and guidance you choose to provide.",
    icon: MessageSquareHeart,
    badge: "Conversations",
    accent: "from-violet-500 to-purple-600",
    details: ["Review available conversations", "Keep follow-up context together", "Use your own brand preferences"],
  },
  {
    id: "insights",
    tab: "Workspace insights",
    headline: "See information from your connected accounts.",
    description: "Performance indicators belong to your workspace and should appear only when supported account data is available.",
    icon: TrendingUp,
    badge: "Insights",
    accent: "from-emerald-500 to-teal-600",
    details: ["Connect an account", "Review available activity", "Use your own workspace data"],
  },
];

export function CorePillarsSection() {
  const [activeId, setActiveId] = useState("voice");
  const active = capabilities.find((item) => item.id === activeId) ?? capabilities[0];
  const ActiveIcon = active.icon;

  return (
    <section id="pillars" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">Customer workflows</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-5xl">
            Tools for your customer work, <span className="text-brand-gradient">in one place.</span>
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {capabilities.map(({ id, tab, icon: Icon, badge, accent }) => {
            const isActive = id === activeId;
            return (
              <motion.button
                key={id}
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveId(id)}
                aria-pressed={isActive}
                className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                  isActive
                    ? "border-sky-500 bg-white shadow-md ring-2 ring-sky-500/20 dark:border-sky-400 dark:bg-slate-900"
                    : "border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700"
                }`}
              >
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${accent} text-white shadow-sm`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="mt-3 font-display text-sm font-bold text-slate-950 dark:text-white sm:text-base">{tab}</span>
                <span className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">{badge}</span>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-8 gradient-border-card shadow-xl">
          <div className="gradient-border-inner p-6 sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-6">
                  <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                    <ActiveIcon className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                    <span>{active.badge}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-3xl">{active.headline}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">{active.description}</p>
                </div>

                <div className="lg:col-span-6">
                  <div className="rounded-3xl border border-slate-200 bg-slate-50/90 p-6 dark:border-slate-800 dark:bg-slate-950/80">
                    <div className="flex items-center gap-3">
                      <img src="/mascot-v2.png" alt="Alphado assistant mascot" className="h-12 w-12 object-contain" />
                      <div>
                        <p className="font-display text-base font-extrabold text-slate-950 dark:text-white">{active.tab}</p>
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Capability overview</p>
                      </div>
                    </div>
                    <ul className="mt-6 space-y-2.5">
                      {active.details.map((detail) => (
                        <li key={detail} className="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-sm font-semibold text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-500" aria-hidden="true" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <Sparkles className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
                      <span>Workspace data is shown when available.</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
