"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Wordmark, GoldButton } from "./ui";
import { cn } from "@/lib/utils";

const links = [
  { label: "Science", href: "science" },
  { label: "Chronotypes", href: "chronotypes" },
  { label: "Rhythm", href: "rhythm" },
  { label: "For Teams", href: "corporate" },
  { label: "Legacy", href: "authority" },
];

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-ivory/10 bg-midnight/70 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Wordmark />
        <div className="hidden items-center gap-9 lg:flex">
          {links.map((l) => (
            <button
              key={l.label}
              onClick={() => scrollToId(l.href)}
              className="group relative text-sm font-medium text-ivory/70 transition-colors hover:text-ivory"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </div>
        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/app"
            className="text-sm font-semibold text-ivory/80 transition-colors hover:text-gold"
          >
            Sign In
          </Link>
          <GoldButton to="/app" className="px-5 py-2.5">
            Discover Your Blueprint
          </GoldButton>
        </div>
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span className={cn("h-0.5 w-6 bg-ivory transition", open && "translate-y-2 rotate-45")} />
          <span className={cn("h-0.5 w-6 bg-ivory transition", open && "opacity-0")} />
          <span className={cn("h-0.5 w-6 bg-ivory transition", open && "-translate-y-2 -rotate-45")} />
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-ivory/10 bg-midnight/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-6">
              {links.map((l) => (
                <button
                  key={l.label}
                  onClick={() => {
                    setOpen(false);
                    scrollToId(l.href);
                  }}
                  className="py-3 text-left text-lg font-medium text-ivory/80"
                >
                  {l.label}
                </button>
              ))}
              <GoldButton to="/app" className="mt-4 justify-center">
                Discover Your Blueprint
              </GoldButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
