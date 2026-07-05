"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function LogoLoading() {
  return (
    <div className="relative flex flex-col items-center gap-4 sm:gap-5">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-3 sm:gap-4"
      >
        <motion.div
          animate={{
            scale: [1, 1.045, 1],
            y: [0, -4, 0],
          }}
          transition={{
            duration: 4.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative flex h-40 w-40 items-center justify-center rounded-full border border-white/8 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),rgba(255,255,255,0.02)_55%,transparent_70%)] shadow-[0_0_110px_rgba(233,111,47,0.16)] sm:h-48 sm:w-48"
        >
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(233,111,47,0.2),transparent_58%)] blur-2xl" />
          <div className="absolute inset-[10px] rounded-full border border-white/7 bg-black/44 backdrop-blur-sm sm:inset-[12px]" />
          <div className="absolute inset-[20px] rounded-full border border-white/10 shadow-[inset_0_0_26px_rgba(255,255,255,0.04)] sm:inset-[24px]" />
          <div className="relative z-10 h-[102px] w-[102px] overflow-hidden rounded-full shadow-[0_12px_34px_rgba(0,0,0,0.3)] sm:h-[118px] sm:w-[118px]">
            <Image
              src="/the-pace-logo-dark.png"
              alt="The Pace Running"
              fill
              sizes="118px"
              className="object-cover"
            />
          </div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 9.5, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[-10px] rounded-full border border-dashed border-[var(--accent)]/35 sm:inset-[-12px]"
          />
        </motion.div>
        <div className="text-center">
          <p className="text-[10px] uppercase tracking-[0.42em] text-[var(--muted)] sm:text-xs">
            Running Club
          </p>
        </div>
      </motion.div>

      <div className="flex items-center gap-2 sm:gap-2.5">
        {[0, 1, 2].map((index) => (
          <motion.span
            key={index}
            className="h-1.5 w-8 rounded-full bg-[var(--accent)] sm:w-10"
            animate={{ opacity: [0.25, 1, 0.25], scaleX: [0.88, 1, 0.88] }}
            transition={{
              duration: 1.7,
              repeat: Infinity,
              delay: index * 0.18,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}
