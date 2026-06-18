import { motion } from "framer-motion";

interface IntroAnimationProps {
  onComplete: () => void;
}

export default function IntroAnimation({ onComplete }: IntroAnimationProps) {
  return (
    <motion.div
      className="fixed inset-0 z-[9998] bg-[var(--color-ink)] flex flex-col items-center justify-center"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
      onAnimationComplete={onComplete}
    >
      {/* Name reveal */}
      <div className="overflow-hidden">
        <motion.p
          className="font-mono text-xs text-[var(--color-accent)] tracking-[0.3em] uppercase mb-4"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          Loading portfolio
        </motion.p>
      </div>

      <div className="overflow-hidden">
        <motion.h1
          className="font-display text-4xl md:text-6xl font-light text-white text-center leading-tight"
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          Chiamaka Faith
        </motion.h1>
      </div>
      <div className="overflow-hidden">
        <motion.h1
          className="font-display text-4xl md:text-6xl font-light text-[var(--color-accent)] text-center"
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          Nwokolo
        </motion.h1>
      </div>

      {/* Loading bar */}
      <motion.div
        className="mt-12 w-48 h-px bg-white/10 relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <motion.div
          className="absolute inset-y-0 left-0 bg-[var(--color-accent)]"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 0.9, delay: 1.0, ease: "easeInOut" }}
          onAnimationComplete={() => {
            setTimeout(onComplete, 200);
          }}
        />
      </motion.div>
    </motion.div>
  );
}