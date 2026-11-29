"use client";

import React, { useEffect, useState } from "react";
import {
  Bot,
  Delete,
  Instagram,
  MessageSquare,
  PhoneCall,
  PhoneOff,
  Search,
  Send,
  Sparkles,
  Volume2,
} from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "customer" | "ai" | "user" | "call_summary";
  text: string;
  time: string;
  duration?: string;
}

interface Thread {
  id: string;
  name: string;
  handle: string;
  phone: string;
  channel: "Instagram DM" | "Phone + IG";
  status: string;
  unread: number;
  avatarBg: string;
  messages: ChatMessage[];
}

function OutboundDialer() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [dialing, setDialing] = useState(false);
  const digitsOnly = phoneNumber.replace(/\D/g, "");
  const canDial = digitsOnly.length >= 7 && digitsOnly.length <= 15;
  const telNumber = phoneNumber.trim().replace(/[^\d+]/g, "").replace(/(?!^)\+/g, "");

  const startCall = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canDial || dialing) return;
    setDialing(true);
    window.location.href = `tel:${telNumber}`;
  };

  const addDigit = (value: string) => {
    if (!dialing) setPhoneNumber((current) => `${current}${value}`.slice(0, 20));
  };

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 bg-gradient-to-r from-sky-50 via-indigo-50/60 to-white px-4 py-3.5 dark:border-slate-800 dark:from-sky-950/35 dark:via-indigo-950/20 dark:to-slate-900 sm:px-5 sm:py-5">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-sky-500/12 text-sky-700 dark:text-sky-300 sm:h-11 sm:w-11">
            <PhoneCall className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-base font-extrabold text-slate-950 dark:text-white sm:text-lg">Call a phone number</h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">Enter a number or use the keypad to start an outbound call.</p>
          </div>
        </div>
      </div>

      <form onSubmit={startCall} className="mx-auto max-w-sm p-4 sm:p-6">
        <label htmlFor="outbound-phone" className="mb-2 block text-xs font-bold text-slate-600 dark:text-slate-300">Phone number</label>
        <div className="relative">
          <input
            id="outbound-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phoneNumber}
            onChange={(event) => setPhoneNumber(event.target.value.slice(0, 20))}
            placeholder="+1 (555) 000-0000"
            disabled={dialing}
            className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 pr-12 text-center text-xl font-bold tracking-wide text-slate-950 placeholder:text-sm placeholder:font-medium placeholder:tracking-normal placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-sky-500/10 disabled:opacity-70 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-sky-400 dark:focus:bg-slate-800"
          />
          {phoneNumber && !dialing && (
            <button
              type="button"
              onClick={() => setPhoneNumber((current) => current.slice(0, -1))}
              aria-label="Delete last digit"
              className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
            >
              <Delete className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mx-auto mt-3 grid max-w-[288px] grid-cols-3 gap-1.5 sm:mt-5 sm:gap-2" aria-label="Dial pad">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"].map((digit) => (
            <button
              key={digit}
              type="button"
              onClick={() => addDigit(digit)}
              disabled={dialing}
              aria-label={`Add ${digit} to number`}
              className="flex h-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-lg font-bold text-slate-800 transition hover:border-sky-300 hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-sky-500/50 dark:hover:bg-slate-700"
            >
              {digit}
            </button>
          ))}
        </div>

        {dialing ? (
          <div className="mt-5 space-y-3 text-center" aria-live="polite">
            <p className="text-sm font-bold text-sky-700 dark:text-sky-300">Opening your device dialer…</p>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">Your phone app manages the live call and hang-up. Use it to end the call, then close this panel here.</p>
            <button
              type="button"
              onClick={() => setDialing(false)}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-rose-600 px-5 text-sm font-bold text-white transition hover:bg-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
            >
              <PhoneOff className="h-4 w-4" aria-hidden="true" />
              Close call panel
            </button>
          </div>
        ) : (
          <button
            type="submit"
            disabled={!canDial}
            className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 text-sm font-bold text-white transition hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 dark:focus-visible:ring-offset-slate-900 dark:disabled:bg-slate-700 dark:disabled:text-slate-400"
          >
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            Call number
          </button>
        )}
        <p className="mt-3 text-center text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">Calls are placed through your device&apos;s phone app.</p>
      </form>
    </section>
  );
}

