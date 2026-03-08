import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { useState } from "react";

interface OnboardingProps {
  onComplete: (madhab: string) => void;
}

const MADHABS = [
  { id: "hanafi", name: "حنفی", hindi: "हनफ़ी", desc: "इमाम अबू हनीफ़ा" },
  { id: "shafii", name: "شافعی", hindi: "शाफ़ई", desc: "इमाम शाफ़ई" },
  { id: "maliki", name: "مالکی", hindi: "मालिकी", desc: "इमाम मालिक" },
  { id: "hanbali", name: "حنبلی", hindi: "हनबली", desc: "इमाम अहमद बिन हनबल" },
];

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [selected, setSelected] = useState<string>("");

  return (
    <div className="min-h-screen islamic-pattern-bg islamic-pattern-overlay flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-radial from-islamic-gold/5 via-transparent to-transparent pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center mb-8"
      >
        <img
          src="/assets/generated/muslimiyad-logo-transparent.dim_400x400.png"
          alt="We Are Muslimiyad"
          className="w-32 h-32 mb-4 drop-shadow-2xl"
        />
        <h1 className="font-display text-3xl font-bold gold-text text-center mb-1">
          We Are Muslimiyad
        </h1>
        <p className="text-foreground/60 text-sm font-body">
          آپ کا اسلامی ساتھی
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="w-full max-w-sm"
      >
        <div className="bg-card/80 backdrop-blur-xl rounded-2xl p-6 border border-islamic-gold/20 shadow-gold-lg">
          <h2 className="text-foreground font-display text-xl font-semibold text-center mb-1">
            अपना मसलक चुनें
          </h2>
          <p className="text-muted-foreground text-sm text-center mb-6 font-body">
            اپنا مذہب منتخب کریں
          </p>

          <div className="grid grid-cols-2 gap-3 mb-6">
            {MADHABS.map((madhab, i) => (
              <motion.button
                key={madhab.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                data-ocid={`onboarding.madhab.${madhab.id}.button`}
                onClick={() => setSelected(madhab.id)}
                className={`relative p-4 rounded-xl border-2 transition-all duration-300 text-left ${
                  selected === madhab.id
                    ? "border-islamic-gold bg-islamic-gold/10 shadow-gold"
                    : "border-border bg-secondary/50 hover:border-islamic-gold/40"
                }`}
              >
                {selected === madhab.id && (
                  <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-islamic-gold animate-pulse-gold" />
                )}
                <p
                  className="arabic-text text-base mb-1 leading-tight"
                  style={{ fontSize: "18px" }}
                >
                  {madhab.name}
                </p>
                <p className="text-foreground font-semibold text-sm font-body">
                  {madhab.hindi}
                </p>
                <p className="text-muted-foreground text-xs font-body">
                  {madhab.desc}
                </p>
              </motion.button>
            ))}
          </div>

          <Button
            data-ocid="onboarding.start.button"
            disabled={!selected}
            onClick={() => selected && onComplete(selected)}
            className="w-full h-12 text-base font-semibold font-body bg-islamic-gold text-islamic-green-dark hover:bg-islamic-gold-bright disabled:opacity-40 transition-all duration-300 rounded-xl"
          >
            شروع کریں — शुरू करें
          </Button>
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-muted-foreground text-xs mt-6 text-center font-body"
      >
        بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ
      </motion.p>
    </div>
  );
}
