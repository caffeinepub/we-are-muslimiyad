import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

interface TasbihItem {
  id: string;
  arabic: string;
  hindi: string;
  transliteration: string;
  target: number;
  color: string;
  bgColor: string;
}

const TASBIH_ITEMS: TasbihItem[] = [
  {
    id: "alhamdulillah",
    arabic: "الْحَمْدُ لِلَّهِ",
    hindi: "अलहम्दुलिल्लाह",
    transliteration: "Alhamdulillah",
    target: 33,
    color: "text-emerald-300",
    bgColor: "bg-emerald-900/20 border-emerald-600/30",
  },
  {
    id: "subhanallah",
    arabic: "سُبْحَانَ اللهِ",
    hindi: "सुबहान अल्लाह",
    transliteration: "SubhanAllah",
    target: 33,
    color: "text-blue-300",
    bgColor: "bg-blue-900/20 border-blue-600/30",
  },
  {
    id: "allahuakbar",
    arabic: "اللهُ أَكْبَرُ",
    hindi: "अल्लाहु अकबर",
    transliteration: "Allahu Akbar",
    target: 33,
    color: "text-purple-300",
    bgColor: "bg-purple-900/20 border-purple-600/30",
  },
  {
    id: "lailaha",
    arabic: "لَا إِلَهَ إِلَّا اللهُ",
    hindi: "ला इलाहा इल्लल्लाह",
    transliteration: "La ilaha illallah",
    target: 100,
    color: "text-islamic-gold",
    bgColor: "bg-amber-900/20 border-amber-600/30",
  },
  {
    id: "durood",
    arabic: "صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ",
    hindi: "दुरूद शरीफ़",
    transliteration: "Sallallahu alayhi wa sallam",
    target: 100,
    color: "text-rose-300",
    bgColor: "bg-rose-900/20 border-rose-600/30",
  },
  {
    id: "astaghfirullah",
    arabic: "أَسْتَغْفِرُ اللهَ",
    hindi: "अस्तग़फिरुल्लाह",
    transliteration: "Astaghfirullah",
    target: 100,
    color: "text-cyan-300",
    bgColor: "bg-cyan-900/20 border-cyan-600/30",
  },
];

type Counts = Record<string, number>;

