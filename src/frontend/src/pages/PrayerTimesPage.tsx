import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

interface PrayerTime {
  name: string;
  hindi: string;
  urdu: string;
  time: string;
  icon: string;
}

interface PrayerTimesPageProps {
  madhab: string;
}

const MADHAB_METHODS: Record<string, number> = {
  hanafi: 1,
  shafii: 4,
  maliki: 3,
  hanbali: 4,
};

const PRAYER_NAMES = [
  { key: "Fajr", hindi: "फज्र", urdu: "فجر", icon: "🌙" },
  { key: "Dhuhr", hindi: "ज़ुहर", urdu: "ظہر", icon: "☀️" },
  { key: "Asr", hindi: "अस्र", urdu: "عصر", icon: "🌤️" },
  { key: "Maghrib", hindi: "मग़रिब", urdu: "مغرب", icon: "🌅" },
  { key: "Isha", hindi: "इशा", urdu: "عشاء", icon: "🌙" },
];

function getNextPrayer(prayers: PrayerTime[]): {
  prayer: PrayerTime | null;
  countdown: string;
} {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  for (const prayer of prayers) {
    if (!prayer.time) continue;
    const [h, m] = prayer.time.split(":").map(Number);
    const prayerMinutes = h * 60 + m;
    if (prayerMinutes > currentMinutes) {
      const diff = prayerMinutes - currentMinutes;
      const hours = Math.floor(diff / 60);
      const mins = diff % 60;
      return {
        prayer,
        countdown: hours > 0 ? `${hours}h ${mins}m` : `${mins} मिनट`,
      };
    }
  }
  if (prayers.length > 0) {
    return { prayer: prayers[0], countdown: "कल" };
  }
  return { prayer: null, countdown: "" };
}

function formatTime(time: string): string {
  if (!time) return "--:--";
  const [h, m] = time.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 || 12;
  return `${hour12}:${m.toString().padStart(2, "0")} ${ampm}`;
}

