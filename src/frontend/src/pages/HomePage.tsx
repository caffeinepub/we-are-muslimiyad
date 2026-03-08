import { motion } from "motion/react";

interface HomePageProps {
  madhab: string;
  onNavigate: (tab: string) => void;
}

const MADHAB_NAMES: Record<string, string> = {
  hanafi: "हनफ़ी",
  shafii: "शाफ़ई",
  maliki: "मालिकी",
  hanbali: "हनबली",
};

const CARDS = [
  {
    icon: "🕌",
    title: "नमाज़ के वक़्त",
    desc: "5 वक़्त की नमाज़",
    tab: "prayer",
    arabic: "اوقات الصلاة",
  },
  {
    icon: "📖",
    title: "क़ुरआन",
    desc: "114 सूरतें",
    tab: "quran",
    arabic: "القرآن الكريم",
  },
  {
    icon: "🎯",
    title: "इस्लामी क्विज़",
    desc: "20 सवाल",
    tab: "quiz",
    arabic: "الاختبار الإسلامي",
  },
  {
    icon: "📿",
    title: "तस्बीह",
    desc: "ज़िक्र काउंटर",
    tab: "tasbih",
    arabic: "التسبيح",
  },
  {
    icon: "🤲",
    title: "दुआएं",
    desc: "रोज़मर्रा की दुआएं",
    tab: "duas",
    arabic: "الأدعية",
  },
];

function getIslamicDate(): string {
  const today = new Date();
  const months = [
    "مُحَرَّم",
    "صَفَر",
    "رَبِيعُ الأَوَّل",
    "رَبِيعُ الثَّانِي",
    "جُمَادَى الأُولَى",
    "جُمَادَى الثَّانِيَة",
    "رَجَب",
    "شَعْبَان",
    "رَمَضَان",
    "شَوَّال",
    "ذُو الْقَعْدَة",
    "ذُو الْحِجَّة",
  ];
  // Approximate Hijri date calculation
  const jd = Math.floor(today.getTime() / 86400000 + 2440588);
  const l = jd - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  const l2 = l - 10631 * n + 354;
  const j =
    Math.floor((10985 - l2) / 5316) * Math.floor((50 * l2) / 17719) +
    Math.floor(l2 / 5670) * Math.floor((43 * l2) / 15238);
  const l3 =
    l2 -
    Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) * Math.floor((15238 * j) / 43) +
    29;
  const month = Math.floor((24 * l3) / 709);
  const day = l3 - Math.floor((709 * month) / 24);
  const year = 30 * n + j - 30;
  return `${day} ${months[month - 1]} ${year} هجری`;
}

function getCurrentGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "صبح بخیر — सुबह बख़ैर";
  if (hour < 17) return "دوپہر بخیر — दोपहर बख़ैर";
  return "شام بخیر — शाम बख़ैर";
}

export default function HomePage({ madhab, onNavigate }: HomePageProps) {
  const islamicDate = getIslamicDate();
  const greeting = getCurrentGreeting();

  return (
    <div className="pb-24 min-h-screen">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-b from-islamic-green-mid to-background pt-12 pb-8 px-5">
        <div className="absolute inset-0 islamic-pattern-overlay opacity-30 pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center text-center relative z-10"
        >
          <img
            src="/assets/generated/muslimiyad-logo-transparent.dim_400x400.png"
            alt="Muslimiyad"
            className="w-20 h-20 mb-3 drop-shadow-2xl"
          />
          <h1 className="font-display text-2xl font-bold gold-text mb-1">
            We Are Muslimiyad
          </h1>
          <p className="text-foreground/70 text-sm font-body mb-3">
            {greeting}
          </p>

          {/* Arabic Greeting */}
          <div className="bg-card/40 backdrop-blur-sm rounded-2xl px-6 py-3 border border-islamic-gold/20">
            <p
              className="arabic-text text-2xl text-islamic-gold"
              style={{ fontFamily: "serif" }}
            >
              السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ
            </p>
            <p className="text-muted-foreground text-xs text-center mt-1 font-body">
              आप पर अल्लाह की सलामती, रहमत और बरकत हो
            </p>
          </div>
        </motion.div>
      </div>

      <div className="px-4 space-y-4">
        {/* Date + Madhab Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-2xl p-4 border border-border shadow-islamic"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground font-body mb-1">
                आज की इस्लामी तारीख़
              </p>
              <p className="arabic-text text-sm text-islamic-gold leading-tight">
                {islamicDate}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground font-body mb-1">
                आपका मसलक
              </p>
              <span className="inline-block bg-islamic-gold/10 border border-islamic-gold/30 text-islamic-gold text-sm font-semibold px-3 py-1 rounded-full font-body">
                {MADHAB_NAMES[madhab] || madhab}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Quick Access Cards */}
        <div>
          <h2 className="text-foreground font-display text-lg font-semibold mb-3 px-1">
            🌟 फ़ौरी रसाई
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {CARDS.map((card, i) => (
              <motion.button
                key={card.tab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.08 }}
                data-ocid={`home.${card.tab}.card`}
                onClick={() => onNavigate(card.tab)}
                className="bg-card hover:bg-secondary/80 border border-border hover:border-islamic-gold/30 rounded-2xl p-4 text-left transition-all duration-200 active:scale-95 group"
              >
                <div className="text-2xl mb-2">{card.icon}</div>
                <p className="text-foreground font-semibold text-sm font-body group-hover:text-islamic-gold transition-colors">
                  {card.title}
                </p>
                <p className="text-muted-foreground text-xs font-body">
                  {card.desc}
                </p>
                <p
                  className="arabic-text text-xs text-islamic-gold/60 mt-1 leading-tight"
                  style={{ fontSize: "11px" }}
                >
                  {card.arabic}
                </p>
              </motion.button>
            ))}

            {/* Bismillah card full width */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="col-span-2 bg-gradient-to-br from-islamic-green-mid to-card rounded-2xl p-5 border border-islamic-gold/20 text-center"
            >
              <p
                className="arabic-text text-2xl text-islamic-gold mb-1"
                style={{ fontFamily: "serif" }}
              >
                بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ
              </p>
              <p className="text-muted-foreground text-xs font-body">
                अल्लाह के नाम से शुरू जो बड़ा मेहरबान, निहायत रहम वाला है
              </p>
            </motion.div>
          </div>
        </div>

        {/* Hadith of the day */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="bg-card rounded-2xl p-4 border border-border"
        >
          <p className="text-xs text-islamic-gold font-semibold font-body mb-2">
            📜 हदीस का सबक़
          </p>
          <p
            className="arabic-text text-base text-foreground leading-relaxed"
            style={{ fontSize: "16px" }}
          >
            طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ
          </p>
          <p className="text-muted-foreground text-xs mt-2 font-body">
            इल्म की तलब हर मुसलमान पर फ़र्ज़ है। — (इब्न माजा)
          </p>
        </motion.div>

        {/* Footer */}
        <p className="text-center text-muted-foreground text-xs py-4 font-body">
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-islamic-gold/70 hover:text-islamic-gold transition-colors"
          >
            Built with love using caffeine.ai
          </a>
        </p>
      </div>
    </div>
  );
}