export function ChatCallTab({
  initialCallContact,
}: {
  initialCallContact?: string | null;
}) {
  const [threads, setThreads] = useState<Thread[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");

  // Merged Live Call state right inside the Chat interface
  const [inCall, setInCall] = useState(false);

  useEffect(() => {
    if (initialCallContact) {
      const found = threads.find((t) =>
        t.name.toLowerCase().includes(initialCallContact.toLowerCase())
      );
      if (!found) return;
      setActiveId(found.id);
      setInCall(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCallContact]);

  const activeThread =
    threads.find((t) => t.id === activeId) || threads[0];

  const filteredThreads = threads.filter(
    (t) =>
      t.name.toLowerCase().includes(query.toLowerCase()) ||
      t.handle.toLowerCase().includes(query.toLowerCase())
  );

  const handleStartCall = () => {
    if (!activeThread) return;
    const telNumber = activeThread.phone.trim().replace(/[^\d+]/g, "").replace(/(?!^)\+/g, "");
    if (telNumber.replace(/\D/g, "").length < 7) return;
    setInCall(true);
    window.location.href = `tel:${telNumber}`;
  };

  const handleEndCall = () => {
    setInCall(false);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThread) return;
    const cleaned = draft.trim();
    if (!cleaned) return;

    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              unread: 0,
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: "user",
                  text: cleaned,
                  time: "Just now",
                },
              ],
            }
          : t
      )
    );
    setDraft("");
  };

  if (!activeThread) {
    return (
      <div className="space-y-5">
        <div>
          <h1 className="sr-only font-display text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:not-sr-only sm:text-3xl">Chat &amp; Call</h1>
          <p className="mt-1 hidden text-sm text-slate-600 dark:text-slate-400 sm:block">Place an outbound call now, or connect an account to bring customer conversations into your inbox.</p>
        </div>
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)]">
          <OutboundDialer />
          <aside className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
              <MessageSquare className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-base font-extrabold text-slate-950 dark:text-white">Conversation inbox</h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">Connect your messaging or calling account to see customer conversations, call history, and follow-ups here.</p>
          </aside>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">
          Chat &amp; Call
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Unified Instagram DM inbox merged directly with live voice &amp; AI
          calling.
        </p>
      </div>

      {/* Unified Two-Pane Chat + Call Container */}
      <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-12 min-h-[580px]">
        {/* Left: Conversation List */}
        <div className="border-b border-slate-200 lg:col-span-4 lg:border-b-0 lg:border-r dark:border-slate-800 flex flex-col">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search chats or customers..."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400 dark:focus:bg-slate-800 dark:focus:border-sky-400"
              />
            </div>
          </div>

          <div className="flex-1 divide-y divide-slate-100 overflow-y-auto dark:divide-slate-800">
            {filteredThreads.map((thread) => {
              const isSelected = thread.id === activeThread.id;
              const lastMsg = thread.messages[thread.messages.length - 1];
              return (
                <button
                  key={thread.id}
                  type="button"
                  onClick={() => {
                    setActiveId(thread.id);
                    setThreads((prev) =>
                      prev.map((t) =>
                        t.id === thread.id ? { ...t, unread: 0 } : t
                      )
                    );
                  }}
                  className={`flex w-full items-start gap-3 p-4 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-sky-50/80 dark:bg-sky-950/35"
                      : "hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold ${thread.avatarBg}`}
                  >
                    {thread.name.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-bold text-slate-950 dark:text-white">
                        {thread.name}
                      </p>
                      {thread.unread > 0 && (
                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-sky-600 px-1.5 text-[10px] font-bold text-white">
                          {thread.unread}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {thread.handle}
                    </p>
                    <p className="mt-1 truncate text-xs text-slate-600 dark:text-slate-400">
                      {lastMsg?.text}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Active Chat + Integrated Call Workspace */}
        <div className="flex flex-col lg:col-span-8">
          {/* Header with Direct Call Button */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold ${activeThread.avatarBg}`}
              >
                {activeThread.name.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-extrabold text-slate-950 dark:text-white">
                  {activeThread.name}
                </p>
                <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <Instagram className="h-3 w-3 text-pink-500" />
                  <span>{activeThread.handle}</span>
                  <span>•</span>
                  <a
                    href={`tel:${activeThread.phone.trim().replace(/[^\d+]/g, "").replace(/(?!^)\+/g, "")}`}
                    aria-label={`Call ${activeThread.name} at ${activeThread.phone}`}
                    className="inline-flex items-center gap-1 rounded-md text-sky-700 underline decoration-sky-500/40 underline-offset-2 hover:text-sky-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:text-sky-300 dark:hover:text-sky-200"
                  >
                    {activeThread.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {!inCall ? (
                <button
                  type="button"
                  onClick={handleStartCall}
                  className="btn-brand inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold cursor-pointer"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  <span>Call Now</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleEndCall}
                  className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
                >
                  <PhoneOff className="h-3.5 w-3.5" />
                  <span>End Call</span>
                </button>
              )}
            </div>
          </div>

          {/* Integrated Live Call Bar (clean inline expansion, zero overlap!) */}
          {inCall && (
            <div className="border-b border-sky-200 bg-gradient-to-r from-sky-50 via-indigo-50/70 to-pink-50/60 px-5 py-3.5 dark:border-sky-500/30 dark:from-sky-950/60 dark:via-indigo-950/50 dark:to-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-600 text-white">
                    <Volume2 className="h-4 w-4 animate-pulse" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-slate-950 dark:text-white">
                      Calling {activeThread.name}
                    </p>
                    <p className="text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                      Device dialer opened
                    </p>
                    <p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                      Your phone app manages the live call and hang-up.
                    </p>
                  </div>
                </div>


              </div>
            </div>
          )}

          {/* Messages & Inline Call Summaries */}
          <div className="flex-1 space-y-3.5 overflow-y-auto p-5 max-h-[420px]">
            {activeThread.messages.map((msg) => {
              if (msg.sender === "call_summary") {
                return (
                  <div
                    key={msg.id}
                    className="mx-auto max-w-lg rounded-2xl border border-sky-200/80 bg-sky-50/70 px-4 py-3 dark:border-sky-500/25 dark:bg-sky-950/35"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-sky-700 dark:text-sky-300">
                      <span className="inline-flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Call Summary • {msg.duration}</span>
                      </span>
                      <span>{msg.time}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                      {msg.text}
                    </p>
                  </div>
                );
              }

              const isOutgoing = msg.sender === "user" || msg.sender === "ai";
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    isOutgoing ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-sky-600 text-white"
                        : msg.sender === "ai"
                        ? "border border-indigo-200 bg-indigo-50 text-slate-900 dark:border-indigo-500/30 dark:bg-indigo-950/50 dark:text-slate-100"
                        : "border border-slate-200 bg-slate-50 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                    }`}
                  >
                    {msg.sender === "ai" && (
                      <span className="mb-1 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                        <Bot className="h-3 w-3" />
                        Alphado AI
                      </span>
                    )}
                    <p>{msg.text}</p>
                  </div>
                  <span className="mt-1 px-1 text-[10px] font-medium text-slate-400">
                    {msg.time}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Message Input Bar */}
          <form
            onSubmit={handleSendMessage}
            className="flex items-center gap-2.5 border-t border-slate-200 p-4 dark:border-slate-800"
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={`Message ${activeThread.name} or instruct Alphado...`}
              className="flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-950 placeholder:text-slate-400 caret-sky-600 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400 dark:caret-sky-400 dark:focus:border-sky-400 dark:focus:bg-slate-800"
            />
            <button
              type="submit"
              className="btn-brand flex h-10 w-10 shrink-0 items-center justify-center rounded-full cursor-pointer"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
