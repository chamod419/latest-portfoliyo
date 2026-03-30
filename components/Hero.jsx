"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { personalInfo, heroTags } from "../data/portfolioData";

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl gap-14 px-6 py-20 md:grid-cols-2 md:items-center lg:px-8 lg:py-28">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="inline-flex rounded-full border border-amber-300/25 bg-amber-300/10 px-4 py-2 text-sm text-amber-200">
          Available for projects and opportunities
        </div>

        <h1 className="mt-7 text-4xl font-semibold leading-tight text-white md:text-6xl lg:text-7xl">
          {personalInfo.headline}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
          {personalInfo.subheadline}
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-3 font-medium text-black transition hover:scale-[1.02]"
          >
            View Projects <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href="#contact"
            className="rounded-full border border-white/15 px-6 py-3 font-medium text-white transition hover:border-amber-300/40 hover:text-amber-200"
          >
            Contact Me
          </a>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {heroTags.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-200"
            >
              {item}
            </span>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="relative mx-auto w-full max-w-xl"
      >
        <div className="absolute -left-8 top-10 h-40 w-40 rounded-full bg-amber-300/10 blur-3xl" />
        <div className="absolute -right-10 bottom-10 h-48 w-48 rounded-full bg-yellow-200/10 blur-3xl" />
        <div className="absolute inset-0 animate-pulse rounded-[2rem] border border-amber-200/20" />

        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-[0_0_60px_rgba(212,175,55,0.12)]">
          <div className="absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber-300/30" />
          <div className="absolute left-[18%] top-[18%] h-20 w-20 rounded-full border border-amber-200/20" />
          <div className="absolute right-[12%] top-[24%] h-12 w-12 rotate-12 rounded-2xl border border-amber-300/30 bg-amber-100/10 backdrop-blur" />
          <div className="absolute bottom-[16%] left-[10%] h-6 w-6 rounded-full bg-amber-300/40 blur-[2px]" />

          <img
            src="/ai.png"
            alt="Chamod Madhusanka portrait"
            className="relative z-10 h-[620px] w-full rounded-[1.6rem] object-cover object-top"
          />
        </div>
      </motion.div>
    </section>
  );
}