"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, FileText, Instagram, PhoneCall, Sparkles } from "lucide-react";

interface HeroBannerProps {
  onOpenDemo: () => void;
}

const featureItems = [
  "Voice workflows",
  "Call notes",
  "Instagram conversations",
  "Content planning",
  "Brand context",
];

export function HeroBanner({ onOpenDemo }: HeroBannerProps) {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[460px] w-[860px] -translate-x-1/2 rounded-full bg-gradient-to-r from-sky-400/20 via-indigo-400/15 to-pink-400/20 blur-3xl dark:from-sky-500/15 dark:via-violet-500/15 dark:to-pink-500/15"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-center lg:col-span-7 lg:text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/90 px-4 py-1.5 text-xs font-semibold text-slate-800 shadow-xs backdrop-blur-md dark:border-sky-500/30 dark:bg-slate-900/80 dark:text-sky-200">
              <Sparkles className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              <span>AI voice and customer workflows</span>
            </div>

            <h1 className="mt-7 font-display text-5xl font-extrabold leading-[0.98] tracking-tight text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
              Your voice. Your customers. <span className="text-brand-gradient">One workspace.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-xl lg:mx-0">
              Organize calling, customer conversations, and social content around the context you provide. Start with your own business information and connected accounts.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              <button
                type="button"
                onClick={onOpenDemo}
                className="btn-brand inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold cursor-pointer"
              >
                <span>Get started</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                See how it works
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.6 }}
            className="relative mx-auto flex w-full max-w-md flex-col items-center rounded-[32px] border border-slate-200/80 bg-white/75 p-7 shadow-xl backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/70 sm:p-9 lg:col-span-5"
          >
            <div className="pointer-events-none absolute inset-8 rounded-full bg-gradient-to-br from-sky-400/20 via-indigo-400/15 to-pink-400/20 blur-3xl" aria-hidden="true" />
            <img
              src="/mascot-v2.png"
              alt="Alphado assistant mascot"
              className="relative h-56 w-56 object-contain drop-shadow-[0_22px_34px_rgba(14,165,233,0.25)] sm:h-64 sm:w-64"
            />
            <div className="relative mt-2 grid w-full grid-cols-3 gap-2.5">
              {[
                { label: "Voice", icon: PhoneCall },
                { label: "Messages", icon: Instagram },
                { label: "Notes", icon: FileText },
              ].map(({ label, icon: Icon }) => (
                <div key={label} className="flex flex-col items-center gap-2 rounded-2xl border border-slate-200 bg-white/85 px-2 py-3 text-center text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800/85 dark:text-slate-200">
                  <Icon className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-2.5 border-t border-slate-200/80 pt-6 dark:border-slate-800/80">
          {featureItems.map((item) => (
            <span key={item} className="rounded-full border border-slate-200 bg-white/75 px-3.5 py-1.5 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-900/75 dark:text-slate-300">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
