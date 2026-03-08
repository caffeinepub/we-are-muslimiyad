import { Input } from "@/components/ui/input";
import { DUAS, DUA_CATEGORIES } from "@/data/duas";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export default function DuasPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("सभी");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const allCategories = ["सभी", ...DUA_CATEGORIES];

  const filtered = DUAS.filter((d) => {
    const matchSearch =
      search === "" ||
      d.nameHindi.toLowerCase().includes(search.toLowerCase()) ||
      d.arabic.includes(search) ||
      d.meaning.toLowerCase().includes(search.toLowerCase());
    const matchCat =
      selectedCategory === "सभी" || d.category === selectedCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="pb-24 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-b from-islamic-green-mid to-background px-5 pt-12 pb-5 relative overflow-hidden">
        <div className="absolute inset-0 islamic-pattern-overlay opacity-20 pointer-events-none" />
        <h1 className="font-display text-2xl font-bold gold-text mb-1">
          🤲 الأدعية
        </h1>
        <p className="text-muted-foreground text-sm font-body">
          रोज़मर्रा की दुआएं
        </p>
      </div>

      <div className="px-4 pt-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
            🔍
          </span>
          <Input
            data-ocid="duas.search_input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="دعا تلاش کریں — दुआ खोजें"
            className="pl-9 bg-card border-border text-foreground placeholder:text-muted-foreground"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {allCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              data-ocid="duas.category.tab"
              onClick={() => setSelectedCategory(cat)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-body font-medium transition-all duration-200 ${
                selectedCategory === cat
                  ? "bg-islamic-gold text-islamic-green-dark"
                  : "bg-card border border-border text-muted-foreground hover:border-islamic-gold/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dua List */}
        <div className="space-y-2">
          {filtered.length === 0 && (
            <div data-ocid="duas.empty_state" className="text-center py-10">
              <p className="text-3xl mb-2">🤲</p>
              <p className="text-muted-foreground font-body text-sm">
                کوئی دعا نہیں ملی — कोई दुआ नहीं मिली
              </p>
            </div>
          )}

          {filtered.map((dua, i) => {
            const isExpanded = expandedId === dua.id;
            return (
              <motion.div
                key={dua.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.05, 0.4) }}
                data-ocid={`duas.dua.item.${i + 1}`}
              >
                <button
                  type="button"
                  data-ocid={`duas.dua.${i + 1}.toggle`}
                  onClick={() => setExpandedId(isExpanded ? null : dua.id)}
                  className={`w-full text-left rounded-2xl border-2 transition-all duration-300 overflow-hidden ${
                    isExpanded
                      ? "border-islamic-gold/40"
                      : "border-border bg-card hover:border-islamic-gold/20"
                  }`}
                >
                  <div className={`p-4 ${isExpanded ? "dua-expanded" : ""}`}>
                    {/* Collapsed row */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🤲</span>
                        <div>
                          <p className="text-foreground font-semibold text-sm font-body">
                            {dua.nameHindi}
                          </p>
                          <p
                            className="text-muted-foreground text-xs font-body arabic-text"
                            style={{ fontSize: "11px" }}
                          >
                            {dua.nameUrdu}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground bg-secondary/60 px-2 py-1 rounded-full font-body text-center leading-tight hidden sm:block">
                          {dua.category}
                        </span>
                        <span
                          className={`text-muted-foreground transition-transform duration-300 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        >
                          ▾
                        </span>
                      </div>
                    </div>

                    {/* Expanded content */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 space-y-4 border-t border-islamic-gold/20 pt-4">
                            {/* Arabic */}
                            <div className="text-center py-3 bg-background/30 rounded-xl">
                              <p
                                className="arabic-text text-islamic-gold leading-loose text-center w-full"
                                dir="rtl"
                                style={{
                                  fontFamily: "serif",
                                  fontSize: "22px",
                                }}
                              >
                                {dua.arabic}
                              </p>
                            </div>

                            {/* Transliteration */}
                            <div>
                              <p className="text-xs text-islamic-gold/70 font-body mb-1">
                                तर्जुमा (Roman)
                              </p>
                              <p className="text-foreground/80 text-sm italic font-body leading-relaxed">
                                {dua.transliteration}
                              </p>
                            </div>

                            {/* Meaning */}
                            <div className="bg-background/30 rounded-xl p-3">
                              <p className="text-xs text-muted-foreground font-body mb-1">
                                मतलब
                              </p>
                              <p className="text-foreground text-sm font-body leading-relaxed">
                                {dua.meaning}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
