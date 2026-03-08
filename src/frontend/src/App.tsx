import BottomNav from "@/components/BottomNav";
import Onboarding from "@/components/Onboarding";
import DuasPage from "@/pages/DuasPage";
import HomePage from "@/pages/HomePage";
import PrayerTimesPage from "@/pages/PrayerTimesPage";
import QuizPage from "@/pages/QuizPage";
import QuranPage from "@/pages/QuranPage";
import TasbihPage from "@/pages/TasbihPage";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const MADHAB_KEY = "muslimiyad_madhab";

export default function App() {
  const [madhab, setMadhab] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("home");

  useEffect(() => {
    const stored = localStorage.getItem(MADHAB_KEY);
    if (stored) setMadhab(stored);
    setLoading(false);
  }, []);

  const handleOnboardingComplete = (selectedMadhab: string) => {
    localStorage.setItem(MADHAB_KEY, selectedMadhab);
    setMadhab(selectedMadhab);
  };

  if (loading) {
    return (
      <div className="min-h-screen islamic-pattern-bg flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center gap-4"
        >
          <img
            src="/assets/generated/muslimiyad-logo-transparent.dim_400x400.png"
            alt="Loading"
            className="w-20 h-20 animate-pulse"
          />
          <div className="w-10 h-10 border-4 border-islamic-gold/30 border-t-islamic-gold rounded-full animate-spin" />
        </motion.div>
      </div>
    );
  }

  if (!madhab) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  const renderPage = () => {
    switch (activeTab) {
      case "home":
        return <HomePage madhab={madhab} onNavigate={setActiveTab} />;
      case "prayer":
        return <PrayerTimesPage madhab={madhab} />;
      case "quran":
        return <QuranPage />;
      case "quiz":
        return <QuizPage />;
      case "tasbih":
        return <TasbihPage />;
      case "duas":
        return <DuasPage />;
      default:
        return <HomePage madhab={madhab} onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="max-w-lg mx-auto min-h-screen islamic-pattern-bg relative">
      <div className="absolute inset-0 islamic-pattern-overlay opacity-20 pointer-events-none" />
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
