import { motion } from "motion/react";

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TABS = [
  { id: "home", label: "घर", urdu: "گھر", icon: "🏠" },
  { id: "prayer", label: "नमाज़", urdu: "نماز", icon: "🕌" },
  { id: "quran", label: "क़ुरआन", urdu: "قرآن", icon: "📖" },
  { id: "quiz", label: "क्विज़", urdu: "کوئز", icon: "🎯" },
  { id: "tasbih", label: "तस्बीह", urdu: "تسبیح", icon: "📿" },
  { id: "duas", label: "दुआएं", urdu: "دعائیں", icon: "🤲" },
];

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="bottom-nav fixed bottom-0 left-0 right-0 z-50 safe-area-inset-bottom">
      <div className="flex items-center justify-around px-1 py-2 max-w-lg mx-auto">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              data-ocid={`nav.${tab.id}.link`}
              onClick={() => onTabChange(tab.id)}
              className="flex flex-col items-center gap-0.5 flex-1 py-1 px-1 rounded-xl transition-all duration-200 relative min-w-0"
              aria-label={tab.label}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-active"
                  className="absolute inset-0 bg-islamic-gold/10 rounded-xl border border-islamic-gold/20"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              <span
                className={`text-lg transition-all duration-200 relative z-10 ${
                  isActive ? "scale-110" : "opacity-60"
                }`}
              >
                {tab.icon}
              </span>
              <span
                className={`text-[9px] font-body font-medium transition-colors duration-200 relative z-10 truncate w-full text-center ${
                  isActive ? "text-islamic-gold" : "text-muted-foreground"
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
