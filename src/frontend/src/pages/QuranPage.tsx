import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { SURAHS } from "@/data/surahs";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export default function QuranPage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<number | null>(null);

  const filtered = SURAHS.filter(
    (s) =>
      s.arabicName.includes(search) ||
      s.hindiName.toLowerCase().includes(search.toLowerCase()) ||
      s.englishName.toLowerCase().includes(search.toLowerCase()) ||
      String(s.number).includes(search),
  );

  const selectedSurah =
    selected !== null ? SURAHS.find((s) => s.number === selected) : null;

  return (
    <div className="pb-24 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-b from-islamic-green-mid to-background px-5 pt-12 pb-5 relative overflow-hidden">
        <div className="absolute inset-0 islamic-pattern-overlay opacity-20 pointer-events-none" />
        <h1 className="font-display text-2xl font-bold gold-text mb-1">
          📖 القرآن الكريم
        </h1>
        <p className="text-muted-foreground text-sm font-body">
          क़ुरआन करीम — 114 सूरतें
        </p>
      </div>

      <div className="px-4 pt-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
            🔍
          </span>
          <Input
            data-ocid="quran.search_input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="سورت تلاش کریں — सूरत खोजें"
            className="pl-9 bg-card border-border text-foreground placeholder:text-muted-foreground"
          />
        </div>

        {/* Selected Surah Detail */}
        <AnimatePresence>
          {selectedSurah && (
            <motion.div
              data-ocid="quran.surah.panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="dua-expanded rounded-2xl p-5 overflow-hidden"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-xs text-islamic-gold/70 font-body mb-1">
                    सूरत की जानकारी
                  </p>
                  <p className="font-display text-lg font-bold text-foreground">
                    {selectedSurah.hindiName}
                  </p>
                  <p className="text-muted-foreground text-sm font-body">
                    {selectedSurah.englishName}
                  </p>
                </div>
                <button
                  type="button"
                  data-ocid="quran.surah.close_button"
                  onClick={() => setSelected(null)}
                  className="text-muted-foreground hover:text-foreground text-xl p-1"
                >
                  ✕
                </button>
              </div>

              <p className="arabic-text text-3xl text-islamic-gold text-center py-3 leading-loose">
                {selectedSurah.arabicName}
              </p>

              <div className="grid grid-cols-3 gap-3 mt-3">
                <div className="bg-background/40 rounded-xl p-3 text-center">
                  <p className="text-islamic-gold text-xl font-bold font-display">
                    {selectedSurah.number}
                  </p>
                  <p className="text-muted-foreground text-xs font-body">नंबर</p>
                </div>
                <div className="bg-background/40 rounded-xl p-3 text-center">
                  <p className="text-islamic-gold text-xl font-bold font-display">
                    {selectedSurah.verses}
                  </p>
                  <p className="text-muted-foreground text-xs font-body">आयतें</p>
                </div>
                <div className="bg-background/40 rounded-xl p-3 text-center">
                  <Badge
                    className={`text-xs font-body ${
                      selectedSurah.revelation === "Makki"
                        ? "bg-amber-900/40 text-amber-300 border-amber-600/30"
                        : "bg-blue-900/40 text-blue-300 border-blue-600/30"
                    }`}
                  >
                    {selectedSurah.revelation}
                  </Badge>
                  <p className="text-muted-foreground text-xs font-body mt-1">
                    नुज़ूल
                  </p>
                </div>
              </div>

              <div className="mt-3 bg-background/30 rounded-xl p-3">
                <p className="text-muted-foreground text-xs font-body">मतलब</p>
                <p className="text-foreground text-sm font-body font-medium">
                  {selectedSurah.meaning}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Surah List */}
        <div className="space-y-2">
          {filtered.length === 0 && (
            <div data-ocid="quran.empty_state" className="text-center py-10">
              <p className="text-3xl mb-2">📖</p>
              <p className="text-muted-foreground font-body text-sm">
                कोई सूरत नहीं मिली
              </p>
            </div>
          )}
          {filtered.map((surah, i) => (
            <motion.button
              key={surah.number}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: Math.min(i * 0.02, 0.3) }}
              data-ocid={`quran.surah.item.${i + 1}`}
              onClick={() =>
                setSelected(surah.number === selected ? null : surah.number)
              }
              className={`w-full flex items-center gap-3 bg-card hover:bg-secondary/60 border rounded-xl p-3 transition-all duration-200 text-left ${
                selected === surah.number
                  ? "border-islamic-gold/40 bg-islamic-gold/5"
                  : "border-border"
              }`}
            >
              {/* Number */}
              <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-islamic-gold/10 border border-islamic-gold/20 flex items-center justify-center">
                <span className="text-islamic-gold font-bold text-xs font-display">
                  {surah.number}
                </span>
              </div>

              {/* Names */}
              <div className="flex-1 min-w-0">
                <p className="text-foreground font-semibold text-sm font-body truncate">
                  {surah.hindiName}
                </p>
                <p className="text-muted-foreground text-xs font-body truncate">
                  {surah.englishName}
                </p>
              </div>

              {/* Arabic + meta */}
              <div className="flex-shrink-0 text-right">
                <p
                  className="arabic-text text-base text-islamic-gold"
                  style={{ fontSize: "16px" }}
                >
                  {surah.arabicName}
                </p>
                <p className="text-muted-foreground text-xs font-body">
                  {surah.verses} آیات
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
