"use client";

import React from "react";
import {
  ArrowUpRight,
  DollarSign,
  FileText,
  Instagram,
  MessageSquare,
  PackagePlus,
  PenTool,
  PhoneCall,
  Sparkles,
  Users,
} from "lucide-react";
import type { AlphadoUserProfile } from "./types";

type DashboardTab =
  | "home"
  | "products"
  | "alphado"
  | "content"
  | "calls"
  | "settings";

interface HomeOverviewTabProps {
  profile: AlphadoUserProfile;
  onNavigate: (tab: DashboardTab) => void;
}

const metrics = [
  { label: "Total Earnings", icon: DollarSign, note: "Connect a sales source to view earnings." },
  { label: "AI Voice Calls", icon: PhoneCall, note: "Call activity will appear here." },
  { label: "Instagram Reach", icon: Users, note: "Connect Instagram to view reach." },
  { label: "Lead Conversion", icon: ArrowUpRight, note: "Conversion data is not available yet." },
];

const quickActions: {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  tab: DashboardTab;
  toneClass: string;
}[] = [
  { title: "Products & Running Ads", description: "Publish products and manage ads", icon: PackagePlus, tab: "products", toneClass: "hover:border-sky-300 hover:bg-sky-50/60 dark:hover:border-sky-500/40" },
  { title: "Teach Alphado Your Brand", description: "Add brand information and guidance", icon: Sparkles, tab: "alphado", toneClass: "hover:border-pink-300 hover:bg-pink-50/50 dark:hover:border-pink-500/40" },
  { title: "Open Content Studio", description: "Create posts, reels, and scripts", icon: PenTool, tab: "content", toneClass: "hover:border-indigo-300 hover:bg-indigo-50/50 dark:hover:border-indigo-500/40" },
  { title: "Calls & Live Chat", description: "View conversations and call activity", icon: PhoneCall, tab: "calls", toneClass: "hover:border-emerald-300 hover:bg-emerald-50/50 dark:hover:border-emerald-500/40" },
];

export function HomeOverviewTab({
  profile,
  onNavigate,
}: HomeOverviewTabProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
            {profile.firstName ? `Welcome back, ${profile.firstName}` : "Welcome to your dashboard"}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {profile.businessName
              ? `Workspace: ${profile.businessName}`
              : "Connect your business accounts to see metrics and activity."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
            <Instagram className="h-3.5 w-3.5" />
            <span>{profile.igConnected ? `${profile.igHandle} connected` : "Instagram not connected"}</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("products")}
            className="btn-brand inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
          >
            <PackagePlus className="h-3.5 w-3.5" />
            <span>New Product</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(({ label, icon: Icon, note }) => (
          <div key={label} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{label}</span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/12 text-sky-600 dark:text-sky-400">
                <Icon className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold text-slate-400 dark:text-slate-500">—</p>
            <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">{note}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h2 className="font-display text-lg font-extrabold text-slate-950 dark:text-white">Earnings &amp; Analytics</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Connect a data source to view workspace performance.</p>
          </div>
          <div className="mt-6 flex min-h-52 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 px-6 text-center dark:border-slate-700">
            <FileText className="h-8 w-8 text-slate-400" aria-hidden="true" />
            <p className="mt-3 text-sm font-bold text-slate-700 dark:text-slate-200">No analytics data yet</p>
            <p className="mt-1 max-w-sm text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Metrics and charts will appear here when real account data is connected.
            </p>
          </div>
        </section>

        <section className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h2 className="font-display text-lg font-extrabold text-slate-950 dark:text-white">Quick Actions</h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Go directly to a workspace tool.</p>
            <div className="mt-5 space-y-2.5">
              {quickActions.map(({ title, description, icon: Icon, tab, toneClass }) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => onNavigate(tab)}
                  className={`flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-left transition-colors dark:border-slate-800 dark:bg-slate-800/50 cursor-pointer ${toneClass}`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-slate-600 dark:text-slate-300" />
                    <span>
                      <span className="block text-sm font-bold text-slate-900 dark:text-white">{title}</span>
                      <span className="block text-[11px] text-slate-500 dark:text-slate-400">{description}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500/12 text-sky-600 dark:text-sky-400">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-display text-lg font-extrabold leading-tight text-slate-950 dark:text-white">Alphado Activity</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Activity from connected workspace tools.</p>
          </div>
        </div>
        <div className="mt-4 flex min-h-24 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 px-6 text-center dark:border-slate-700">
          <MessageSquare className="h-5 w-5 text-slate-400" aria-hidden="true" />
          <p className="mt-2 text-sm font-semibold text-slate-600 dark:text-slate-300">No activity recorded yet</p>
        </div>
      </section>
    </div>
  );
}