function loadCounts(): Counts {
  try {
    const stored = localStorage.getItem("muslimiyad_tasbih");
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function saveCounts(counts: Counts) {
  localStorage.setItem("muslimiyad_tasbih", JSON.stringify(counts));
}

function ProgressRing({
  count,
  target,
  color,
}: {
  count: number;
  target: number;
  color: string;
}) {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(count / target, 1);
  const offset = circumference * (1 - progress);

  return (
    <svg
      width="72"
      height="72"
      className="shrink-0"
      aria-hidden="true"
      role="img"
    >
      <circle
        cx="36"
        cy="36"
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        className="text-white/10"
      />
      <circle
        cx="36"
        cy="36"
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        className={`progress-ring-circle ${color}`}
      />
      <text
        x="36"
        y="40"
        textAnchor="middle"
        className="fill-white text-xs font-bold"
        style={{
          fontSize: "13px",
          fontFamily: "Outfit, sans-serif",
          fontWeight: 700,
        }}
      >
        {count >= target ? "✓" : count}
      </text>
    </svg>
  );
}

export default function TasbihPage() {
  const [counts, setCounts] = useState<Counts>(loadCounts);
  const [tapped, setTapped] = useState<string | null>(null);
  const [completedToast, setCompletedToast] = useState<string | null>(null);

  const handleTap = useCallback((id: string, target: number) => {
    setCounts((prev) => {
      const newCount = (prev[id] || 0) + 1;
      const updated = { ...prev, [id]: newCount };
      saveCounts(updated);
      if (newCount === target) {
        setCompletedToast(id);
        setTimeout(() => setCompletedToast(null), 2000);
      }
      return updated;
    });

    setTapped(id);
    setTimeout(() => setTapped(null), 150);

    // Vibration feedback
    if (navigator.vibrate) {
      navigator.vibrate(30);
    }
  }, []);

  const handleReset = useCallback((id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCounts((prev) => {
      const updated = { ...prev, [id]: 0 };
      saveCounts(updated);
      return updated;
    });
  }, []);

  const handleResetAll = useCallback(() => {
    const empty: Counts = {};
    for (const t of TASBIH_ITEMS) {
      empty[t.id] = 0;
    }
    setCounts(empty);
    saveCounts(empty);
  }, []);

  return (
    <div className="pb-24 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-b from-islamic-green-mid to-background px-5 pt-12 pb-5 relative overflow-hidden">
        <div className="absolute inset-0 islamic-pattern-overlay opacity-20 pointer-events-none" />
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold gold-text mb-1">
              📿 تسبیح
            </h1>
            <p className="text-muted-foreground text-sm font-body">
              ज़िक्र का काउंटर
            </p>
          </div>
          <Button
            data-ocid="tasbih.reset_all.button"
            onClick={handleResetAll}
            variant="outline"
            size="sm"
            className="border-border text-muted-foreground hover:border-destructive/40 hover:text-destructive text-xs font-body"
          >
            🔄 سب ریسیٹ
          </Button>
        </div>
      </div>

      {/* Completed Toast */}
      <AnimatePresence>
        {completedToast && (
          <motion.div
            data-ocid="tasbih.success_state"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 left-4 right-4 z-50 bg-green-800/90 border border-green-500/50 rounded-xl p-3 text-center backdrop-blur-xl"
          >
            <p className="text-green-300 font-semibold font-body text-sm">
              🎉 مبارک ہو — मुबारक हो! تسبیح مکمل ہوئی
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="px-4 pt-4 space-y-3">
        {TASBIH_ITEMS.map((item) => {
          const count = counts[item.id] || 0;
          const isComplete = count >= item.target;
          const isTapped = tapped === item.id;

          return (
            <motion.div
              key={item.id}
              data-ocid={`tasbih.${item.id}.card`}
              animate={isTapped ? { scale: [1, 0.97, 1.01, 1] } : {}}
              transition={{ duration: 0.15 }}
              onClick={() => handleTap(item.id, item.target)}
              className={`tasbih-btn rounded-2xl p-4 border-2 transition-all duration-200 cursor-pointer select-none active:scale-95 ${item.bgColor} ${
                isComplete ? "opacity-70" : ""
              }`}
            >
              <div className="flex items-center gap-4">
                <ProgressRing
                  count={count}
                  target={item.target}
                  color={item.color}
                />

                <div className="flex-1 min-w-0">
                  <p
                    className="arabic-text text-2xl leading-tight mb-1"
                    style={{ fontFamily: "serif", fontSize: "22px" }}
                  >
                    {item.arabic}
                  </p>
                  <p
                    className={`font-body font-semibold text-sm ${item.color}`}
                  >
                    {item.hindi}
                  </p>
                  <p className="text-muted-foreground text-xs font-body">
                    {item.transliteration}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <div className="text-right">
                    <span
                      className={`font-display text-2xl font-bold ${item.color}`}
                    >
                      {count}
                    </span>
                    <span className="text-muted-foreground text-sm font-body">
                      /{item.target}
                    </span>
                  </div>
                  <button
                    type="button"
                    data-ocid={`tasbih.${item.id}.delete_button`}
                    onClick={(e) => handleReset(item.id, e)}
                    className="text-muted-foreground hover:text-destructive text-xs font-body px-2 py-1 rounded-lg hover:bg-destructive/10 transition-colors"
                  >
                    ریسیٹ
                  </button>
                </div>
              </div>

              {isComplete && (
                <div className="mt-2 text-center">
                  <span
                    className={`text-xs font-body font-semibold ${item.color}`}
                  >
                    ✅ مکمل — पूरा हो गया!
                  </span>
                </div>
              )}
            </motion.div>
          );
        })}

        <p className="text-center text-muted-foreground text-xs py-2 font-body">
          ٹچ کریں تسبیح بڑھانے کے لیے — गिनती बढ़ाने के लिए टैप करें
        </p>
      </div>
    </div>
  );
}
