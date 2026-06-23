"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const questions = [
  {
    q: "When do you naturally wake up without an alarm?",
    options: ["Before 6:30 AM", "6:30 – 8:00 AM", "8:00 – 9:30 AM", "After 9:30 AM"],
  },
  {
    q: "When are you most productive for focused work?",
    options: ["Early morning (7–11 AM)", "Midday (11 AM–3 PM)", "Late afternoon (3–7 PM)", "Evening / night (7 PM+)"],
  },
  {
    q: "How do you feel 30 minutes after waking up?",
    options: ["Wide awake and energised", "Gradually coming online", "Still groggy, need coffee", "Exhausted, struggle to start"],
  },
  {
    q: "When do you get your best creative ideas?",
    options: ["In the morning, fresh", "During focused work sessions", "In the evening wind-down", "Late at night, when it's quiet"],
  },
  {
    q: "How consistent is your sleep schedule?",
    options: ["Very consistent — same times daily", "Mostly consistent, small variations", "Inconsistent — changes often", "Highly variable — no pattern"],
  },
];

export function AssessmentModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const total = questions.length;
  const isIntro = step === 0;
  const isQuestion = step > 0 && step <= total;
  const isResult = step === total + 1;
  const qIndex = step - 1;

  const next = () => setStep((s) => s + 1);
  const back = () => setStep((s) => Math.max(0, s - 1));

  const choose = (optIdx: number) => {
    const nextAnswers = [...answers];
    nextAnswers[qIndex] = optIdx;
    setAnswers(nextAnswers);
    if (step < total) {
      setTimeout(() => setStep(step + 1), 300);
    }
  };

  const handleSubmit = () => {
    if (!name || !email) return;
    setSubmitted(true);
    setStep(total + 1);
  };

  const detectType = () => {
    const a = answers[0] ?? 1;
    const b = answers[1] ?? 1;
    const score = a + b;
    if (score <= 2) return { type: "Lark", tag: "Sunrise · Morning Momentum", color: "#f4b54d", img: "https://images.pexels.com/photos/32848270/pexels-photo-32848270.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" };
    if (score >= 5) return { type: "Owl", tag: "Night Energy · Deep Focus", color: "#e9e2f5", img: "https://images.pexels.com/photos/9932858/pexels-photo-9932858.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" };
    return { type: "Eagle", tag: "Balanced Daylight · Adaptable", color: "#c7d2f0", img: "https://images.pexels.com/photos/12568767/pexels-photo-12568767.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800" };
  };

  const result = detectType();
  const idNumber = `CH-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-midnight/85 backdrop-blur-2xl p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-indigo-deep to-midnight text-ivory shadow-[0_30px_80px_rgba(0,0,0,0.5)]"
      >
        <button
          onClick={onClose}
          className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-lg text-white/60 transition-all hover:bg-white/10 hover:text-white"
        >
          ✕
        </button>

        <div className="relative max-h-[90vh] overflow-y-auto">
          <AnimatePresence mode="wait">
            {isIntro && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid gap-0 md:grid-cols-2"
              >
                <div className="flex flex-col justify-center p-10 md:p-14">
                  <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.5em] text-gold/90">
                    Chronotype Assessment
                  </p>
                  <h2 className="font-serif text-4xl font-medium leading-[1.05] md:text-5xl">
                    Discover your{" "}
                    <span className="gold-text italic">natural rhythm.</span>
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-white/65">
                    Answer 5 simple questions to reveal your chronotype — the
                    genetic signature of your energy. Takes about 2 minutes.
                  </p>

                  <div className="mt-8 grid grid-cols-3 gap-3">
                    {[
                      { n: "01", t: "Lark", d: "Early riser" },
                      { n: "02", t: "Eagle", d: "Balanced" },
                      { n: "03", t: "Owl", d: "Night thinker" },
                    ].map((c) => (
                      <div key={c.t} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        <p className="font-mono text-[10px] text-gold/70">{c.n}</p>
                        <p className="mt-1 font-serif text-xl">{c.t}</p>
                        <p className="mt-1 text-xs text-white/45">{c.d}</p>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={next}
                    className="mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-champagne via-gold to-sunrise px-8 py-3.5 text-sm font-semibold text-midnight shadow-[0_8px_30px_rgba(244,181,77,0.35)] transition-transform hover:scale-[1.03]"
                  >
                    Begin Assessment →
                  </button>
                </div>

                <div className="relative min-h-[300px]">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                      backgroundImage:
                        "url('https://images.pexels.com/photos/3225517/pexels-photo-3225517.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=800')",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/60 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-midnight/80" />
                  <div className="absolute bottom-8 left-8 right-8">
                    <div className="flex items-center gap-3">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />
                      <span className="text-sm text-white/70">
                        5 questions · ~2 minutes · 100% private
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {isQuestion && (
              <motion.div
                key={`q-${step}`}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-0 md:grid-cols-5"
              >
                <div className="flex flex-col justify-center p-10 md:col-span-3 md:p-14">
                  <div className="mb-8 flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.4em] text-gold/80">
                      Question {step} / {total}
                    </span>
                    <span className="text-sm text-white/40">{Math.round((step / total) * 100)}%</span>
                  </div>
                  <div className="mb-8 h-1 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(step / total) * 100}%` }}
                      transition={{ duration: 0.5 }}
                      className="h-full rounded-full bg-gradient-to-r from-champagne via-gold to-sunrise"
                    />
                  </div>

                  <h3 className="font-serif text-3xl font-medium leading-tight md:text-4xl">
                    {questions[qIndex].q}
                  </h3>

                  <div className="mt-8 space-y-3">
                    {questions[qIndex].options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => choose(i)}
                        className={`group flex w-full items-center gap-4 rounded-2xl border p-5 text-left transition-all ${
                          answers[qIndex] === i
                            ? "border-gold/40 bg-gold/10 text-gold"
                            : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/25 hover:bg-white/[0.06]"
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 flex-none items-center justify-center rounded-full text-sm font-semibold transition-all ${
                            answers[qIndex] === i ? "bg-gold text-midnight" : "border border-white/20 text-white/50"
                          }`}
                        >
                          {String.fromCharCode(65 + i)}
                        </span>
                        <span className="text-base md:text-lg">{opt}</span>
                      </button>
                    ))}
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <button
                      onClick={back}
                      className="rounded-full border border-white/15 px-6 py-2.5 text-sm text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      ← Back
                    </button>
                    {answers[qIndex] !== undefined && step < total && (
                      <button
                        onClick={next}
                        className="rounded-full bg-gradient-to-r from-champagne via-gold to-sunrise px-6 py-2.5 text-sm font-semibold text-midnight transition-transform hover:scale-[1.03]"
                      >
                        Next →
                      </button>
                    )}
                    {answers[qIndex] !== undefined && step === total && (
                      <button
                        onClick={next}
                        className="rounded-full bg-gradient-to-r from-champagne via-gold to-sunrise px-6 py-2.5 text-sm font-semibold text-midnight transition-transform hover:scale-[1.03]"
                      >
                        See My Result →
                      </button>
                    )}
                  </div>
                </div>

                <div className="relative hidden min-h-[400px] md:block md:col-span-2">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                      backgroundImage:
                        `url('https://images.pexels.com/photos/${[2693750, 1652278, 3225517, 1476861, 2693750][qIndex]}/pexels-photo-${[2693750, 1652278, 3225517, 1476861, 2693750][qIndex]}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600')`,
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/50 to-midnight/20" />
                  <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-midnight/80" />

                  <div className="absolute bottom-8 left-8 right-8">
                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold/70">
                      Progress
                    </p>
                    <div className="mt-3 flex gap-1.5">
                      {Array.from({ length: total }).map((_, i) => (
                        <div
                          key={i}
                          className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                            i < step ? "bg-gold" : i === step ? "bg-gold/40" : "bg-white/15"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="mt-4 font-serif text-xl text-white/80">
                      Almost there. Your rhythm is taking shape.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {isResult && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid gap-0 md:grid-cols-2"
              >
                <div className="relative min-h-[380px] order-2 md:order-1">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url('${result.img}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/40 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-midnight/80 via-transparent to-transparent" />
                  <div className="absolute bottom-8 left-8 right-8">
                    <div className="flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm w-fit">
                      <span className="h-2 w-2 rounded-full" style={{ background: result.color }} />
                      <span className="text-sm text-white/80">Your chronotype revealed</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-center p-10 text-center md:p-14 md:text-left order-1 md:order-2">
                  {!submitted ? (
                    <>
                      <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.5em] text-gold/90">
                        Final Step
                      </p>
                      <h2 className="font-serif text-4xl font-medium md:text-5xl">
                        Your <span className="gold-text italic">result</span> is ready.
                      </h2>
                      <p className="mx-auto mt-4 max-w-md text-base text-white/60 md:mx-0">
                        Enter your details to receive your personal chronotype report.
                      </p>

                      <div className="mx-auto mt-8 w-full max-w-sm space-y-3 text-left md:mx-0">
                        <div>
                          <label className="mb-1.5 block text-xs uppercase tracking-widest text-white/40">Full Name</label>
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your name"
                            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-ivory placeholder-white/30 outline-none transition-colors focus:border-gold/50"
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-xs uppercase tracking-widest text-white/40">Email Address</label>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-ivory placeholder-white/30 outline-none transition-colors focus:border-gold/50"
                          />
                        </div>
                        <button
                          onClick={handleSubmit}
                          disabled={!name || !email}
                          className="mt-4 w-full rounded-full bg-gradient-to-r from-champagne via-gold to-sunrise px-8 py-3.5 text-sm font-semibold text-midnight shadow-[0_8px_30px_rgba(244,181,77,0.35)] transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
                        >
                          Submit & View My Result →
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.5em] text-gold/90">
                        Assessment Complete
                      </p>
                      <h2 className="font-serif text-3xl font-medium leading-tight md:text-4xl">
                        You are an{" "}
                        <span className="gold-text italic">{result.type}</span>
                      </h2>
                      <p className="mt-2 text-sm uppercase tracking-[0.3em]" style={{ color: result.color }}>
                        {result.tag}
                      </p>

                      <div className="mx-auto mt-8 w-full max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-left md:mx-0">
                        <div className="flex items-center justify-between border-b border-white/10 pb-4">
                          <div>
                            <p className="text-[10px] uppercase tracking-widest text-white/40">Assessment ID</p>
                            <p className="font-mono text-lg text-gold">{idNumber}</p>
                          </div>
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-champagne to-sunrise font-serif text-xl text-midnight">
                            {name.charAt(0).toUpperCase()}
                          </div>
                        </div>
                        <div className="mt-4 space-y-3">
                          {[
                            ["Name", name],
                            ["Email", email],
                            ["Chronotype", result.type],
                            ["Questions", `${total} / ${total}`],
                          ].map(([l, v]) => (
                            <div key={l} className="flex justify-between">
                              <span className="text-sm text-white/50">{l}</span>
                              <span className="text-sm font-medium text-ivory">{v}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mx-auto mt-8 flex w-full max-w-sm flex-col items-center justify-center gap-3 sm:flex-row md:mx-0 md:justify-start">
                        <Link
                          href="/app"
                          onClick={onClose}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-champagne via-gold to-sunrise px-8 py-3.5 text-sm font-semibold text-midnight shadow-[0_8px_30px_rgba(244,181,77,0.35)] transition-transform hover:scale-[1.03] sm:w-auto"
                        >
                          Access My Dashboard →
                        </Link>
                        <button
                          onClick={onClose}
                          className="w-full rounded-full border border-white/15 px-8 py-3.5 text-sm font-semibold text-white/70 transition-colors hover:bg-white/10 hover:text-white sm:w-auto"
                        >
                          Close
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