export default function PrayerTimesPage({ madhab }: PrayerTimesPageProps) {
  const [prayers, setPrayers] = useState<PrayerTime[]>([]);
  const [location, setLocation] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [manualCity, setManualCity] = useState("");
  const [showManual, setShowManual] = useState(false);
  const [nextInfo, setNextInfo] = useState<{
    prayer: PrayerTime | null;
    countdown: string;
  }>({ prayer: null, countdown: "" });

  const fetchByCoords = useCallback(
    async (lat: number, lon: number, cityName?: string) => {
      setLoading(true);
      setError("");
      try {
        const method = MADHAB_METHODS[madhab] || 1;
        const res = await fetch(
          `https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lon}&method=${method}`,
        );
        const data = await res.json();
        if (data.status === "OK") {
          const timings = data.data.timings;
          const prayerList: PrayerTime[] = PRAYER_NAMES.map((p) => ({
            name: p.key,
            hindi: p.hindi,
            urdu: p.urdu,
            time: timings[p.key] || "",
            icon: p.icon,
          }));
          setPrayers(prayerList);
          setNextInfo(getNextPrayer(prayerList));
          if (cityName) {
            setLocation(cityName);
          } else {
            const meta = data.data.meta;
            setLocation(
              `${meta.latitude?.toFixed(2)}°N, ${meta.longitude?.toFixed(2)}°E`,
            );
          }
        } else {
          setError("نماز کے اوقات لوڈ نہیں ہو سکے");
        }
      } catch {
        setError("इंटरनेट कनेक्शन चेक करें");
      } finally {
        setLoading(false);
      }
    },
    [madhab],
  );

  const requestLocation = useCallback(() => {
    setLoading(true);
    setError("");
    if (!navigator.geolocation) {
      setError("लोकेशन सपोर्ट नहीं है");
      setLoading(false);
      setShowManual(true);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        fetchByCoords(pos.coords.latitude, pos.coords.longitude);
      },
      () => {
        setLoading(false);
        setError("लोकेशन की अनुमति नहीं मिली");
        setShowManual(true);
      },
    );
  }, [fetchByCoords]);

  useEffect(() => {
    requestLocation();
  }, [requestLocation]);

  const handleManualSearch = async () => {
    if (!manualCity.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(manualCity)}&country=&method=${MADHAB_METHODS[madhab] || 1}`,
      );
      const data = await res.json();
      if (data.status === "OK") {
        const timings = data.data.timings;
        const prayerList: PrayerTime[] = PRAYER_NAMES.map((p) => ({
          name: p.key,
          hindi: p.hindi,
          urdu: p.urdu,
          time: timings[p.key] || "",
          icon: p.icon,
        }));
        setPrayers(prayerList);
        setNextInfo(getNextPrayer(prayerList));
        setLocation(manualCity);
        setShowManual(false);
      } else {
        setError("शहर नहीं मिला, दोबारा कोशिश करें");
      }
    } catch {
      setError("इंटरनेट कनेक्शन चेक करें");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pb-24 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-b from-islamic-green-mid to-background px-5 pt-12 pb-6">
        <div className="absolute inset-0 islamic-pattern-overlay opacity-20 pointer-events-none" />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="font-display text-2xl font-bold gold-text mb-1">
            🕌 نماز کے اوقات
          </h1>
          <p className="text-muted-foreground text-sm font-body">नमाज़ के वक़्त</p>
          {location && (
            <p className="text-islamic-gold/80 text-xs mt-1 font-body">
              📍 {location}
            </p>
          )}
        </motion.div>
      </div>

      <div className="px-4 space-y-4">
        {/* Next Prayer Countdown */}
        {nextInfo.prayer && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-islamic-green-mid/50 to-card rounded-2xl p-4 border border-islamic-gold/30 shadow-gold text-center"
          >
            <p className="text-xs text-muted-foreground font-body mb-1">
              اگلی نماز
            </p>
            <p className="text-islamic-gold font-display text-xl font-bold">
              {nextInfo.prayer.icon} {nextInfo.prayer.hindi}
            </p>
            <p className="text-foreground/70 text-sm font-body mt-1">
              {nextInfo.countdown} میں — {nextInfo.countdown} में
            </p>
          </motion.div>
        )}

        {/* Loading */}
        {loading && (
          <div
            data-ocid="prayer.loading_state"
            className="flex flex-col items-center justify-center py-10 gap-3"
          >
            <div className="w-12 h-12 border-4 border-islamic-gold/30 border-t-islamic-gold rounded-full animate-spin" />
            <p className="text-muted-foreground text-sm font-body">
              لوڈ ہو رہا ہے...
            </p>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <motion.div
            data-ocid="prayer.error_state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-destructive/10 border border-destructive/30 rounded-xl p-4 text-center"
          >
            <p className="text-destructive text-sm font-body mb-3">{error}</p>
            <Button
              data-ocid="prayer.retry.button"
              onClick={requestLocation}
              variant="outline"
              size="sm"
              className="border-destructive/40 text-destructive hover:bg-destructive/10"
            >
              دوبارہ کوشش — दोबारा कोशिश
            </Button>
          </motion.div>
        )}

        {/* Manual Search */}
        {showManual && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card rounded-2xl p-4 border border-border"
          >
            <p className="text-sm text-muted-foreground font-body mb-3">
              شہر کا نام درج کریں — शहर का नाम लिखें
            </p>
            <div className="flex gap-2">
              <Input
                data-ocid="prayer.city.input"
                value={manualCity}
                onChange={(e) => setManualCity(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleManualSearch()}
                placeholder="Delhi, Mumbai, London..."
                className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
              />
              <Button
                data-ocid="prayer.city.submit_button"
                onClick={handleManualSearch}
                className="bg-islamic-gold text-islamic-green-dark hover:bg-islamic-gold-bright shrink-0"
              >
                🔍
              </Button>
            </div>
          </motion.div>
        )}

        {/* Prayer Cards */}
        {!loading && prayers.length > 0 && (
          <div className="space-y-3">
            {prayers.map((prayer, i) => {
              const now = new Date();
              const currentMinutes = now.getHours() * 60 + now.getMinutes();
              const [ph, pm] = prayer.time
                ? prayer.time.split(":").map(Number)
                : [0, 0];
              const prayerMinutes = ph * 60 + pm;
              const isNext = nextInfo.prayer?.name === prayer.name;
              const isPast = prayerMinutes <= currentMinutes && !isNext;

              return (
                <motion.div
                  key={prayer.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  data-ocid={`prayer.${prayer.name.toLowerCase()}.card`}
                  className={`rounded-2xl p-4 border transition-all duration-300 ${
                    isNext
                      ? "prayer-active shadow-gold"
                      : "bg-card border-border"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-2xl ${isPast ? "opacity-50" : ""}`}
                      >
                        {prayer.icon}
                      </span>
                      <div>
                        <p
                          className={`font-display font-semibold ${isNext ? "text-islamic-gold" : isPast ? "text-muted-foreground" : "text-foreground"}`}
                        >
                          {prayer.hindi}
                        </p>
                        <p
                          className="arabic-text text-xs text-muted-foreground leading-tight"
                          style={{ fontSize: "12px" }}
                        >
                          {prayer.urdu}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p
                        className={`font-display text-xl font-bold ${isNext ? "text-islamic-gold" : isPast ? "text-muted-foreground" : "text-foreground"}`}
                      >
                        {formatTime(prayer.time)}
                      </p>
                      {isNext && (
                        <span className="text-xs bg-islamic-gold/20 text-islamic-gold px-2 py-0.5 rounded-full font-body">
                          अगली नमाज़
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Change Location Button */}
        {!loading && (
          <Button
            data-ocid="prayer.location.button"
            onClick={() => setShowManual(!showManual)}
            variant="outline"
            className="w-full border-border hover:border-islamic-gold/40 text-muted-foreground hover:text-islamic-gold font-body"
          >
            📍 شہر تبدیل کریں — शहर बदलें
          </Button>
        )}
      </div>
    </div>
  );
}
