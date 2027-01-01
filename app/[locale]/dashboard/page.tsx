"use client";
import { ConnectWearableButton } from "@/components/ConnectWearableButton";
import {
  generateGeminiPlan,
  evaluateFocusLevelAction,
  generateRealtimeTipAction,
} from '@/app/actions/gemini';
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter, useParams } from "next/navigation";
import {
  Heart,
  ShoppingBag,
  Shield,
  Swords,
  Rocket,
  Flame,
  Sparkles,
  Crown,
} from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const params = useParams();
  const locale = (params?.locale as string) || "tr";
  const isTr = locale === "tr";

  const t = {
    overview: isTr ? "Genel Bakış" : "Overview",
    habits: isTr ? "Alışkanlıklar & AI Planlama" : "Habits & AI Schedule",
    analytics: isTr ? "Biyometri & HRV Analizi" : "Biometrics & HRV",
    group: isTr ? "Sosyal Grup (10 Kişi)" : "Social Party (10 People)",
    settings: isTr ? "Ayarlar & Tercihler" : "Settings & Preferences",
    welcome: isTr ? "Hoş geldin" : "Welcome",
    subTitle: isTr ? "bugün ritmini koruma zamanı." : "time to keep your rhythm today.",
    logOut: isTr ? "Çıkış Yap" : "Log Out",
    annual: isTr ? "Yıllık" : "Annual",
    monthly: isTr ? "Aylık" : "Monthly",
    save20: isTr ? "%20 Tasarruf Et" : "Save 20%",
    activePlan: isTr ? "Mevcut Plan" : "Active Plan",
    upgrade: isTr ? "Aboneliği Yönet / Yükselt" : "Manage / Upgrade Subscription",
    completedRoutines: isTr ? "Tamamlanan Rutinler" : "Completed Routines",
    focusLevelText: isTr ? "Zihinsel Odak Seviyesi (AI Belirlenir)" : "Mental Focus Level (AI Evaluated)",
    addHabitTitle: isTr ? "Yapay Zeka ile Otomatik Görev Ekle" : "Add Task Auto-Scheduled by AI",
    addHabitBtn: isTr ? "Yapay Zeka Akıllı Analiz Et ve Ekle" : "Add with AI Intelligent Scheduler",
    addingAl: isTr ? "AI Görevi Yorumluyor, Kategori & Seviye Belirliyor..." : "AI Analyzing Task, Category & Difficulty...",
    taskTitlePlaceholder: isTr ? "Görev Adı (Max 50 Karakter)" : "Task Title (Max 50 Chars)",
    groupTitle: isTr ? "10 Kişilik Odak Grubu Takibi" : "Social Party Focus Rooms & Live Sync",
    groupSub: isTr ? "Arkadaş grubunun gün içindeki canlı durumunu, odak seviyelerini ve rutinlerini incele." : "Track your friend group's live focus status, HRV, and active routines.",
    lockedTitle: isTr ? "Bu Özellik Plus Üyeliğe Özeldir" : "Feature Locked to Plus Members",
    lockedSub: isTr ? "Canlı grup odalarını ve arkadaşınızın anlık odak durumunu görmek için Plus planına yükseltin." : "Upgrade to Plus membership to view live focus rooms and real-time group sync.",
    getPlus: isTr ? "Plus Üyeliğe Geç" : "Upgrade to Plus",
    sec1Title: isTr ? "01 Biyometrik & Sağlık Senkronizasyonu" : "01 Biometric & Health Sync",
    appleHealth: isTr ? "Apple Health / Google Fit Entegrasyonu" : "Apple Health / Google Fit Integration",
    appleHealthSub: isTr ? "Aktif Sağlık verisi senkronize ediliyor" : "Active Health sync enabled",
    autoFocus: isTr ? "Otomatik Odak Modu Senkronizasyonu" : "Auto Focus Mode Sync",
    autoFocusSub: isTr ? "Rahatsız Etmeyin modunu odak saatleriyle eşitle" : "Sync Do Not Disturb with focus windows",
    sec2Title: isTr ? "02 Sirkadiyen Ritim & Rutin Tercihleri" : "02 Circadian & Routine Preferences",
    sleepTargetTitle: isTr ? "Hedef Uyku Süresi" : "Sleep Target Hours",
    caffeineTitle: isTr ? "Kafein Kesme Limiti (Uykudan Önce)" : "Caffeine Cutoff Buffer",
    hoursBeforeSleep: isTr ? "Saat Öncesi" : "Hours before sleep",
    timezoneTitle: isTr ? "Zaman Dilimi (Timezone)" : "Timezone",
    aiVoiceTitle: isTr ? "Sesli Günlük AI Sabah Özeti" : "AI Daily Voice Morning Briefing",
    aiVoiceSub: isTr ? "08:00 Günün planı sesli senkronize edilir" : "8:00 AM Your day, in sync",
    sec3Title: isTr ? "03 Hesap & Güvenlik" : "03 Account & Security",
    linkedAccounts: isTr ? "Bağlı Hesaplar" : "Linked accounts",
    connectedAs: isTr ? "Google bağlantısı:" : "Google: connected as",
    demoSession: isTr ? "Aktif oturum Supabase Auth ile korunuyor" : "Active session secured with Supabase Auth",
    notifications: isTr ? "Bildirim Tercihleri" : "Notifications",
    privacy: isTr ? "Gizlilik & Güvenlik" : "Privacy & Security",
    helpSupport: isTr ? "Yardım & Destek" : "Help & Support",
    membershipHeader: isTr ? "ABONELİK PAKETLERİNİZ" : "YOUR MEMBERSHIP",
    proTitle: "PRO",
    plusTitle: "PLUS",
    mostPopular: isTr ? "EN POPÜLER" : "★ MOST POPULAR",
    perMonth: isTr ? "/ ay" : "/ month",
    billedAnnuallyPro: isTr ? "Yıllık faturalandırılır ($48/yıl)" : "Billed annually ($48/year)",
    billedAnnuallyPlus: isTr ? "Yıllık faturalandırılır ($76.8/yıl)" : "Billed annually ($76.8/year)",
    proHeader: isTr ? "→ Basic paketteki her şey, ayrıca:" : "→ Everything in Basic, plus:",
    plusHeader: isTr ? "→ Pro paketteki her şey, ayrıca:" : "→ Everything in Pro, plus:",
    trialBtn: isTr ? "7 Günlük Ücretsiz Denemeyi Başlat" : "Start 7-Day Free Trial",
    getPlusBtn: isTr ? "Plus Üyeliği Al" : "Get Plus Membership",
    proF1: isTr ? "Günlük 10 adede kadar otomatik zamanlanmış etkinlik" : "Up to 10 auto-scheduled daily events",
    proF2: isTr ? "Otomatik Odak Modu Bildirimi (Uygulama İçi)" : "Auto Focus Mode Sync (In-App)",
    proF3: isTr ? "Günlük AI Sesli Sabah Özeti" : "Daily AI Voice Morning Briefing",
    proF4: isTr ? "Tükenmişlik Erken Uyarı Sistemi (3 günlük HRV)" : "Burnout Early Warning System (3-day HRV)",
    proF5: isTr ? "Günlük AI Odak İpuçları & Görev Analizi" : "Daily AI Focus Tips & Task Analysis",
    proF6: isTr ? "Çoklu cihaz eşitleme (2+ cihaz)" : "Multi-device sync (2+ devices)",
    plusF1: isTr ? "Günlük 25 etkinliğe kadar / sınırsız güç görevleri" : "Up to 25 daily events / unlimited power tasks",
    plusF2: isTr ? "Bio-Sync Partner Eşleşmesi (Yakında)" : "Bio-Sync Partner Matching (Coming Soon)",
    plusF3: isTr ? "Sosyal Grup Odak Odaları & Canlı Rutin Eşitleme" : "Social Party Focus Rooms & Live Routine Sync",
    plusF4: isTr ? "Öncelikli Sesli AI Danışmanı (Yakında)" : "Priority Voice Chat AI Consultant (Coming Soon)",
    plusF5: isTr ? "Dışa aktarılabilir HRV & Sağlık PDF Raporları" : "Exportable HRV & Health PDF Reports",
  };

  const formatCategory = (cat: string) => {
    if (isTr) return cat;
    if (cat === "Verimlilik") return "Productivity";
    if (cat === "Spor") return "Sports";
    if (cat === "Sağlık") return "Health";
    return cat;
  };

  const timezoneOptions = [
    { value: "Europe/Istanbul", label: isTr ? "İstanbul, Türkiye" : "Istanbul, Turkey" },
    { value: "Europe/Berlin", label: isTr ? "Berlin, Almanya" : "Berlin, Germany" },
    { value: "Europe/London", label: isTr ? "Londra, İngiltere" : "London, UK" },
    { value: "Europe/Paris", label: isTr ? "Paris, Fransa" : "Paris, France" },
    { value: "America/New_York", label: isTr ? "New York, ABD" : "New York, USA" },
    { value: "America/Los_Angeles", label: isTr ? "Los Angeles, ABD" : "Los Angeles, USA" },
    { value: "Asia/Tokyo", label: isTr ? "Tokyo, Japonya" : "Tokyo, Japan" },
    { value: "Asia/Dubai", label: isTr ? "Dubai, BAE" : "Dubai, UAE" },
    { value: "Asia/Singapore", label: isTr ? "Singapur" : "Singapore" },
    { value: "Australia/Sydney", label: isTr ? "Sidney, Avustralya" : "Sydney, Australia" },
  ];

  const formatTzLabel = (tz: string) =>
    timezoneOptions.find((item) => item.value === tz)?.label ||
    tz.split("/").pop()?.replace(/_/g, " ") ||
    tz;

  const sleepOptions = [
    "5.0 Hours", "5.5 Hours", "6.0 Hours", "6.5 Hours", "7.0 Hours",
    "7.5 Hours", "8.0 Hours", "8.5 Hours", "9.0 Hours", "9.5 Hours", "10.0 Hours",
  ];

  const caffeineOptions = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10];

  const daysOfWeek = [
    { id: "Pzt", label: isTr ? "Pazartesi" : "Monday", short: isTr ? "Pzt" : "Mon" },
    { id: "Sal", label: isTr ? "Salı" : "Tuesday", short: isTr ? "Sal" : "Tue" },
    { id: "Çar", label: isTr ? "Çarşamba" : "Wednesday", short: isTr ? "Çar" : "Wed" },
    { id: "Per", label: isTr ? "Perşembe" : "Thursday", short: isTr ? "Per" : "Thu" },
    { id: "Cum", label: isTr ? "Cuma" : "Friday", short: isTr ? "Cum" : "Fri" },
    { id: "Cmt", label: isTr ? "Cumartesi" : "Saturday", short: isTr ? "Cmt" : "Sat" },
    { id: "Paz", label: isTr ? "Pazar" : "Sunday", short: isTr ? "Paz" : "Sun" },
  ];

  const [currentDateTime, setCurrentDateTime] = useState<string>("");
  const [selectedDay, setSelectedDay] = useState<string>("Pzt");
  const selectedDayShort = daysOfWeek.find((d) => d.id === selectedDay)?.short || selectedDay;

  const [userName, setUserName] = useState<string>("Kullanıcı");
  const [userEmail, setUserEmail] = useState<string>("");
  const [userPlan, setUserPlan] = useState<string>("free");
  const [userGoal, setUserGoal] = useState<string>("");
  const [userAvatar, setUserAvatar] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [updateMsg, setUpdateMsg] = useState<string>("");
  const [isAnnual, setIsAnnual] = useState<boolean>(false);

  const [isNavOpen, setIsNavOpen] = useState<boolean>(false);

  const [healthSync, setHealthSync] = useState<boolean>(true);
  const [autoFocusSync, setAutoFocusSync] = useState<boolean>(true);
  const [aiVoiceBriefing, setAiVoiceBriefing] = useState<boolean>(true);
  const [sleepTarget, setSleepTarget] = useState<string>("8.0 Hours");
  const [caffeineBuffer, setCaffeineBuffer] = useState<string>("8.0 Hours before sleep");
  const [timezone, setTimezone] = useState<string>("Europe/Istanbul");
  const [wearableDevice, setWearableDevice] = useState<string>("No wearable");
  const [manualEnergy, setManualEnergy] = useState<number | null>(null);
  const [manualEnergySaved, setManualEnergySaved] = useState<boolean>(false);
  const [settingsSaved, setSettingsSaved] = useState<boolean>(false);
  const [openSettingPanel, setOpenSettingPanel] = useState<"notifications" | "privacy" | "support" | null>(null);
  const [openDropdown, setOpenDropdown] = useState<"sleep" | "caffeine" | "timezone" | null>(null);
  const [isCircadianOpen, setIsCircadianOpen] = useState<boolean>(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState<boolean>(false);
  const [showDowngradeModal, setShowDowngradeModal] = useState<boolean>(false);
  const [downgradeReason, setDowngradeReason] = useState<string>("");
  const [downgradeNote, setDowngradeNote] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"overview" | "habits" | "analytics" | "group" | "settings">("overview");

  // Madde 13: Günlük Giriş Ödülü & Ritim Puanı State'leri
  const [ritimPoints, setRitimPoints] = useState<number>(0);
  const [dailyRpEarned, setDailyRpEarned] = useState<number>(0);
  const [loginStreak, setLoginStreak] = useState<number>(0);
  const [canClaimDaily, setCanClaimDaily] = useState<boolean>(false);
  const [dailyRewardAmount, setDailyRewardAmount] = useState<number>(5);
  const [showDailyModal, setShowDailyModal] = useState<boolean>(false);

  // Bildirim izni iste (ilk yüklemede)
  useEffect(() => {
    if (typeof window !== "undefined" && "Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().catch(() => {});
    }
  }, []);

  const sendAppNotification = (title: string, body: string) => {
    setUpdateMsg(`${title}: ${body}`);
    setTimeout(() => setUpdateMsg(""), 6000);

    if (typeof window !== "undefined" && "Notification" in window && Notification.permission === "granted") {
      try {
        new Notification(title, { body });
      } catch (err) {
        console.error("Bildirim gönderme hatası:", err);
      }
    }
  };

  // Madde 14 & 15: Avatar Mağazası (Özel Vektör İkon + Gradyan Çerçeve + Rozet Mührü)
  const avatarShopItems = [
    { id: "cyber_wolf", name: isTr ? "Siber Kurt" : "Cyber Wolf", Icon: Shield, price: 50, color: "from-cyan-500 to-blue-600", ring: "ring-cyan-400 shadow-cyan-500/40", badgeBg: "bg-cyan-500" },
    { id: "focus_samurai", name: isTr ? "Odak Samurayı" : "Focus Samurai", Icon: Swords, price: 100, color: "from-indigo-500 to-purple-600", ring: "ring-purple-400 shadow-purple-500/40", badgeBg: "bg-purple-600" },
    { id: "cosmic_astro", name: isTr ? "Kozmik Astronot" : "Cosmic Astronaut", Icon: Rocket, price: 150, color: "from-emerald-500 to-teal-600", ring: "ring-emerald-400 shadow-emerald-500/40", badgeBg: "bg-emerald-500" },
    { id: "golden_phoenix", name: isTr ? "Altın Anka" : "Golden Phoenix", Icon: Flame, price: 250, color: "from-amber-400 to-orange-600", ring: "ring-amber-400 shadow-amber-500/50", badgeBg: "bg-amber-500" },
    { id: "zen_dragon", name: isTr ? "Zen Ejderhası" : "Zen Dragon", Icon: Sparkles, price: 400, color: "from-rose-500 to-purple-700", ring: "ring-rose-400 shadow-rose-500/50", badgeBg: "bg-rose-500" },
    { id: "omni_crown", name: isTr ? "Akeon Tacı" : "Akeon Crown", Icon: Crown, price: 600, color: "from-yellow-400 to-amber-600", ring: "ring-yellow-300 shadow-yellow-400/60", badgeBg: "bg-yellow-400" },
  ];

  const [ownedAvatars, setOwnedAvatars] = useState<string[]>([]);
  const [equippedAvatar, setEquippedAvatar] = useState<string>("");
  const [showShopModal, setShowShopModal] = useState<boolean>(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      try {
        const formatted = now.toLocaleDateString(isTr ? "tr-TR" : "en-US", {
          weekday: "short",
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: timezone,
        });
        setCurrentDateTime(formatted);
      } catch {
        const formatted = now.toLocaleDateString(isTr ? "tr-TR" : "en-US", {
          weekday: "short",
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        });
        setCurrentDateTime(formatted);
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    const now = new Date();
    const dayMap = [6, 0, 1, 2, 3, 4, 5];
    const currentDayIndex = dayMap[now.getDay()];
    if (daysOfWeek[currentDayIndex]) {
      setSelectedDay(daysOfWeek[currentDayIndex].id);
    }

    return () => clearInterval(interval);
  }, [isTr, timezone]);

  // Paddle.js v2 script yükleyici
  useEffect(() => {
    if (typeof window === "undefined") return;
    if ((window as any).Paddle) return;

    const script = document.createElement("script");
    script.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
    script.async = true;
    script.onload = () => {
      const Paddle = (window as any).Paddle;
      if (Paddle) {
        if (process.env.NEXT_PUBLIC_PADDLE_ENV === "sandbox") {
          Paddle.Environment.set("sandbox");
        }
        Paddle.Initialize({
          token: process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN || "",
          eventCallback: (event: any) => {
            if (event.name === "checkout.completed") {
              setTimeout(async () => {
                await supabase.auth.refreshSession();
                const { data: { user } } = await supabase.auth.getUser();
                if (user?.user_metadata?.plan) {
                  setUserPlan(user.user_metadata.plan);
                  localStorage.setItem("omni_user_plan", user.user_metadata.plan);
                  setShowUpgradeModal(false);
                  setUpdateMsg(
                    isTr
                      ? `Planınız ${user.user_metadata.plan.toUpperCase()} olarak güncellendi!`
                      : `Your plan has been updated to ${user.user_metadata.plan.toUpperCase()}!`
                  );
                  setTimeout(() => setUpdateMsg(""), 5000);
                }
              }, 2000);
            }
          },
        });
      }
    };
    document.head.appendChild(script);
  }, [isTr]);

  const [aiEvaluatedFocus, setAiEvaluatedFocus] = useState<number | null>(null);
  const [isAiEvaluating, setIsAiEvaluating] = useState<boolean>(false);
  const [hrvScore, setHrvScore] = useState<number>(68);

  const [btDeviceName, setBtDeviceName] = useState<string>("");
  const [btConnected, setBtConnected] = useState<boolean>(false);
  const [btConnecting, setBtConnecting] = useState<boolean>(false);
  const [btLiveBpm, setBtLiveBpm] = useState<number | null>(null);
  const [btLiveHrv, setBtLiveHrv] = useState<number | null>(null);
  const [btError, setBtError] = useState<string>("");
  const [btDeviceRef, setBtDeviceRef] = useState<any>(null);

  const [hrvHistory, setHrvHistory] = useState<
    { date: string; label: string; bpm: number; hrvMs: number | null; count: number }[]
  >([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = JSON.parse(localStorage.getItem("omni_hrv_history") || "[]");
      if (Array.isArray(saved)) setHrvHistory(saved);
    } catch (err) {
      console.error("HRV geçmişi yükleme hatası:", err);
    }
  }, []);

  useEffect(() => {
    if (!btConnected || !btLiveBpm) return;
    const todayKey = new Date().toISOString().slice(0, 10);
    const dayLabel = new Date().toLocaleDateString(isTr ? "tr-TR" : "en-US", {
      weekday: "short",
    });

    setHrvHistory((prev) => {
      const existingIndex = prev.findIndex((item) => item.date === todayKey);
      let next = [...prev];

      if (existingIndex >= 0) {
        const cur = next[existingIndex];
        const newCount = cur.count + 1;
        const avgBpm = Math.round((cur.bpm * cur.count + btLiveBpm) / newCount);
        const avgHrv =
          btLiveHrv != null
            ? Math.round(
                ((cur.hrvMs ?? btLiveHrv) * cur.count + btLiveHrv) / newCount
              )
            : cur.hrvMs;

        next[existingIndex] = {
          ...cur,
          bpm: avgBpm,
          hrvMs: avgHrv,
          count: newCount,
        };
      } else {
        next.push({
          date: todayKey,
          label: dayLabel,
          bpm: btLiveBpm,
          hrvMs: btLiveHrv ?? null,
          count: 1,
        });
        if (next.length > 7) next = next.slice(next.length - 7);
      }

      if (typeof window !== "undefined") {
        localStorage.setItem("omni_hrv_history", JSON.stringify(next));
      }
      return next;
    });
  }, [btConnected, btLiveBpm, btLiveHrv, isTr]);

  const handleConnectBluetooth = async () => {
    setBtError("");
    setBtConnecting(true);

    try {
      const { Capacitor } = await import("@capacitor/core");

      if (!Capacitor.isNativePlatform()) {
        const hasDevice = wearableDevice && wearableDevice !== "No wearable";
        setBtError(
          hasDevice
            ? isTr
              ? `${wearableDevice} — Health Connect uyumlu. Canlı veriler Android uygulamasında otomatik senkronize edilir.`
              : `${wearableDevice} — Health Connect compatible. Live data syncs automatically on the Android app.`
            : isTr
              ? "Saat bağlantısı Android üzerinde Health Connect ile otomatik yönetilir. Ayarlardan saatinizi seçebilirsiniz."
              : "Wearable connection is managed automatically via Health Connect on Android. Select your device in Settings."
        );
        return;
      }

      const { Health } = await import("@capgo/capacitor-health");
      const available = await Health.isAvailable();

      if (!available?.available) {
        setBtError(
          isTr
            ? "Bu cihazda Health Connect yüklü veya aktif değil. Google Play Store'dan yükleyebilirsiniz."
            : "Health Connect is not available on this device. You can install it from Google Play Store."
        );
        setBtConnected(false);
        return;
      }

      const activeDevice =
        wearableDevice && wearableDevice !== "No wearable"
          ? wearableDevice
          : isTr
            ? "Health Connect Saati"
            : "Health Connect Wearable";

      setBtDeviceName(activeDevice);
      setBtConnected(true);
      setBtError(
        isTr
          ? `${activeDevice} Health Connect ile uyumlu ve aktif. Veriler arka planda otomatik senkronize ediliyor.`
          : `${activeDevice} is compatible with Health Connect and active. Data syncs automatically in the background.`
      );
    } catch (err) {
      setBtError(
        isTr
          ? "Health Connect durumu kontrol edilemedi. Lütfen uygulama izinlerini kontrol edin."
          : "Could not check Health Connect status. Please verify app permissions."
      );
    } finally {
      setBtConnecting(false);
    }
  };

  const handleDisconnectBluetooth = () => {
    try {
      if (btDeviceRef?.gatt?.connected) {
        btDeviceRef.gatt.disconnect();
      }
    } catch (err) {
      console.error("Bluetooth disconnect error:", err);
    }
    setBtConnected(false);
    setBtLiveBpm(null);
    setBtLiveHrv(null);
    setBtDeviceName("");
    setBtDeviceRef(null);
  };

  useEffect(() => {
    let isMounted = true;

    const syncHealthConnect = async () => {
      try {
        const { Capacitor } = await import("@capacitor/core");
        if (!Capacitor.isNativePlatform()) return;

        const { Health } = await import("@capgo/capacitor-health");
        const available = await Health.isAvailable();
        if (!available?.available) return;

        const endDate = new Date();
        const startDate = new Date(endDate.getTime() - 24 * 60 * 60 * 1000);

        const hrRes: any = await Health.readSamples({
          dataType: "heartRate",
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
          limit: 5,
        });

        const hrSamples = hrRes?.samples || hrRes?.data || [];
        if (isMounted && hrSamples.length > 0) {
          const latestHr = hrSamples[hrSamples.length - 1];
          const bpmVal = Math.round(Number(latestHr?.value ?? latestHr?.bpm ?? 0));
          if (bpmVal > 30 && bpmVal < 220) {
            setBtLiveBpm(bpmVal);
            setHrvScore(bpmVal);
            setBtConnected(true);
            setBtDeviceName("Health Connect");
          }
        }

        const hrvRes: any = await Health.readSamples({
          dataType: "heartRateVariability",
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
          limit: 5,
        });

        const hrvSamples = hrvRes?.samples || hrvRes?.data || [];
        if (isMounted && hrvSamples.length > 0) {
          const latestHrv = hrvSamples[hrvSamples.length - 1];
          const hrvVal = Math.round(Number(latestHrv?.value ?? 0));
          if (hrvVal > 0) {
            setBtLiveHrv(hrvVal);
          }
        }
      } catch (err) {
        console.log("Health Connect auto-sync atlandı:", err);
      }
    };

    syncHealthConnect();

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        syncHealthConnect();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      isMounted = false;
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const [realtimeAiTip, setRealtimeAiTip] = useState<string>("");
  const [isSpeakingBriefing, setIsSpeakingBriefing] = useState<boolean>(false);
  const [isTipLoading, setIsTipLoading] = useState<boolean>(false);

  const [editingHabit, setEditingHabit] = useState<any | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editStart, setEditStart] = useState("08:00");
  const [editEnd, setEditEnd] = useState("09:00");

  // Odak Zamanlayıcı (Timer) State'leri
  const [activeTimerHabit, setActiveTimerHabit] = useState<any | null>(null);
  const [timerRemainingSec, setTimerRemainingSec] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [isTimerMinimized, setIsTimerMinimized] = useState<boolean>(true);

  const syncTimerToCloud = async (payload: any | null) => {
    if (typeof window !== "undefined") {
      if (payload) {
        localStorage.setItem("omni_active_timer", JSON.stringify(payload));
      } else {
        localStorage.removeItem("omni_active_timer");
      }
    }
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.auth.updateUser({
          data: { active_timer: payload },
        });
      }
    } catch (err) {
      console.error("Timer cloud sync hatası:", err);
    }
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const savedRaw = localStorage.getItem("omni_active_timer");
      if (!savedRaw) return;
      const saved = JSON.parse(savedRaw);
      if (!saved?.habit) return;

      setActiveTimerHabit(saved.habit);
      setIsTimerMinimized(true);

      if (saved.isRunning && saved.endTime) {
        const remaining = Math.ceil((saved.endTime - Date.now()) / 1000);
        setTimerRemainingSec(Math.max(0, remaining));
        setIsTimerRunning(true);
      } else {
        setTimerRemainingSec(Math.max(0, Number(saved.remainingSec) || 0));
        setIsTimerRunning(false);
      }
    } catch (err) {
      console.error("Zamanlayıcı geri yükleme hatası:", err);
      localStorage.removeItem("omni_active_timer");
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!activeTimerHabit) {
      localStorage.removeItem("omni_active_timer");
      return;
    }

    const payload = {
      habit: activeTimerHabit,
      isRunning: isTimerRunning,
      isMinimized: isTimerMinimized,
      remainingSec: timerRemainingSec,
      endTime: isTimerRunning ? Date.now() + timerRemainingSec * 1000 : null,
    };

    localStorage.setItem("omni_active_timer", JSON.stringify(payload));
  }, [activeTimerHabit, isTimerRunning, isTimerMinimized, timerRemainingSec]);

  const saveSettings = async (updates: Record<string, any>) => {
    if (typeof window === "undefined") return;
    const current = JSON.parse(localStorage.getItem("omni_user_settings") || "{}");
    const merged = { ...current, ...updates };
    localStorage.setItem("omni_user_settings", JSON.stringify(merged));

    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2000);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.auth.updateUser({ data: { settings: merged } });
      }
    } catch (err) {
      console.error("Ayar kaydetme hatası:", err);
    }
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = JSON.parse(localStorage.getItem("omni_user_settings") || "{}");
      if (typeof saved.healthSync === "boolean") setHealthSync(saved.healthSync);
      if (typeof saved.autoFocusSync === "boolean") setAutoFocusSync(saved.autoFocusSync);
      if (typeof saved.aiVoiceBriefing === "boolean") setAiVoiceBriefing(saved.aiVoiceBriefing);
      if (saved.sleepTarget) setSleepTarget(saved.sleepTarget);
      if (saved.caffeineBuffer) setCaffeineBuffer(saved.caffeineBuffer);
      if (saved.timezone) setTimezone(saved.timezone);
      if (saved.wearableDevice) setWearableDevice(saved.wearableDevice);
    } catch (err) {
      console.error("Ayar yükleme hatası:", err);
    }
  }, []);

  const getPlanLimit = (plan: string) => {
    if (plan === "pro") return 10;
    if (plan === "plus") return 25;
    return 4;
  };

  const getDailyRpLimit = (plan: string) => {
    if (plan === "plus") return 25;
    if (plan === "pro") return 15;
    return 8;
  };

  const parseMin = (tStr: string) => {
    const [hh, mm] = tStr.split(":").map(Number);
    return (hh || 0) * 60 + (mm || 0);
  };

  const formatTimeMinutes = (totalMin: number) => {
    const normalizedMin = ((totalMin % 1440) + 1440) % 1440;
    const h = Math.floor(normalizedMin / 60).toString().padStart(2, "0");
    const m = (normalizedMin % 60).toString().padStart(2, "0");
    return `${h}:${m}`;
  };

  const [habits, setHabits] = useState<any[]>([]);
  const [dailyAddedCount, setDailyAddedCount] = useState<number>(0);
  const [isHabitsLoaded, setIsHabitsLoaded] = useState(false);

  const [newHabitTitle, setNewHabitTitle] = useState("");
  const [aiScheduling, setAiScheduling] = useState<boolean>(false);

  const currentDayHabits = habits.filter((h) => h.day === selectedDay);

  const [isAutoFocusActive, setIsAutoFocusActive] = useState(false);

  // Otomatik başlatma: autoFocusSync kapalı olsa bile zamanı gelen görev kendiliğinden başlar
  useEffect(() => {
    const checkActiveRoutine = () => {
      const now = new Date();
      let tzNow = now;
      try {
        tzNow = new Date(now.toLocaleString("en-US", { timeZone: timezone }));
      } catch {
        tzNow = now;
      }

      const dayMap = [6, 0, 1, 2, 3, 4, 5];
      const todayId = daysOfWeek[dayMap[tzNow.getDay()]]?.id;
      const currentMinutes = tzNow.getHours() * 60 + tzNow.getMinutes();

      const activeHabit = habits.find((h: any) => {
        if (h.completed || h.day !== todayId || !h.suggestedTime) return false;
        const formatted = String(h.suggestedTime).replace(/\./g, ":");
        const match = formatted.match(/(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})/);
        if (!match) return false;

        let startMin = parseMin(match[1]);
        let endMin = parseMin(match[2]);
        if (startMin >= endMin) endMin += 1440;

        return currentMinutes >= startMin && currentMinutes <= endMin;
      });

      setIsAutoFocusActive(Boolean(activeHabit) && autoFocusSync);

      if (
        activeTimerHabit &&
        timerRemainingSec <= 0 &&
        activeTimerHabit.day === todayId &&
        activeTimerHabit.suggestedTime
      ) {
        completeHabitWithReward(activeTimerHabit);
        return;
      }

      if (activeHabit && !activeTimerHabit) {
        const match = String(activeHabit.suggestedTime).replace(/\./g, ":").match(/(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})/);
        if (match) {
          let endMin = parseMin(match[2]);
          const startMin = parseMin(match[1]);
          if (startMin >= endMin) endMin += 1440;
          const remainingSec = Math.max(60, (endMin - currentMinutes) * 60);

          const payload = {
            habit: activeHabit,
            isRunning: true,
            isMinimized: true,
            remainingSec,
            endTime: Date.now() + remainingSec * 1000,
          };

          setTimerRemainingSec(remainingSec);
          setIsTimerMinimized(true);
          setIsTimerRunning(true);
          setActiveTimerHabit(activeHabit);
          syncTimerToCloud(payload);

          sendAppNotification(
            isTr ? "⏱️ Rutin Başladı" : "⏱️ Routine Started",
            isTr
              ? `"${activeHabit.title}" saati geldi, sayaç otomatik başlatıldı.`
              : `"${activeHabit.title}" started automatically.`
          );
        }
      }
    };

    checkActiveRoutine();
    const interval = setInterval(checkActiveRoutine, 60000);
    return () => clearInterval(interval);
  }, [autoFocusSync, habits, activeTimerHabit, timerRemainingSec, timezone]);

  const getBurnoutStatus = () => {
    const validDays = hrvHistory.filter((d) => d.hrvMs != null);
    if (validDays.length < 3) {
      return {
        ready: false,
        level: "calibrating" as const,
        avgHrv: 0,
        trend: 0,
      };
    }

    const last3 = validDays.slice(-3);
    const avgHrv = Math.round(
      last3.reduce((sum, d) => sum + (d.hrvMs || 0), 0) / last3.length
    );
    const trend = (last3[2].hrvMs || 0) - (last3[0].hrvMs || 0);

    const level =
      trend <= -120 || avgHrv < 650
        ? ("high" as const)
        : trend <= -50 || avgHrv < 750
        ? ("medium" as const)
        : ("low" as const);

    return { ready: true, level, avgHrv, trend };
  };

  const burnoutStatus = getBurnoutStatus();

  const sleepHoursNum = parseFloat(sleepTarget) || 8;
  const caffeineHoursNum = parseFloat(caffeineBuffer) || 8;
  const wakeHour = 7;
  const bedTimeMin = ((wakeHour * 60 - sleepHoursNum * 60) % 1440 + 1440) % 1440;
  const caffeineCutoffMin = ((bedTimeMin - caffeineHoursNum * 60) % 1440 + 1440) % 1440;
  const recommendedBedTime = formatTimeMinutes(bedTimeMin);
  const recommendedCaffeineCutoff = formatTimeMinutes(caffeineCutoffMin);

  const handleStopBriefing = async () => {
    try {
      const { Capacitor } = await import("@capacitor/core");
      if (Capacitor.isNativePlatform()) {
        const { TextToSpeech } = await import("@capacitor-community/text-to-speech");
        await TextToSpeech.stop();
      }
    } catch {
      // Sessizce geç
    }

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeakingBriefing(false);
  };

  const handleSpeakBriefing = async () => {
    if (isSpeakingBriefing) {
      await handleStopBriefing();
      return;
    }

    const count = currentDayHabits.length;
    const completed = currentDayHabits.filter((h) => h.completed).length;
    const fullDayLabel = daysOfWeek.find((d) => d.id === selectedDay)?.label || selectedDay;
    const targetLang = isTr ? "tr-TR" : "en-US";

    const formatSpeechTimeEn = (hhmm: string) => {
      const [hStr, mStr] = hhmm.split(":");
      const h = parseInt(hStr, 10);
      const m = parseInt(mStr, 10);
      if (isNaN(h) || isNaN(m)) return hhmm;
      const period = h >= 12 ? "PM" : "AM";
      const hour12 = h % 12 === 0 ? 12 : h % 12;
      return m === 0 ? `${hour12} ${period}` : `${hour12}:${String(m).padStart(2, "0")} ${period}`;
    };

    const text = isTr
      ? `Günaydın ${userName}. Bugün ${fullDayLabel} günü için ${count} rutinin var, ${completed} tanesi tamamlandı. Hedef uyku sürene göre önerilen uyku saatin ${recommendedBedTime}, kafein kesme saatin ${recommendedCaffeineCutoff}.`
      : `Good morning ${userName}. For ${fullDayLabel}, you have ${count} routines, ${completed} completed. Your target bedtime is ${formatSpeechTimeEn(recommendedBedTime)} and caffeine cutoff is ${formatSpeechTimeEn(recommendedCaffeineCutoff)}.`;

    try {
      const { Capacitor } = await import("@capacitor/core");
      if (Capacitor.isNativePlatform()) {
        const { TextToSpeech } = await import("@capacitor-community/text-to-speech");
        setIsSpeakingBriefing(true);
        await TextToSpeech.speak({
          text,
          lang: targetLang,
          rate: 0.96,
          pitch: 1.0,
          volume: 1.0,
          category: "ambient",
        });
        setIsSpeakingBriefing(false);
        return;
      }
    } catch (err: any) {
      setIsSpeakingBriefing(false);
      sendAppNotification(
        isTr ? "Sesli Okuma Hatası" : "Speech Error",
        err?.message || (isTr ? "Eklenti bulunamadı." : "Plugin missing.")
      );
      return;
    }

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();

      const speakWithBestVoice = () => {
        const voices = window.speechSynthesis.getVoices();
        const langVoices = voices.filter(
          (v) =>
            v.lang.toLowerCase() === targetLang.toLowerCase() ||
            v.lang.toLowerCase().startsWith(isTr ? "tr" : "en")
        );

        if (isTr && langVoices.length === 0) {
          setIsSpeakingBriefing(false);
          sendAppNotification(
            "🔇 Türkçe Ses Bulunamadı",
            "Bu tarayıcıda Türkçe ses paketi yüklü değil. Lütfen Chrome/Edge veya Android uygulamasını kullanın."
          );
          return;
        }

        const matchedVoice =
          langVoices.find((v) => /natural|online|neural|wavenet/i.test(v.name)) ||
          langVoices.find((v) => /google/i.test(v.name)) ||
          langVoices.find((v) => /emel|ahmet|samantha|aria|guy|jenny/i.test(v.name)) ||
          langVoices[0];

        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = targetLang;
        if (matchedVoice) {
          utter.voice = matchedVoice;
        }
        utter.rate = isTr ? 0.96 : 0.95;
        utter.pitch = 1.0;

        utter.onstart = () => setIsSpeakingBriefing(true);
        utter.onend = () => setIsSpeakingBriefing(false);
        utter.onerror = () => setIsSpeakingBriefing(false);

        setIsSpeakingBriefing(true);
        window.speechSynthesis.speak(utter);
      };

      if (window.speechSynthesis.getVoices().length === 0) {
        window.speechSynthesis.onvoiceschanged = () => {
          window.speechSynthesis.onvoiceschanged = null;
          speakWithBestVoice();
        };
      } else {
        speakWithBestVoice();
      }
    } else {
      sendAppNotification(
        isTr ? "Desteklenmiyor" : "Not Supported",
        isTr
          ? "Bu tarayıcı sesli okumayı desteklemiyor."
          : "Speech synthesis is not supported in this browser."
      );
    }
  };

  const handleExportHrvPdf = async () => {
    if (userPlan !== "plus") {
      setShowUpgradeModal(true);
      return;
    }

    let dynamicSummary = "";
    if (hrvHistory.length === 0) {
      dynamicSummary = isTr
        ? "Henüz kayıtlı nabız veya HRV ölçümü bulunmuyor. Bluetooth sensör veya saat bağladığınızda ölçümleriniz otomatik olarak analiz edilip bu alanda özetlenecektir."
        : "No heart rate or HRV measurements recorded yet. Connect a Bluetooth sensor or wearable to generate personalized insights here.";
    } else {
      const avgBpm = Math.round(
        hrvHistory.reduce((s, d) => s + d.bpm, 0) / hrvHistory.length
      );
      const minBpm = Math.min(...hrvHistory.map((d) => d.bpm));
      const maxBpm = Math.max(...hrvHistory.map((d) => d.bpm));
      const hrvDays = hrvHistory.filter((d) => d.hrvMs != null);
      const avgHrv =
        hrvDays.length > 0
          ? Math.round(hrvDays.reduce((s, d) => s + (d.hrvMs || 0), 0) / hrvDays.length)
          : null;

      if (isTr) {
        dynamicSummary = `Toplam ${hrvHistory.length} günlük verinize göre ortalama nabzınız ${avgBpm} bpm (en düşük ${minBpm} bpm, en yüksek ${maxBpm} bpm) olarak ölçüldü.`;
        if (avgHrv !== null) {
          dynamicSummary += ` Ortalama RR-Aralığı (HRV) değeriniz ${avgHrv} ms seviyesinde.`;
        }
        if (burnoutStatus.ready) {
          if (burnoutStatus.level === "high") {
            dynamicSummary += ` Son 3 günlük trendinizde belirgin bir düşüş (${burnoutStatus.trend} ms) var; vücudunuz yorgunluk sinyali veriyor. Önümüzdeki 24-48 saat ağır görevleri hafifletip uyku ve dinlenmeye öncelik vermeniz önerilir.`;
          } else if (burnoutStatus.level === "medium") {
            dynamicSummary += ` Son 3 günlük eğilimde hafif bir yorgunluk (${burnoutStatus.trend > 0 ? "+" : ""}${burnoutStatus.trend} ms) gözlemleniyor. Mola aralıklarını koruyup kafein saatine dikkat etmek toparlanmanızı hızlandıracaktır.`;
          } else {
            dynamicSummary += ` Toparlanma dengeniz oldukça iyi ve stabil görünüyor. Mevcut rutin temponuzu ve odak bloklarınızı güvenle sürdürebilirsiniz.`;
          }
        } else {
          dynamicSummary += ` 3 günlük tükenmişlik risk analizinin tamamlanması için ${Math.max(0, 3 - hrvDays.length)} günlük daha HRV ölçümü gerekiyor.`;
        }
      } else {
        dynamicSummary = `Based on ${hrvHistory.length} day(s) of data, your average heart rate is ${avgBpm} bpm (min ${minBpm}, max ${maxBpm}).`;
        if (avgHrv !== null) {
          dynamicSummary += ` Your average RR-Interval (HRV) is ${avgHrv} ms.`;
        }
        if (burnoutStatus.ready) {
          if (burnoutStatus.level === "high") {
            dynamicSummary += ` Your 3-day trend shows a notable drop (${burnoutStatus.trend} ms), indicating elevated fatigue. Prioritize rest and reduce heavy tasks over the next 24-48 hours.`;
          } else if (burnoutStatus.level === "medium") {
            dynamicSummary += ` A mild fatigue trend (${burnoutStatus.trend > 0 ? "+" : ""}${burnoutStatus.trend} ms) was detected. Keep your breaks consistent and protect your sleep.`;
          } else {
            dynamicSummary += ` Your recovery balance looks strong and stable. You can safely maintain your current routine pace.`;
          }
        } else {
          dynamicSummary += ` ${Math.max(0, 3 - hrvDays.length)} more day(s) of HRV data are needed for the full 3-day burnout analysis.`;
        }
      }
    }

    const loadJsPdf = (): Promise<any> =>
      new Promise((resolve, reject) => {
        if ((window as any).jspdf?.jsPDF) return resolve((window as any).jspdf.jsPDF);
        const script = document.createElement("script");
        script.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
        script.onload = () => resolve((window as any).jspdf.jsPDF);
        script.onerror = reject;
        document.head.appendChild(script);
      });

    const safeText = (text: string) =>
      text
        .replace(/ğ/g, "g").replace(/Ğ/g, "G")
        .replace(/ü/g, "u").replace(/Ü/g, "U")
        .replace(/ş/g, "s").replace(/Ş/g, "S")
        .replace(/ı/g, "i").replace(/İ/g, "I")
        .replace(/ö/g, "o").replace(/Ö/g, "O")
        .replace(/ç/g, "c").replace(/Ç/g, "C");

    try {
      const jsPDF = await loadJsPdf();
      const doc = new jsPDF({ unit: "mm", format: "a4" });
      let y = 20;

      doc.setFontSize(18);
      doc.setTextColor(8, 145, 178);
      doc.text(
        safeText(isTr ? "Akeon - HRV & Saglik Raporu" : "Akeon - HRV & Health Report"),
        14,
        y
      );
      y += 8;

      doc.setFontSize(10);
      doc.setTextColor(71, 85, 105);
      doc.text(
        safeText(
          `${isTr ? "Kullanici" : "User"}: ${userName} (${userEmail})  |  ${isTr ? "Tarih" : "Date"}: ${new Date().toLocaleDateString(isTr ? "tr-TR" : "en-US")}`
        ),
        14,
        y
      );
      y += 12;

      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(226, 232, 240);
      doc.rect(14, y - 5, 182, 12, "FD");
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      const burnoutText = burnoutStatus.ready
        ? isTr
          ? `3 Gunluk Tukenmislik Durumu: ${burnoutStatus.level.toUpperCase()} (Ort. RR: ${burnoutStatus.avgHrv} ms, Degisim: ${burnoutStatus.trend} ms)`
          : `3-Day Burnout Status: ${burnoutStatus.level.toUpperCase()} (Avg RR: ${burnoutStatus.avgHrv} ms, Trend: ${burnoutStatus.trend} ms)`
        : isTr
        ? "3 Gunluk Tukenmislik Durumu: Kalibrasyon suruyor (en az 3 gunluk veri gerekli)"
        : "3-Day Burnout Status: Calibrating (at least 3 days of data required)";
      doc.text(safeText(burnoutText), 18, y + 3);
      y += 18;

      doc.setFillColor(241, 245, 249);
      doc.rect(14, y - 5, 182, 9, "F");
      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      doc.text(isTr ? "Tarih" : "Date", 16, y + 1);
      doc.text(isTr ? "Ort. Nabiz" : "Avg. Heart Rate", 80, y + 1);
      doc.text(isTr ? "Ort. RR-Araligi (HRV)" : "Avg. RR-Interval (HRV)", 115, y + 1);
      doc.text(isTr ? "Olcum Sayisi" : "Readings", 165, y + 1);
      y += 10;

      if (hrvHistory.length === 0) {
        doc.setTextColor(100, 116, 139);
        doc.text(
          safeText(isTr ? "Henuz kayitli HRV verisi yok." : "No HRV data recorded yet."),
          16,
          y
        );
        y += 10;
      } else {
        doc.setTextColor(30, 41, 59);
        hrvHistory.forEach((d) => {
          doc.text(safeText(`${d.date} (${d.label})`), 16, y);
          doc.text(`${d.bpm} bpm`, 80, y);
          doc.text(d.hrvMs ? `${d.hrvMs} ms` : "--", 115, y);
          doc.text(String(d.count), 165, y);
          y += 8;
        });
      }

      y += 8;

      doc.setFontSize(11);
      doc.setTextColor(14, 116, 144);
      doc.text(
        safeText(isTr ? "Rapor Ozeti & Degerlendirme" : "Report Summary & Evaluation"),
        14,
        y
      );
      y += 7;

      doc.setFontSize(10);
      doc.setTextColor(30, 41, 59);
      const summaryLines = doc.splitTextToSize(safeText(dynamicSummary), 180);
      doc.text(summaryLines, 14, y);

      const filePrefix = isTr ? "Akeon-HRV-Raporu" : "Akeon-HRV-Report";
      const fileName = `${filePrefix}-${new Date().toISOString().slice(0, 10)}.pdf`;

      const { Capacitor } = await import("@capacitor/core");

      if (Capacitor.isNativePlatform()) {
        const { Filesystem, Directory } = await import("@capacitor/filesystem");
        const { Share } = await import("@capacitor/share");

        const dataUri = doc.output("datauristring");
        const base64Data = dataUri.split(",")[1];

        const savedFile = await Filesystem.writeFile({
          path: fileName,
          data: base64Data,
          directory: Directory.Cache,
        });

        await Share.share({
          title: fileName,
          url: savedFile.uri,
          dialogTitle: isTr ? "PDF Raporunu Kaydet / Paylaş" : "Save / Share PDF Report",
        });
      } else {
        doc.save(fileName);
      }

    } catch (err) {
      console.error("PDF olusturma hatasi:", err);
      alert(isTr ? "PDF olusturulamadi, lutfen tekrar deneyin." : "Could not generate PDF, please try again.");
    }
  };

  useEffect(() => {
    const applyUserData = (user: any) => {
      if (user.user_metadata?.onboarding_completed === false) {
        router.replace(`/${locale}/onboarding`);
        return;
      }

      const fullName = (user.user_metadata?.full_name || "Kullanıcı").slice(0, 35);
      setUserName(fullName);
      setUserEmail(user.email || "");
      setUserPlan(user.user_metadata?.plan || "free");
      setUserGoal(user.user_metadata?.onboarding_goal || "");
      setUserAvatar(user.user_metadata?.avatar_url || user.user_metadata?.picture || "");

      if (user.user_metadata?.settings) {
        const s = user.user_metadata.settings;
        if (typeof s.healthSync === "boolean") setHealthSync(s.healthSync);
        if (typeof s.autoFocusSync === "boolean") setAutoFocusSync(s.autoFocusSync);
        if (typeof s.aiVoiceBriefing === "boolean") setAiVoiceBriefing(s.aiVoiceBriefing);
        if (s.sleepTarget) setSleepTarget(s.sleepTarget);
        if (s.caffeineBuffer) setCaffeineBuffer(s.caffeineBuffer);
        if (s.timezone) setTimezone(s.timezone);
        if (s.wearableDevice) setWearableDevice(s.wearableDevice);
        if (typeof window !== "undefined") {
          localStorage.setItem("omni_user_settings", JSON.stringify(s));
        }
      }

      if (user.user_metadata?.synced_habits) {
        setHabits(user.user_metadata.synced_habits);
      } else {
        const savedHabits = localStorage.getItem("omni_habits_dashboard");
        if (savedHabits) setHabits(JSON.parse(savedHabits));
      }

      const metaPoints = Number(
        user.user_metadata?.ritim_points ??
          (typeof window !== "undefined" ? localStorage.getItem("omni_ritim_points") : 0) ??
          0
      );
      const metaStreak = Number(
        user.user_metadata?.login_streak ??
          (typeof window !== "undefined" ? localStorage.getItem("omni_login_streak") : 0) ??
          0
      );
      const lastClaim =
        user.user_metadata?.last_claim_date ||
        (typeof window !== "undefined" ? localStorage.getItem("omni_last_claim_date") : "") ||
        "";

      setRitimPoints(metaPoints);
      setLoginStreak(metaStreak);

      const todayStr = new Date().toISOString().slice(0, 10);
      const savedRpDate =
        user.user_metadata?.daily_rp_date ||
        (typeof window !== "undefined" ? localStorage.getItem("omni_daily_rp_date") : "") ||
        "";
      const savedDailyRp =
        savedRpDate === todayStr
          ? Number(
              user.user_metadata?.daily_rp_earned ??
                (typeof window !== "undefined" ? localStorage.getItem("omni_daily_rp_earned") : 0) ??
                0
            )
          : 0;
      setDailyRpEarned(savedDailyRp);

      const savedAddedDate =
        user.user_metadata?.daily_added_date ||
        (typeof window !== "undefined" ? localStorage.getItem("omni_daily_added_date") : "") ||
        "";
      const savedAddedCount =
        savedAddedDate === todayStr
          ? Number(
              user.user_metadata?.daily_added_count ??
                (typeof window !== "undefined" ? localStorage.getItem("omni_daily_added_count") : 0) ??
                0
            )
          : 0;
      setDailyAddedCount(savedAddedCount);

      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().slice(0, 10);

      if (lastClaim !== todayStr) {
        const nextStreak = lastClaim === yesterdayStr ? metaStreak + 1 : 1;
        const reward = nextStreak % 7 === 0 ? 20 : 5;
        setDailyRewardAmount(reward);
        setCanClaimDaily(true);
        setShowDailyModal(true);
      } else {
        setCanClaimDaily(false);
      }

      const savedOwned =
        user.user_metadata?.owned_avatars ||
        (typeof window !== "undefined" ? JSON.parse(localStorage.getItem("omni_owned_avatars") || "[]") : []);
      const savedEquipped =
        user.user_metadata?.equipped_avatar ||
        (typeof window !== "undefined" ? localStorage.getItem("omni_equipped_avatar") || "" : "");

      setOwnedAvatars(Array.isArray(savedOwned) ? savedOwned : []);
      setEquippedAvatar(savedEquipped);

      const cloudTimer = user.user_metadata?.active_timer;
      if (cloudTimer?.habit) {
        setActiveTimerHabit((prev: any) => {
          if (prev?.id === cloudTimer.habit.id) return prev;
          setIsTimerMinimized(true);
          if (cloudTimer.isRunning && cloudTimer.endTime) {
            const remaining = Math.ceil((cloudTimer.endTime - Date.now()) / 1000);
            setTimerRemainingSec(Math.max(0, remaining));
            setIsTimerRunning(true);
          } else {
            setTimerRemainingSec(Math.max(0, Number(cloudTimer.remainingSec) || 0));
            setIsTimerRunning(false);
          }
          return cloudTimer.habit;
        });
      }
    };

    const loadInitialUser = async () => {
      setLoading(true);
      const { data: { user }, error } = await supabase.auth.getUser();

      if (error || !user) {
        router.replace(`/${locale}`);
        return;
      }

      applyUserData(user);

      if (typeof window !== "undefined" && window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }

      setIsHabitsLoaded(true);
      setLoading(false);
    };

    loadInitialUser();

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        router.replace(`/${locale}`);
        return;
      }
      applyUserData(session.user);
      setLoading(false);
    });

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, [locale, router]);

  const syncHabitsToCloud = async (updatedHabits: any[]) => {
    setHabits(updatedHabits);
    if (typeof window !== "undefined") {
      localStorage.setItem("omni_habits_dashboard", JSON.stringify(updatedHabits));
    }
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.auth.updateUser({
          data: { synced_habits: updatedHabits }
        });
      }
    } catch (err) {
      console.error("Cloud sync hatası:", err);
    }
  };

  const evaluateFocusLevelWithAI = async (dayHabits: any[]) => {
    if (dayHabits.length < 4) {
      setAiEvaluatedFocus(null);
      return;
    }

    setIsAiEvaluating(true);
    const score = await evaluateFocusLevelAction(dayHabits);
    setAiEvaluatedFocus(score);
    setIsAiEvaluating(false);
  };

  useEffect(() => {
    if (isHabitsLoaded) {
      evaluateFocusLevelWithAI(currentDayHabits);
    }
  }, [selectedDay, habits, isHabitsLoaded]);

  const generateRealtimeTip = async (level: number | null) => {
    if (!level) return;
    setIsTipLoading(true);
    setRealtimeAiTip("");
    const tip = await generateRealtimeTipAction(level, isTr);
    setRealtimeAiTip(tip);
    setIsTipLoading(false);
  };

  useEffect(() => {
    if (aiEvaluatedFocus) {
      generateRealtimeTip(aiEvaluatedFocus);
    }
  }, [aiEvaluatedFocus]);

  const [currentRoom, setCurrentRoom] = useState<any | null>(null);
  const [roomMembers, setRoomMembers] = useState<any[]>([]);
  const [roomNameInput, setRoomNameInput] = useState<string>("");
  const [inviteCodeInput, setInviteCodeInput] = useState<string>("");
  const [myStatusInput, setMyStatusInput] = useState<string>(isTr ? "Derin Odakta" : "Deep Focus");
  const [roomLoading, setRoomLoading] = useState<boolean>(false);
  const [roomError, setRoomError] = useState<string>("");

  const generateInviteCode = () =>
    Math.random().toString(36).substring(2, 8).toUpperCase();

  const fetchUserRoom = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: memberships } = await supabase
        .from("room_members")
        .select("room_id")
        .eq("user_id", user.id)
        .limit(1);

      if (memberships && memberships.length > 0) {
        const roomId = memberships[0].room_id;
        const { data: room } = await supabase
          .from("focus_rooms")
          .select("*")
          .eq("id", roomId)
          .single();

        if (room) {
          setCurrentRoom(room);
          const { data: members } = await supabase
            .from("room_members")
            .select("*")
            .eq("room_id", roomId)
            .order("updated_at", { ascending: false });
          setRoomMembers(members || []);
        }
      } else {
        setCurrentRoom(null);
        setRoomMembers([]);
      }
    } catch (err) {
      console.error("Oda yükleme hatası:", err);
    }
  };

  useEffect(() => {
    if (activeTab !== "group" || userPlan !== "plus") return;

    fetchUserRoom();

    const interval = setInterval(() => {
      if (document.visibilityState === "visible") {
        fetchUserRoom();
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [activeTab, userPlan]);

  const handleCreateRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    setRoomError("");
    const cleanName = roomNameInput.trim();
    if (!cleanName) {
      setRoomError(isTr ? "Lütfen bir oda adı girin." : "Please enter a room name.");
      return;
    }

    setRoomLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const inviteCode = generateInviteCode();
      const { data: room, error: roomErr } = await supabase
        .from("focus_rooms")
        .insert({ name: cleanName, invite_code: inviteCode, created_by: user.id })
        .select()
        .single();

      if (roomErr) throw roomErr;

      await supabase.from("room_members").insert({
        room_id: room.id,
        user_id: user.id,
        display_name: userName,
        status: myStatusInput || (isTr ? "Odakta" : "Focusing"),
        focus_level: aiEvaluatedFocus ? `Sev. ${aiEvaluatedFocus}` : "Sev. 3",
        hrv: btLiveBpm ? `${btLiveBpm} bpm` : "--",
      });

      setRoomNameInput("");
      await fetchUserRoom();
    } catch (err: any) {
      console.error(err);
      setRoomError(isTr ? "Oda oluşturulamadı." : "Could not create room.");
    } finally {
      setRoomLoading(false);
    }
  };

  const handleJoinRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    setRoomError("");
    const code = inviteCodeInput.trim().toUpperCase();
    if (!code) {
      setRoomError(isTr ? "Lütfen davet kodunu girin." : "Please enter an invite code.");
      return;
    }

    setRoomLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { data: room, error: roomErr } = await supabase
        .from("focus_rooms")
        .select("*")
        .eq("invite_code", code)
        .single();

      if (roomErr || !room) {
        setRoomError(isTr ? "Bu davet koduyla bir oda bulunamadı." : "No room found with this invite code.");
        return;
      }

      const { count } = await supabase
        .from("room_members")
        .select("*", { count: "exact", head: true })
        .eq("room_id", room.id);

      if ((count || 0) >= 10) {
        setRoomError(isTr ? "Bu oda maksimum 10 kişilik kapasiteye ulaştı." : "This room has reached the 10-person limit.");
        return;
      }

      await supabase.from("room_members").upsert(
        {
          room_id: room.id,
          user_id: user.id,
          display_name: userName,
          status: myStatusInput || (isTr ? "Odakta" : "Focusing"),
          focus_level: aiEvaluatedFocus ? `Sev. ${aiEvaluatedFocus}` : "Sev. 3",
          hrv: btLiveBpm ? `${btLiveBpm} bpm` : "--",
          updated_at: new Date().toISOString(),
        },
        { onConflict: "room_id,user_id" }
      );

      setInviteCodeInput("");
      await fetchUserRoom();
    } catch (err) {
      console.error(err);
      setRoomError(isTr ? "Odaya katılınamadı." : "Could not join room.");
    } finally {
      setRoomLoading(false);
    }
  };

  const handleUpdateMyStatus = async () => {
    if (!currentRoom) return;
    setRoomLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      await supabase
        .from("room_members")
        .update({
          status: myStatusInput.trim() || (isTr ? "Odakta" : "Focusing"),
          focus_level: aiEvaluatedFocus ? `Sev. ${aiEvaluatedFocus}` : "Sev. 3",
          hrv: btLiveBpm ? `${btLiveBpm} bpm` : "--",
          updated_at: new Date().toISOString(),
        })
        .eq("room_id", currentRoom.id)
        .eq("user_id", user.id);

      await fetchUserRoom();
    } catch (err) {
      console.error(err);
    } finally {
      setRoomLoading(false);
    }
  };

  const handleLeaveRoom = async () => {
    if (!currentRoom) return;
    setRoomLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      await supabase
        .from("room_members")
        .delete()
        .eq("room_id", currentRoom.id)
        .eq("user_id", user.id);

      setCurrentRoom(null);
      setRoomMembers([]);
    } catch (err) {
      console.error(err);
    } finally {
      setRoomLoading(false);
    }
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result as string;
        setUserAvatar(base64String);
        setEquippedAvatar("");
        if (typeof window !== "undefined") {
          localStorage.setItem("omni_user_avatar", base64String);
          localStorage.removeItem("omni_equipped_avatar");
        }
        try {
          await supabase.auth.updateUser({
            data: { avatar_url: base64String, equipped_avatar: "" }
          });
          setUpdateMsg(isTr ? "Profil fotoğrafı güncellendi!" : "Profile picture updated!");
          setTimeout(() => setUpdateMsg(""), 3000);
        } catch (err) {
          console.error("Avatar kaydetme hatası:", err);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChangePlan = async (targetPlan: "free" | "pro" | "plus") => {
    if (targetPlan === "free") {
      try {
        await supabase.auth.updateUser({
          data: { plan: "free" },
        });
        setUserPlan("free");
        localStorage.setItem("omni_user_plan", "free");
        setShowUpgradeModal(false);
        setShowDowngradeModal(false);
        setUpdateMsg(isTr ? "Planınız FREE olarak güncellendi!" : "Plan updated to FREE!");
      } catch (e) {
        console.error("Plan güncelleme hatası:", e);
      }
      return;
    }

    try {
      const { data: { user } } = await supabase.auth.getUser();
      const Paddle = (window as any).Paddle;

      if (!Paddle) {
        alert(
          isTr
            ? "Ödeme sistemi yükleniyor, lütfen 2 saniye sonra tekrar deneyin."
            : "Payment system is loading, please try again in 2 seconds."
        );
        return;
      }

      let priceId = "";
      if (targetPlan === "plus") {
        priceId = isAnnual
          ? process.env.NEXT_PUBLIC_PADDLE_PLUS_ANNUAL_PRICE_ID || ""
          : process.env.NEXT_PUBLIC_PADDLE_PLUS_MONTHLY_PRICE_ID || "";
      } else if (targetPlan === "pro") {
        priceId = isAnnual
          ? process.env.NEXT_PUBLIC_PADDLE_PRO_ANNUAL_PRICE_ID || ""
          : process.env.NEXT_PUBLIC_PADDLE_PRO_MONTHLY_PRICE_ID || "";
      }

      if (!priceId) {
        alert(
          isTr
            ? "Fiyat ID bulunamadı! Lütfen Vercel ortam değişkenlerini kontrol edin."
            : "Price ID not found! Please check your Vercel environment variables."
        );
        return;
      }

      Paddle.Checkout.open({
        items: [{ priceId, quantity: 1 }],
        customer: user?.email ? { email: user.email } : undefined,
        customData: user?.id ? { user_id: user.id, plan: targetPlan } : undefined,
        settings: {
          theme: "dark",
          locale: isTr ? "tr" : "en",
        },
      });
    } catch (error) {
      console.error("Paddle checkout hatası:", error);
    }
  };

  const handleClaimDailyReward = async () => {
    const todayStr = new Date().toISOString().slice(0, 10);
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().slice(0, 10);

    const lastClaim = typeof window !== "undefined" ? localStorage.getItem("omni_last_claim_date") || "" : "";
    const nextStreak = lastClaim === yesterdayStr ? loginStreak + 1 : 1;
    const reward = nextStreak % 7 === 0 ? 20 : 5;
    const nextPoints = ritimPoints + reward;

    setRitimPoints(nextPoints);
    setLoginStreak(nextStreak);
    setCanClaimDaily(false);
    setShowDailyModal(false);

    if (typeof window !== "undefined") {
      localStorage.setItem("omni_ritim_points", String(nextPoints));
      localStorage.setItem("omni_login_streak", String(nextStreak));
      localStorage.setItem("omni_last_claim_date", todayStr);
    }

    try {
      await supabase.auth.updateUser({
        data: {
          ritim_points: nextPoints,
          login_streak: nextStreak,
          last_claim_date: todayStr,
        },
      });
      setUpdateMsg(
        isTr
          ? `+${reward} Ritim Puanı kazanıldı! (${nextStreak} günlük seri)`
          : `+${reward} Rhythm Points claimed! (${nextStreak}-day streak)`
      );
      setTimeout(() => setUpdateMsg(""), 4000);
    } catch (err) {
      console.error("Günlük ödül kaydetme hatası:", err);
    }
  };

  const handleBuyOrEquipAvatar = async (item: { id: string; price: number; name: string }) => {
    if (ownedAvatars.includes(item.id)) {
      setEquippedAvatar(item.id);
      if (typeof window !== "undefined") {
        localStorage.setItem("omni_equipped_avatar", item.id);
      }
      await supabase.auth.updateUser({ data: { equipped_avatar: item.id } });
      setUpdateMsg(isTr ? `${item.name} kuşanıldı!` : `${item.name} equipped!`);
      setTimeout(() => setUpdateMsg(""), 3000);
      return;
    }

    if (ritimPoints < item.price) {
      alert(isTr ? "Yeterli Ritim Puanın (RP) yok!" : "Not enough Rhythm Points (RP)!");
      return;
    }

    const nextPoints = ritimPoints - item.price;
    const nextOwned = [...ownedAvatars, item.id];

    setRitimPoints(nextPoints);
    setOwnedAvatars(nextOwned);
    setEquippedAvatar(item.id);

    if (typeof window !== "undefined") {
      localStorage.setItem("omni_ritim_points", String(nextPoints));
      localStorage.setItem("omni_owned_avatars", JSON.stringify(nextOwned));
      localStorage.setItem("omni_equipped_avatar", item.id);
    }

    try {
      await supabase.auth.updateUser({
        data: {
          ritim_points: nextPoints,
          owned_avatars: nextOwned,
          equipped_avatar: item.id,
        },
      });
      setUpdateMsg(
        isTr ? `${item.name} satın alındı ve kuşanıldı!` : `${item.name} purchased and equipped!`
      );
      setTimeout(() => setUpdateMsg(""), 4000);
    } catch (err) {
      console.error("Avatar satın alma hatası:", err);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    localStorage.removeItem("omni_user_name");
    localStorage.removeItem("omni_user_email");
    localStorage.removeItem("omni_user_avatar");
    localStorage.removeItem("omni_user_plan");
    router.push(`/${locale}`);
  };

  const getHabitDurationMinutes = (habit: any): number => {
    if (!habit?.suggestedTime) return 30;
    const match = String(habit.suggestedTime).replace(/\./g, ":").match(/(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})/);
    if (!match) return 30;
    let diff = parseMin(match[2]) - parseMin(match[1]);
    if (diff <= 0) diff += 1440;
    return Math.max(5, Math.min(diff, 1440));
  };

  const calculateHabitRp = (habit: any): number => {
    const minutes = getHabitDurationMinutes(habit);
    return Math.max(2, Math.round((minutes / 30) * 2));
  };

  const getEffectiveHabitRp = (habit: any): number => {
    const raw = calculateHabitRp(habit);
    const limit = getDailyRpLimit(userPlan);
    const remaining = Math.max(0, limit - dailyRpEarned);
    return Math.min(raw, remaining);
  };

  const startFocusTimer = (habit: any) => {
    if (habit.completed) return;

    if (activeTimerHabit?.id === habit.id) {
      setIsTimerMinimized(false);
      syncTimerToCloud({
        habit: activeTimerHabit,
        isRunning: isTimerRunning,
        isMinimized: false,
        remainingSec: timerRemainingSec,
        endTime: isTimerRunning ? Date.now() + timerRemainingSec * 1000 : null,
      });
      return;
    }

    if (activeTimerHabit) {
      const ok = confirm(
        isTr
          ? `Şu an "${activeTimerHabit.title}" çalışıyor. Onu bırakıp bunu başlatmak istiyor musun?`
          : `"${activeTimerHabit.title}" is currently running. Switch to this task?`
      );
      if (!ok) return;
    }

    const totalMinutes = getHabitDurationMinutes(habit);
    const totalSec = Math.max(60, totalMinutes * 60);
    const payload = {
      habit,
      isRunning: true,
      isMinimized: false,
      remainingSec: totalSec,
      endTime: Date.now() + totalSec * 1000,
    };

    setTimerRemainingSec(totalSec);
    setIsTimerMinimized(false);
    setIsTimerRunning(true);
    setActiveTimerHabit(habit);
    syncTimerToCloud(payload);
  };

  const handleToggleTimerRun = () => {
    if (!activeTimerHabit) return;
    const nextRunning = !isTimerRunning;
    setIsTimerRunning(nextRunning);
    syncTimerToCloud({
      habit: activeTimerHabit,
      isRunning: nextRunning,
      isMinimized: isTimerMinimized,
      remainingSec: timerRemainingSec,
      endTime: nextRunning ? Date.now() + timerRemainingSec * 1000 : null,
    });
  };

  const completeHabitWithReward = async (target: any) => {
    const todayKey = new Date().toISOString().slice(0, 10);
    const limit = getDailyRpLimit(userPlan);
    const actualEarned = getEffectiveHabitRp(target);

    const updated = habits.map((h) => (h.id === target.id ? { ...h, completed: true } : h));
    syncHabitsToCloud(updated);

    const nextPoints = ritimPoints + actualEarned;
    const nextDailyRp = dailyRpEarned + actualEarned;

    setRitimPoints(nextPoints);
    setDailyRpEarned(nextDailyRp);

    if (typeof window !== "undefined") {
      localStorage.setItem("omni_ritim_points", String(nextPoints));
      localStorage.setItem("omni_daily_rp_earned", String(nextDailyRp));
      localStorage.setItem("omni_daily_rp_date", todayKey);
    }

    try {
      await supabase.auth.updateUser({
        data: {
          ritim_points: nextPoints,
          daily_rp_earned: nextDailyRp,
          daily_rp_date: todayKey,
        },
      });
      sendAppNotification(
        isTr ? "🎉 Rutin Tamamlandı" : "🎉 Routine Completed",
        actualEarned > 0
          ? isTr
            ? `"${target.title}" bitti! +${actualEarned} RP kazandın (${nextDailyRp}/${limit} günlük RP)`
            : `"${target.title}" finished! +${actualEarned} RP earned (${nextDailyRp}/${limit} daily RP)`
          : isTr
          ? userPlan === "plus"
            ? `"${target.title}" bitti! (Bugünkü ${limit} RP limitine ulaştın)`
            : `"${target.title}" bitti! (Günlük ${limit} RP limitine ulaştın — Pro/Plus ile artırabilirsin)`
          : userPlan === "plus"
          ? `"${target.title}" finished! (Daily ${limit} RP cap reached)`
          : `"${target.title}" finished! (Daily ${limit} RP cap reached — upgrade for more)`
      );
    } catch (err) {
      console.error("RP güncelleme hatası:", err);
    }
    setActiveTimerHabit(null);
    setIsTimerRunning(false);
    setIsTimerMinimized(true);
    syncTimerToCloud(null);
  };

  useEffect(() => {
    if (!isTimerRunning || !activeTimerHabit) return;

    const interval = setInterval(() => {
      setTimerRemainingSec((prev) => {
        if (prev <= 1) {
          completeHabitWithReward(activeTimerHabit);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isTimerRunning, activeTimerHabit]);

  const toggleHabit = async (id: number) => {
    const target = habits.find((h) => h.id === id);
    if (!target) return;

    if (target.completed) {
      sendAppNotification(
        isTr ? "🔒 Kilitli Görev" : "🔒 Locked Routine",
        isTr
          ? "Zamanlayıcı ile tamamlanan görevler geri alınamaz."
          : "Timer-verified routines cannot be unchecked."
      );
      return;
    }

    if (activeTimerHabit?.id === target.id) {
      setIsTimerMinimized(false);
      return;
    }

    sendAppNotification(
      isTr ? "⏳ Otomatik Başlatma" : "⏳ Auto-Start Only",
      isTr
        ? `Bu görev "${target.suggestedTime}" saatinde otomatik başlayacaktır.`
        : `This routine will start automatically at "${target.suggestedTime}".`
    );
  };

  const formatSeconds = (totalSec: number) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    if (hrs > 0) {
      return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const deleteHabit = (id: number) => {
    const updated = habits.filter((h) => h.id !== id);
    syncHabitsToCloud(updated);

    if (activeTimerHabit?.id === id) {
      setIsTimerRunning(false);
      setActiveTimerHabit(null);
      setTimerRemainingSec(0);
      setIsTimerMinimized(true);
      syncTimerToCloud(null);
    }
  };

  const openEditModal = (habit: any) => {
    setEditingHabit(habit);
    setEditTitle(habit.title);

    const match = habit.suggestedTime.match(/(\d\d:\d\d)\s*-\s*(\d\d:\d\d)/);
    if (match) {
      setEditStart(match[1]);
      setEditEnd(match[2]);
    } else {
      setEditStart("08:00");
      setEditEnd("09:00");
    }
  };

  const handleSaveEdit = () => {
    if (!editingHabit) return;
    const cleanTime = `${editStart} - ${editEnd}`;
    const updated = habits.map((h) =>
      h.id === editingHabit.id ? { ...h, title: editTitle.slice(0, 50), suggestedTime: cleanTime } : h
    );
    syncHabitsToCloud(updated);
    setEditingHabit(null);
  };

  const checkTimeOverlap = (testStartMin: number, testEndMin: number, dayRoutines: any[], excludeId?: number) => {
    let tStart = testStartMin;
    let tEnd = testEndMin;
    if (tStart >= tEnd) tEnd += 1440;

    return dayRoutines.some((h) => {
      if (excludeId && h.id === excludeId) return false;
      const formattedSlot = h.suggestedTime.replace(/\./g, ":");
      const match = formattedSlot.match(/(\d\d:\d\d)\s*-\s*(\d\d:\d\d)/);
      if (!match) return false;

      let hStart = parseMin(match[1]);
      let hEnd = parseMin(match[2]);

      if (hStart >= hEnd) hEnd += 1440;

      return Math.max(tStart, hStart) < Math.min(tEnd, hEnd);
    });
  };

  const parseDurationInMinutes = (title: string): number | null => {
    const tLower = title.toLowerCase();

    const hourMatch = tLower.match(/(\d+(?:[\.,]\d+)?)\s*(?:saat|st|hours|h)/);
    if (hourMatch) {
      const val = parseFloat(hourMatch[1].replace(",", "."));
      if (!isNaN(val)) return Math.round(val * 60);
    }

    const minMatch = tLower.match(/(\d+)\s*(?:dk|dakika|min|mins|minute|minutes)/);
    if (minMatch) {
      const val = parseInt(minMatch[1], 10);
      if (!isNaN(val)) return val;
    }

    return null;
  };

  const findAvailableSlot = (durationMin: number, isSleep: boolean, minStartMin?: number) => {
    let startMin = isSleep ? bedTimeMin : 9 * 60;

    if (typeof minStartMin === "number" && startMin < minStartMin) {
      startMin = minStartMin;
    }

    while (checkTimeOverlap(startMin, startMin + durationMin, currentDayHabits) && startMin < 36 * 60) {
      startMin += 30;
    }

    const startStr = formatTimeMinutes(startMin);
    const endStr = formatTimeMinutes(startMin + durationMin);
    return `${startStr} - ${endStr}`;
  };

  // Klavyeden rastgele basılmış anlamsız metinleri tespit eden hızlı ön filtre
  const isGibberishTask = (text: string): boolean => {
    const cleaned = text.trim().toLowerCase();
    if (cleaned.length < 3) return true;

    const lettersOnly = cleaned.replace(/[^a-zçğıöşü]/gi, "");
    if (lettersOnly.length < 3) return true;

    const vowels = lettersOnly.match(/[aeıioöuüy]/gi) || [];
    const strictVowels = lettersOnly.match(/[aeıioöuü]/gi) || [];
    if (strictVowels.length === 0) return true;
    if (lettersOnly.length >= 5 && strictVowels.length / lettersOnly.length < 0.2) return true;

    if (/[bcçdfgğhjklmnpqrsştvwxz]{5,}/i.test(lettersOnly)) return true;

    if (/(.)\1{3,}/i.test(lettersOnly)) return true;

    const words = cleaned.split(/\s+/);
    if (words.length === 1 && lettersOnly.length >= 6 && vowels.length / lettersOnly.length < 0.25) {
      return true;
    }

    return false;
  };

  const handleAddHabitAl = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = newHabitTitle.trim().slice(0, 50);
    if (!cleanTitle) return;

    const now = new Date();
    let tzNow = now;
    try {
      tzNow = new Date(now.toLocaleString("en-US", { timeZone: timezone }));
    } catch {
      tzNow = now;
    }

    const dayMap = [6, 0, 1, 2, 3, 4, 5];
    const todayIndex = dayMap[tzNow.getDay()];
    const selectedIndex = daysOfWeek.findIndex((d) => d.id === selectedDay);
    const isToday = selectedIndex === todayIndex;
    const currentMinutes = tzNow.getHours() * 60 + tzNow.getMinutes();
    const nextValidStartMin = Math.ceil((currentMinutes + 5) / 5) * 5;

    if (selectedIndex < todayIndex) {
      sendAppNotification(
        isTr ? "⚠️ Geçersiz Gün" : "⚠️ Past Day",
        isTr
          ? "Haftanın geçmiş günlerine yeni rutin eklenemez."
          : "You cannot add new routines to past days of the week."
      );
      return;
    }

    // Hızlı ön filtre: selamlaşma, sohbet, küfür/argo ve rastgele/anlamsız metinleri AI'a bile gitmeden reddet
    const chatOrGreetingPattern = /^(selam|merhaba|naber|nasılsın|nasılsn|iyiyim|iyisindir|inşallah|sa|as|slm|mrb|hey|hi|hello|yo|sup|whatsup|whats up|how are you|günaydın|iyi akşamlar|iyi geceler|gemini|chatgpt|teşekkürler|sağol|tamam|ok|evet|hayır)\b/i;
    const profanityPattern = /(fuck|shit|bitch|asshole|dick|cock|hoe|slut|whore|cunt|pussy|bastard|motherfucker|nigger|nigga|faggot|retard|wtf|stfu|amk|aq|mk|siktir|s[iı]k|or[ou]spu|p[iı][cç]|yarr?ak|g[oö]t|ibne|pu[sş]t|pezevenk|kaltak)/i;
    const isExplicitGreetingOrChat =
      chatOrGreetingPattern.test(cleanTitle) ||
      profanityPattern.test(cleanTitle) ||
      /(naber|nasılsın|nasılsn|iyisindir|ne yapıyorsun|sohbet|selam gemini|merhaba gemini|whatsup|whats up|what's up|how are u|you are a|you aare a|ur a )/i.test(cleanTitle);

    if (isExplicitGreetingOrChat || isGibberishTask(cleanTitle)) {
      sendAppNotification(
        isTr ? "❌ Geçersiz Görev" : "❌ Invalid Task",
        isTr
          ? "Lütfen anlamsız, argo veya sohbet metni yerine somut bir görev girin (örn: 30 dk kitap okuma)."
          : "Please enter a valid concrete task instead of random, profane, or chat text (e.g., 30 min reading)."
      );
      return;
    }

    const maxAllowed = getPlanLimit(userPlan);
    if (dailyAddedCount >= maxAllowed) {
      sendAppNotification(
        isTr ? "⚠️ Günlük Limit Dolu" : "⚠️ Daily Limit Reached",
        isTr
          ? `${userPlan.toUpperCase()} planında günde en fazla ${maxAllowed} adet AI rutin ekleyebilirsiniz (silinen görevler de kotadan düşer).`
          : `Maximum ${maxAllowed} AI routines allowed per day for ${userPlan.toUpperCase()} plan (deleted tasks still count toward daily quota).`
      );
      setShowUpgradeModal(true);
      return;
    }

    setAiScheduling(true);

    const detectedDuration = parseDurationInMinutes(cleanTitle);
    const lowerTitle = cleanTitle.toLowerCase();
    const isSleepTask = /(uyku|uyu|yatak|sleep|yatış)/i.test(lowerTitle);
    const isSportsTask = /(yürüyüş|yürüyuş|yuru|koşu|spor|fitness|gym|idman|kardiyo|cardio|squat|antrenman)/i.test(lowerTitle);
    const isHardStudyTask = /(deneme|fizik|matematik|geometri|kimya|biyoloji|sınav|sinav|test|zor|tyt|ayt)/i.test(lowerTitle);

    let inferredCategory = isSleepTask ? "Sağlık" : isSportsTask ? "Spor" : "Verimlilik";
    let inferredLevel = isSleepTask ? 1 : isSportsTask ? 1 : isHardStudyTask ? 5 : 3;

    let finalTimeSlot = "";
    let generatedTaskTip = "";
    let isRejectedInvalid = false;

    try {
      const result: any = await generateGeminiPlan(
        cleanTitle,
        userPlan,
        currentDayHabits.map((h) => ({
          title: h.title,
          suggestedTime: h.suggestedTime,
        }))
      );

      if (result?.success && result?.data) {
        if (result.data.isValidTask === false) {
          isRejectedInvalid = true;
        }
        if (result.data.timeSlot) {
          finalTimeSlot = result.data.timeSlot.replace(/\./g, ":");
        }
        if (result.data.effortLevel) {
          const lvlMatch = result.data.effortLevel.match(/\d+/);
          if (lvlMatch) inferredLevel = Number(lvlMatch[0]);
        }
        if (result.data.taskTip) {
          generatedTaskTip = result.data.taskTip;
        }
      }
    } catch (err) {
      console.error("AI Akıllı Analiz hatası:", err);
    }

    const invalidPattern = /(anlamsız|geçersiz metin|geçerli bir görev|anlaşılamadı|sohbet|selamlaşma|görev değil|meaningless|invalid task|nonsense|not a task)/i;
    if (generatedTaskTip && invalidPattern.test(generatedTaskTip)) {
      isRejectedInvalid = true;
    }

    if (isRejectedInvalid) {
      sendAppNotification(
        isTr ? "❌ Geçersiz Görev" : "❌ Invalid Task",
        generatedTaskTip ||
          (isTr
            ? "Lütfen anlamsız veya sohbet amaçlı metin yerine gerçek bir görev gir."
            : "Please enter a valid task instead of random or chat text.")
      );
      setAiScheduling(false);
      return;
    }

    let aiSuggestedDuration: number | null = null;
    if (finalTimeSlot) {
      const m = finalTimeSlot.match(/(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})/);
      if (m) {
        let diff = parseMin(m[2]) - parseMin(m[1]);
        if (diff <= 0) diff += 1440;
        if (diff >= 5 && diff <= 720) aiSuggestedDuration = diff;
      }
    }

    const durationMinutes =
      detectedDuration ||
      aiSuggestedDuration ||
      (isSleepTask ? Math.round(sleepHoursNum * 60) : 60);

    if (finalTimeSlot && detectedDuration) {
      const match = finalTimeSlot.match(/(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})/);
      if (match) {
        const startMin = parseMin(match[1]);
        finalTimeSlot = `${formatTimeMinutes(startMin)} - ${formatTimeMinutes(startMin + detectedDuration)}`;
      }
    }

    if (finalTimeSlot) {
      const match = finalTimeSlot.match(/(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})/);
      if (match) {
        const slotStartMin = parseMin(match[1]);
        const slotEndMin = parseMin(match[2]);
        const isPastToday = isToday && slotStartMin < currentMinutes;
        if (isPastToday || checkTimeOverlap(slotStartMin, slotEndMin, currentDayHabits)) {
          finalTimeSlot = "";
        }
      }
    }

    if (!finalTimeSlot) {
      finalTimeSlot = findAvailableSlot(
        durationMinutes,
        isSleepTask,
        isToday ? nextValidStartMin : undefined
      );
    }

    if (!generatedTaskTip || !generatedTaskTip.trim()) {
      generatedTaskTip = isSleepTask
        ? isTr
          ? "Uykudan 1 saat önce ekran ışığını azaltıp odayı serin tutmak derin uyku kaliteni artırır."
          : "Dim screens 1 hour before bed and keep the room cool for deeper sleep."
        : isSportsTask
        ? isTr
          ? "İlk 5 dakikayı ısınmaya ayırıp egzersiz sonrası bol su tüketmeyi unutma."
          : "Spend the first 5 minutes warming up and hydrate well afterward."
        : isTr
        ? "Başlamadan önce telefonunu sessize alıp sadece bu göreve odaklan."
        : "Silence notifications before starting and focus solely on this task.";
    }

    const newHabitObj = {
      id: Date.now(),
      day: selectedDay,
      title: cleanTitle,
      category: inferredCategory,
      level: inferredLevel,
      suggestedTime: finalTimeSlot,
      taskTip: generatedTaskTip,
      completed: false,
      isManual: false,
    };

    syncHabitsToCloud([...habits, newHabitObj]);

    const nextAdded = dailyAddedCount + 1;
    const todayKey = new Date().toISOString().slice(0, 10);
    setDailyAddedCount(nextAdded);
    if (typeof window !== "undefined") {
      localStorage.setItem("omni_daily_added_count", String(nextAdded));
      localStorage.setItem("omni_daily_added_date", todayKey);
    }
    supabase.auth
      .updateUser({
        data: { daily_added_count: nextAdded, daily_added_date: todayKey },
      })
      .catch(() => {});

    setNewHabitTitle("");
    setAiScheduling(false);
  };

  const activeShopAvatar = avatarShopItems.find((a) => a.id === equippedAvatar);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row font-sans relative">
      {isNavOpen && (
        <div
          onClick={() => setIsNavOpen(false)}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 md:hidden transition-opacity"
        />
      )}

      <aside className={`fixed md:sticky top-0 left-0 h-screen w-72 bg-slate-900/95 border-r border-slate-800/80 p-6 flex flex-col justify-between shrink-0 z-50 md:z-40 transition-transform duration-300 ease-in-out backdrop-blur-xl ${isNavOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full md:translate-x-0"}`}>
        <div>
          <div className="mb-8 flex items-center justify-between pt-2 md:pt-0">
            <div>
              <h1 className="text-2xl font-black tracking-tight bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
                Akeon
              </h1>
              <p className="text-[11px] text-slate-400 font-medium mt-1">
                {isTr ? "Kişisel Ritim & AI Disiplin" : "Personal Rhythm & AI Focus"}
              </p>
            </div>
            <button
              onClick={() => router.push(`/${isTr ? "en" : "tr"}/dashboard`)}
              className="px-2 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[10px] font-bold text-cyan-400 rounded-md transition shadow cursor-pointer"
            >
              {isTr ? "EN" : "TR"}
            </button>
          </div>

          <nav className="space-y-2">
            <button
              onClick={() => { setActiveTab("overview"); setIsNavOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-semibold transition flex items-center gap-3 ${activeTab === "overview" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-lg shadow-cyan-500/5" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"}`}
            >
              <span>📊</span> {t.overview}
            </button>
            <button
              onClick={() => { setActiveTab("habits"); setIsNavOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-semibold transition flex items-center gap-3 ${activeTab === "habits" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-lg shadow-cyan-500/5" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"}`}
            >
              <span>⚡</span> {t.habits}
            </button>
            <button
              onClick={() => { setActiveTab("analytics"); setIsNavOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-semibold transition flex items-center gap-3 ${activeTab === "analytics" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-lg shadow-cyan-500/5" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"}`}
            >
              <span>📈</span> {t.analytics}
            </button>
            <button
              onClick={() => { setActiveTab("group"); setIsNavOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-semibold transition flex items-center gap-3 ${activeTab === "group" ? "bg-amber-500/10 text-amber-400 border border-amber-500/30 shadow-lg shadow-amber-500/5" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"}`}
            >
              <span>👥</span> {t.group}
            </button>
            <button
              onClick={() => { setActiveTab("settings"); setIsNavOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-semibold transition flex items-center gap-3 ${activeTab === "settings" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-lg shadow-cyan-500/5" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"}`}
            >
              <span>⚙️</span> {t.settings}
            </button>
          </nav>
        </div>

        <div className="pt-6 border-t border-slate-800/80">
          <div className="flex items-center gap-3 mb-3">
            <label className="relative cursor-pointer group" title={isTr ? "Profil Fotoğrafını Değiştir" : "Change Profile Picture"}>
              <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
              <div
                className={`w-10 h-10 rounded-full p-0.5 transition group-hover:opacity-90 ${
                  activeShopAvatar
                    ? `ring-2 ${activeShopAvatar.ring} shadow-lg bg-gradient-to-tr ${activeShopAvatar.color}`
                    : "border-2 border-cyan-500/80"
                }`}
              >
                {userAvatar ? (
                  <img
                    src={userAvatar}
                    alt="Profile"
                    className="w-full h-full rounded-full object-cover bg-slate-900"
                  />
                ) : (
                  <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center font-bold text-white text-xs">
                    {userName.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>
              {activeShopAvatar ? (
                <span
                  className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full ${activeShopAvatar.badgeBg} border-2 border-slate-950 flex items-center justify-center shadow-md`}
                  title={activeShopAvatar.name}
                >
                  <activeShopAvatar.Icon className="w-3 h-3 text-white" />
                </span>
              ) : (
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-cyan-400 border-2 border-slate-900 rounded-full text-[9px] flex items-center justify-center text-slate-950 font-bold">
                  +
                </span>
              )}
            </label>
            <div className="overflow-hidden">
              <div className="text-xs font-bold text-white truncate max-w-[150px]">{userName}</div>
              <div className="text-[10px] text-slate-400 truncate">{userEmail}</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full py-2 bg-slate-950 hover:bg-red-500/10 hover:text-red-400 border border-slate-800 text-slate-400 rounded-xl text-xs font-semibold transition cursor-pointer"
          >
            {t.logOut}
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <div className="md:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80">
          <button
            type="button"
            onClick={() => setIsNavOpen(!isNavOpen)}
            className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-cyan-400 rounded-xl transition flex items-center justify-center cursor-pointer"
            title={isTr ? "Sekme Menüsü" : "Menu"}
          >
            {isNavOpen ? (
              <span className="text-lg font-black leading-none px-0.5">✕</span>
            ) : (
              <div className="space-y-1.5">
                <span className="block w-5 h-0.5 bg-cyan-400"></span>
                <span className="block w-5 h-0.5 bg-cyan-400"></span>
                <span className="block w-5 h-0.5 bg-cyan-400"></span>
              </div>
            )}
          </button>
          <span className="text-sm font-black bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
            Akeon
          </span>
          <div className="w-9" />
        </div>

        <div className="p-6 md:p-10 space-y-8">
          <header className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-800/80 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                {activeTab === "overview" && t.overview}
                {activeTab === "habits" && t.habits}
                {activeTab === "analytics" && t.analytics}
                {activeTab === "group" && t.group}
                {activeTab === "settings" && t.settings}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                {t.welcome} <span className="text-cyan-400 font-semibold truncate max-w-[120px] inline-block align-bottom">{userName}</span>, {t.subTitle}
              </p>

              {currentDateTime && (
                <div className="inline-flex items-center gap-2 px-3 py-1 mt-2 bg-slate-900/90 border border-cyan-500/30 rounded-xl shadow-lg shadow-cyan-500/5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping shrink-0" />
                  <span className="text-[11px] font-mono font-bold text-cyan-300 tracking-wider">
                    ⏱️ {currentDateTime}
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
              <button
                type="button"
                onClick={() => setShowShopModal(true)}
                title={isTr ? "Avatar Mağazasını Aç" : "Open Avatar Shop"}
                className="px-3 py-2 bg-slate-900 hover:bg-slate-800 border border-amber-500/40 rounded-xl text-xs font-bold text-amber-400 flex items-center gap-1.5 transition cursor-pointer shadow-lg shadow-amber-500/10"
              >
                <span>🔥 {loginStreak}</span>
                <span className="text-slate-600">|</span>
                <span>💎 {ritimPoints} RP</span>
                <span className="text-[10px] text-amber-300/80 font-semibold">
                  ({dailyRpEarned}/{getDailyRpLimit(userPlan)})
                </span>
                <span className="ml-1 bg-amber-500/20 p-1 rounded text-amber-300 flex items-center justify-center">
                  <ShoppingBag className="w-3.5 h-3.5" />
                </span>
              </button>

              <button
                onClick={() => setShowUpgradeModal(true)}
                className="cursor-pointer hover:opacity-90 transition text-left shrink-0"
              >
                {userPlan === "plus" ? (
                  <span className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs rounded-xl shadow-lg shadow-purple-500/20 flex items-center gap-1.5 border border-purple-400/30">
                    <Sparkles className="w-3.5 h-3.5" /> {isTr ? "Plus Üye" : "Plus Member"}
                  </span>
                ) : userPlan === "pro" ? (
                  <span className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/40 text-cyan-400 font-bold text-xs rounded-xl shadow-lg shadow-cyan-500/10 flex items-center gap-1.5">
                    ⚡ {isTr ? "Pro Üye" : "Pro Member"}
                  </span>
                ) : (
                  <span className="px-4 py-2 bg-slate-800 border border-slate-700 text-slate-300 font-bold text-xs rounded-xl flex items-center gap-1 hover:border-slate-600">
                    🌱 Basic ($0)
                  </span>
                )}
              </button>
            </div>
          </header>

          {updateMsg && (
            <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-xl text-cyan-400 text-xs font-bold">
              {updateMsg}
            </div>
          )}

          {isAutoFocusActive && (
            <div className="px-4 py-3 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-between gap-3 text-xs text-indigo-200 shadow-lg">
              <span className="font-semibold">
                🎯{" "}
                {isTr
                  ? "Otomatik Odak Modu Aktif — Şu anki rutininize odaklanın."
                  : "Auto Focus Mode Active — Stay focused on your current routine."}
              </span>
              <button
                type="button"
                onClick={() => setIsAutoFocusActive(false)}
                className="text-indigo-300 hover:text-white underline shrink-0 cursor-pointer"
              >
                {isTr ? "Kapat" : "Dismiss"}
              </button>
            </div>
          )}

          {activeTab === "overview" && (
            <div className="space-y-6">
              {userGoal && (
                <div className="p-5 bg-gradient-to-r from-cyan-950/40 via-slate-900 to-slate-900 border border-cyan-500/30 rounded-2xl flex items-center justify-between shadow-xl">
                  <div>
                    <span className="text-[10px] text-cyan-400 uppercase font-black tracking-widest">
                      {isTr ? "Ana Hedefiniz" : "Onboarding Goal"}
                    </span>
                    <p className="text-base font-bold text-slate-100 mt-1">"{userGoal}"</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                    🎯
                  </div>
                </div>
              )}

              {aiVoiceBriefing && (
                <div className="p-4 bg-slate-900/80 border border-indigo-500/30 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs text-slate-300 space-y-0.5">
                    <div className="font-bold text-indigo-300">
                      🌙 {isTr ? "Sirkadyen Ritim Özeti" : "Circadian Rhythm Summary"}
                    </div>
                    <p className="text-[11px] text-slate-400">
                      {isTr
                        ? `Önerilen Uyku: ${recommendedBedTime} • Kafein Kesme: ${recommendedCaffeineCutoff} (${formatTzLabel(timezone)})`
                        : `Target Bedtime: ${recommendedBedTime} • Caffeine Cutoff: ${recommendedCaffeineCutoff} (${formatTzLabel(timezone)})`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleSpeakBriefing}
                    className={`px-4 py-2 font-bold text-xs rounded-xl transition cursor-pointer shrink-0 flex items-center gap-2 border ${
                      isSpeakingBriefing
                        ? "bg-red-500/20 hover:bg-red-500/30 border-red-500/40 text-red-300 shadow-lg shadow-red-500/10"
                        : "bg-indigo-500/20 hover:bg-indigo-500/30 border-indigo-500/40 text-indigo-200"
                    }`}
                  >
                    {isSpeakingBriefing ? (
                      <>
                        <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                        <span>⏹️ {isTr ? "Durdur" : "Stop"}</span>
                      </>
                    ) : (
                      <span>🔊 {isTr ? "Sabah Özetini Dinle" : "Play Briefing"}</span>
                    )}
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-5 bg-slate-900/80 border border-slate-800/80 rounded-2xl shadow-lg">
                  <div className="flex justify-between items-center text-slate-400 text-xs font-medium">
                    <span>{t.completedRoutines} ({selectedDayShort})</span>
                    <span>✅</span>
                  </div>
                  <div className="text-2xl font-black text-cyan-400 mt-2">
                    {currentDayHabits.filter((h) => h.completed).length} / {currentDayHabits.length}
                  </div>
                </div>

                <div className="p-5 bg-slate-900/80 border border-slate-800/80 rounded-2xl shadow-lg relative overflow-hidden">
                  <div className="flex justify-between items-center text-slate-400 text-xs font-medium">
                    <span>{isTr ? "HRV Skoru (3 Günlük)" : "HRV Score (3-day)"}</span>
                    <Heart className="w-4 h-4 text-rose-500" />
                  </div>
                  {!btConnected && wearableDevice === "No wearable" ? (
                    <div className="mt-2 flex items-center gap-2 text-slate-500 text-xs font-bold italic">
                      {isTr ? "🔒 Cihaz Bağlı Değil" : "🔒 No Device Connected"}
                    </div>
                  ) : (
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-2xl font-black text-purple-400">
                        {btConnected && btLiveHrv ? btLiveHrv : hrvScore} ms
                      </span>
                      {btConnected && (
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full animate-pulse">
                          {isTr ? "● Canlı" : "● Live"}
                        </span>
                      )}
                    </div>
                  )}
                  {btConnected && btLiveBpm && (
                    <p className="text-[10px] text-slate-400 mt-1 font-mono">
                      {isTr ? "Nabız:" : "Heart Rate:"} {btLiveBpm} bpm
                    </p>
                  )}
                </div>

                <div className="p-5 bg-slate-900/80 border border-slate-800/80 rounded-2xl shadow-lg">
                  <div className="flex justify-between items-center text-slate-400 text-xs font-medium">
                    <span>{t.focusLevelText}</span>
                    <span>🧠</span>
                  </div>
                  {currentDayHabits.length < 4 ? (
                    <div className="mt-2 text-xs font-bold text-amber-400">
                      {isTr
                        ? `🔒 En az 4 görev girilmelidir (${currentDayHabits.length}/4)`
                        : `🔒 At least 4 tasks required (${currentDayHabits.length}/4)`}
                    </div>
                  ) : isAiEvaluating ? (
                    <div className="mt-2 text-xs font-bold text-cyan-400 animate-pulse">
                      {isTr ? "⚡ AI Seviyeyi Hesaplıyor..." : "⚡ AI Evaluating Level..."}
                    </div>
                  ) : (
                    <div className="text-2xl font-black text-indigo-400 mt-2">
                      {isTr ? `Sev. ${aiEvaluatedFocus}/5` : `Lvl. ${aiEvaluatedFocus}/5`}
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6 bg-slate-900/80 border border-slate-800/80 rounded-2xl shadow-lg space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      ⚡ {isTr ? "Günlük Ritim & Rutin Özeti" : "Daily Rhythm & Routine Summary"}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {isTr
                        ? "Gününüzün tamamlanma oranını ve zaman akışındaki rutinlerinizi minimalist kart yapısıyla takip edin."
                        : "Track your daily completion rate and scheduled routines in a minimalist timeline."}
                    </p>
                  </div>
                  <div className="text-xs font-bold text-cyan-400 bg-cyan-500/10 px-3 py-1.5 rounded-xl border border-cyan-500/20 self-start sm:self-auto">
                    {isTr ? "Günlük AI Kotası:" : "Daily AI Quota:"} {dailyAddedCount}/{getPlanLimit(userPlan)}
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
                  {daysOfWeek.map((day) => (
                    <button
                      key={day.id}
                      onClick={() => setSelectedDay(day.id)}
                      className={`py-2 rounded-lg text-xs font-bold transition text-center cursor-pointer ${selectedDay === day.id ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-md" : "text-slate-400 hover:bg-slate-900"}`}
                    >
                      <span className="block">{day.short}</span>
                    </button>
                  ))}
                </div>

                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400 font-medium">
                      {isTr ? `Günün Tamamlanma Oranı (${selectedDayShort})` : `Daily Completion Rate (${selectedDayShort})`}
                    </span>
                    <span className="font-bold text-cyan-400">
                      %{currentDayHabits.length > 0 ? Math.round((currentDayHabits.filter(h => h.completed).length / currentDayHabits.length) * 100) : 0}
                    </span>
                  </div>

                  <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-400 transition-all duration-500"
                      style={{
                        width: `${currentDayHabits.length > 0 ? (currentDayHabits.filter(h => h.completed).length / currentDayHabits.length) * 100 : 0}%`
                      }}
                    />
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1 text-[10px]">
                    <span className="px-2.5 py-1 bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 rounded-md font-semibold">
                      {isTr ? "Verimlilik:" : "Productivity:"} {currentDayHabits.filter(h => h.category === "Verimlilik").length} {isTr ? "Görev" : "Tasks"}
                    </span>
                    <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 rounded-md font-semibold">
                      {isTr ? "Spor:" : "Sports:"} {currentDayHabits.filter(h => h.category === "Spor").length} {isTr ? "Görev" : "Tasks"}
                    </span>
                    <span className="px-2.5 py-1 bg-purple-500/10 text-purple-300 border border-purple-500/20 rounded-md font-semibold">
                      {isTr ? "Sağlık:" : "Health:"} {currentDayHabits.filter(h => h.category === "Sağlık").length} {isTr ? "Görev" : "Tasks"}
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl">
                  <h4 className="text-xs font-bold text-slate-300 mb-3 flex items-center gap-1.5">
                    🕒 {isTr ? `Akıllı Zaman Akışı (${selectedDayShort})` : `Smart Timeline (${selectedDayShort})`}
                  </h4>

                  {currentDayHabits.length === 0 ? (
                    <div className="text-center py-6 text-slate-500 text-xs italic">
                      {isTr ? "Bu gün için planlanmış bir rutin bulunmuyor." : "No routines scheduled for this day."}
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {currentDayHabits
                        .slice()
                        .sort((a, b) => (a.suggestedTime || "").localeCompare(b.suggestedTime || ""))
                        .map((habit) => (
                          <div
                            key={habit.id}
                            className={`p-3 rounded-lg border flex flex-col gap-2 text-xs transition ${habit.completed ? "bg-slate-900/40 border-slate-800 opacity-60" : "bg-slate-900/90 border-slate-800"}`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-3 min-w-0">
                                <span className="font-mono font-bold text-amber-400 text-[11px] bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 shrink-0 whitespace-nowrap">
                                  {habit.suggestedTime}
                                </span>
                                <span className={`font-semibold truncate ${habit.completed ? "line-through text-slate-500" : "text-slate-200"}`}>
                                  {habit.isManual && <span className="text-amber-400 mr-1">{isTr ? "[Sabit]" : "[Fixed]"}</span>}
                                  {habit.title}
                                </span>
                              </div>
                              <span className="text-[10px] font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 shrink-0 whitespace-nowrap">
                                {isTr ? `Sev. ${habit.level}` : `Lvl. ${habit.level}`}
                              </span>
                            </div>

                            {habit.taskTip && (
                              <div className="p-2.5 rounded-lg bg-indigo-950/60 border border-indigo-500/30 flex items-start gap-2">
                                <span className="text-xs">💡</span>
                                <div>
                                  <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-wider block">
                                    {isTr ? "AI İpucu" : "AI Task-Tip"}
                                  </span>
                                  <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                                    {habit.taskTip}
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 p-6 bg-slate-900/80 border border-slate-800/80 rounded-2xl shadow-lg">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-base font-bold text-white">
                      {isTr ? "Aktif Rutinleriniz" : "Your Active Routines"} ({selectedDayShort})
                    </h3>
                    <button onClick={() => setActiveTab("habits")} className="text-xs text-cyan-400 hover:underline font-semibold cursor-pointer">
                      {isTr ? "Tümünü Yönet →" : "Manage All →"}
                    </button>
                  </div>

                  {currentDayHabits.length === 0 ? (
                    <div className="text-center py-8 text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl">
                      {isTr ? `${selectedDayShort} günü için eklenmiş rutin bulunmuyor.` : "No routines for this day."}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {currentDayHabits.map((habit) => (
                        <div
                          key={habit.id}
                          className={`p-4 rounded-xl border transition flex flex-col gap-3 ${habit.completed ? "bg-slate-950/60 border-emerald-500/30 text-slate-400" : "bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-200"}`}
                        >
                          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                            <div
                              onClick={() => toggleHabit(habit.id)}
                              className="flex items-center gap-3 cursor-pointer flex-1 min-w-0"
                            >
                              <div className={`w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold border shrink-0 ${habit.completed ? "bg-emerald-500 border-emerald-400 text-slate-950" : "border-slate-700 bg-slate-900 text-transparent"}`}>
                                ✓
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className={`text-xs font-semibold truncate flex items-center gap-1.5 ${habit.completed ? "line-through text-slate-500" : ""}`}>
                                  {habit.isManual && <span className="text-amber-400 text-[10px] font-bold">{isTr ? "[Sabit]" : "[Fixed]"}</span>}
                                  {habit.title}
                                </div>
                                <div className="flex flex-wrap gap-2 mt-1.5">
                                  <span className="text-[10px] text-slate-400 bg-slate-900 px-2 py-0.5 rounded whitespace-nowrap">
                                    {formatCategory(habit.category)}
                                  </span>
                                  <span className="text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 font-bold whitespace-nowrap">
                                    {isTr ? `Beyin Yükü: Sev. ${habit.level}` : `Brain Load: Lvl. ${habit.level}`}
                                  </span>
                                  <span className="text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded font-mono font-bold whitespace-nowrap">
                                    {isTr ? `Saat: ${habit.suggestedTime}` : `Time: ${habit.suggestedTime}`}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0 flex-wrap justify-end pl-8 lg:pl-0">
                              {!habit.completed && (
                                activeTimerHabit?.id === habit.id ? (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setIsTimerMinimized(false);
                                    }}
                                    className="px-2.5 py-1 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-500/30 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap"
                                  >
                                    🟢 {isTr ? "Çalışıyor" : "Running"} ({formatSeconds(timerRemainingSec)})
                                  </button>
                                ) : (
                                  <span className="px-2.5 py-1 bg-slate-900 text-slate-400 border border-slate-800 rounded-lg text-xs font-semibold whitespace-nowrap">
                                    {getEffectiveHabitRp(habit) > 0
                                      ? `⏳ ${isTr ? "Bekleniyor" : "Scheduled"} (+${getEffectiveHabitRp(habit)} RP)`
                                      : `⏳ ${isTr ? "Bekleniyor" : "Scheduled"} (${isTr ? "Limit Dolu" : "Cap Full"})`}
                                  </span>
                                )
                              )}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openEditModal(habit);
                                }}
                                title={isTr ? "Düzenle" : "Edit"}
                                className="px-2.5 py-1 bg-slate-800 hover:bg-cyan-500/20 text-cyan-400 border border-slate-700 rounded-lg text-xs font-bold transition cursor-pointer"
                              >
                                ✏️ {isTr ? "Düzenle" : "Edit"}
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  deleteHabit(habit.id);
                                }}
                                title={isTr ? "Rutini Sil" : "Delete Routine"}
                                className="text-slate-500 hover:text-red-400 p-1 rounded-lg hover:bg-red-500/10 transition cursor-pointer"
                              >
                                🗑️
                              </button>
                            </div>
                          </div>

                          {habit.taskTip && (
                            <div className="p-3 rounded-lg bg-indigo-950/60 border border-indigo-500/30 flex items-start gap-2.5">
                              <span className="text-sm">💡</span>
                              <div>
                                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">
                                  {isTr ? "AI İpucu" : "AI Task-Tip"}
                                </span>
                                <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                                  {habit.taskTip}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-6">
                  <div className="p-6 bg-slate-900/80 border border-slate-800/80 rounded-2xl shadow-lg">
                    <h3 className="text-base font-bold text-white mb-2">{t.membershipHeader}</h3>
                    <p className="text-xs text-slate-400 mb-4 truncate">{userEmail}</p>

                    <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-xs space-y-2 mb-4">
                      <div className="flex justify-between">
                        <span className="text-slate-400">{t.activePlan}:</span>
                        <span className="font-bold uppercase text-cyan-400">
                          {userPlan === "pro" && "PRO ($5)"}
                          {userPlan === "plus" && "PLUS ($8)"}
                          {(userPlan === "free" || userPlan === "basic") && "BASIC ($0)"}
                        </span>
                      </div>
                      <div className="flex justify-between pt-1 border-t border-slate-800">
                        <span className="text-slate-400">{isTr ? "Günlük AI Görev Kotası:" : "Daily AI Quota:"}</span>
                        <span className="font-bold text-amber-400">{dailyAddedCount} / {getPlanLimit(userPlan)}</span>
                      </div>
                      <div className="flex justify-between pt-1 border-t border-slate-800">
                        <span className="text-slate-400">{isTr ? "Günlük RP Limiti:" : "Daily RP Cap:"}</span>
                        <span className="font-bold text-emerald-400">{dailyRpEarned} / {getDailyRpLimit(userPlan)} RP</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowUpgradeModal(true)}
                      className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold rounded-xl text-xs transition shadow-lg shadow-cyan-500/20 cursor-pointer"
                    >
                      {t.upgrade}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "habits" && (
            <div className="space-y-6">
              <div className="p-6 bg-slate-900/80 border border-slate-800/80 rounded-2xl shadow-lg space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-white">{t.focusLevelText}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {isTr
                        ? "Seviye, yapay zeka tarafından günün görev yükü analiz edilerek otomatik belirlenir."
                        : "Level is automatically calculated by AI based on your daily task load."}
                    </p>
                  </div>
                  {aiEvaluatedFocus && (
                    <span className="text-xs font-bold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/30">
                      {isTr ? `AI Değerlendirmesi: Sev. ${aiEvaluatedFocus}` : `AI Evaluation: Lvl. ${aiEvaluatedFocus}`}
                    </span>
                  )}
                </div>

                <div className="p-4 bg-gradient-to-r from-cyan-950/60 via-slate-950 to-indigo-950/60 border border-cyan-500/40 rounded-xl shadow-md">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="text-xl">🤖</span>
                      <div>
                        <h4 className="text-xs font-black text-cyan-400 uppercase tracking-wider mb-1">
                          {isTr ? "Canlı AI Üretimi Odak İpucu" : "Realtime AI Generated Tip"}
                        </h4>
                        <p className="text-xs text-slate-200 leading-relaxed font-medium">
                          {currentDayHabits.length < 4
                            ? isTr
                              ? "Zihinsel Odak analizi ve AI ipuçlarının aktifleşmesi için seçili güne en az 4 görev eklemelisiniz."
                              : "Add at least 4 tasks to the selected day to activate Mental Focus analysis and AI tips."
                            : isTipLoading
                            ? isTr
                              ? "AI anlık durumunuzu analiz ediyor ve tavsiye üretiyor..."
                              : "AI is analyzing your current state and generating a tip..."
                            : realtimeAiTip}
                        </p>
                      </div>
                    </div>
                    {aiEvaluatedFocus && (
                      <button
                        type="button"
                        onClick={() => generateRealtimeTip(aiEvaluatedFocus)}
                        className="p-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 rounded-lg text-xs font-bold transition cursor-pointer shrink-0"
                        title={isTr ? "Yeni İpucu Üret" : "Generate New Tip"}
                      >
                        🔄
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-6 bg-slate-900/80 border border-slate-800/80 rounded-2xl shadow-lg">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-lg shrink-0">🤖</span>
                    <h3 className="text-base font-bold text-white leading-snug">
                      {t.addHabitTitle}{" "}
                      <span className="text-cyan-400 whitespace-nowrap">({selectedDayShort})</span>
                    </h3>
                  </div>
                  <span className="text-xs font-bold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/20 whitespace-nowrap shrink-0">
                    {dailyAddedCount}/{getPlanLimit(userPlan)} {isTr ? "Günlük AI" : "Daily AI"}
                  </span>
                </div>
                <form onSubmit={handleAddHabitAl} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    maxLength={50}
                    placeholder={t.taskTitlePlaceholder}
                    value={newHabitTitle}
                    onChange={(e) => setNewHabitTitle(e.target.value)}
                    className="flex-1 min-w-0 px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 transition"
                  />
                  <button
                    type="submit"
                    disabled={aiScheduling}
                    className="px-5 py-3 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white font-bold rounded-xl text-xs shadow-lg shadow-cyan-500/20 transition hover:opacity-95 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    {aiScheduling ? <span>{t.addingAl}</span> : <span>{t.addHabitBtn}</span>}
                  </button>
                </form>
              </div>

              <div className="p-6 bg-slate-900/80 border border-slate-800/80 rounded-2xl shadow-lg space-y-4">
                <h3 className="text-base font-bold text-white">{isTr ? "Aktif Rutinleriniz" : "Your Active Routines"} ({selectedDayShort})</h3>
                {currentDayHabits.length === 0 ? (
                  <div className="text-center py-6 text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl">
                    {isTr ? `${selectedDayShort} günü için aktif rutin bulunmuyor.` : "No active routines for this day."}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {currentDayHabits.map((habit) => (
                      <div
                        key={habit.id}
                        className={`p-4 rounded-xl border flex flex-col gap-3 transition ${
                          habit.completed
                            ? "bg-slate-950/60 border-emerald-500/30 opacity-75"
                            : "border-slate-800 bg-slate-950"
                        }`}
                      >
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                          <div
                            onClick={() => toggleHabit(habit.id)}
                            className="flex items-center gap-3 min-w-0 flex-1 cursor-pointer"
                          >
                            <div
                              className={`w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold border shrink-0 ${
                                habit.completed
                                  ? "bg-emerald-500 border-emerald-400 text-slate-950"
                                  : "border-slate-700 bg-slate-900 text-transparent"
                              }`}
                            >
                              ✓
                            </div>
                            <div className="min-w-0 flex-1">
                              <div
                                className={`text-xs font-semibold flex items-center gap-1.5 truncate ${
                                  habit.completed ? "line-through text-slate-500" : "text-slate-200"
                                }`}
                              >
                                {habit.isManual && <span className="text-amber-400 text-[10px] font-bold">{isTr ? "[Sabit]" : "[Fixed]"}</span>}
                                {habit.title}
                              </div>
                              <div className="flex flex-wrap gap-2 mt-1.5">
                                <span className="text-[10px] text-slate-400 bg-slate-900 px-2 py-0.5 rounded whitespace-nowrap">
                                  {formatCategory(habit.category)}
                                </span>
                                <span className="text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded font-bold whitespace-nowrap">
                                  {isTr ? `Beyin Yükü: Sev. ${habit.level}` : `Brain Load: Lvl. ${habit.level}`}
                                </span>
                                <span className="text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded font-mono font-bold whitespace-nowrap">
                                  {isTr ? `Saat: ${habit.suggestedTime}` : `Time: ${habit.suggestedTime}`}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0 flex-wrap justify-end pl-8 lg:pl-0">
                            {!habit.completed && (
                              activeTimerHabit?.id === habit.id ? (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setIsTimerMinimized(false);
                                  }}
                                  className="px-2.5 py-1.5 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-500/30 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap"
                                >
                                  🟢 {isTr ? "Çalışıyor" : "Running"} ({formatSeconds(timerRemainingSec)})
                                </button>
                              ) : (
                                <span className="px-2.5 py-1.5 bg-slate-900 text-slate-400 border border-slate-800 rounded-lg text-xs font-semibold whitespace-nowrap">
                                  {getEffectiveHabitRp(habit) > 0
                                    ? `⏳ ${isTr ? "Bekleniyor" : "Scheduled"} (+${getEffectiveHabitRp(habit)} RP)`
                                    : `⏳ ${isTr ? "Bekleniyor" : "Scheduled"} (${isTr ? "Limit Dolu" : "Cap Full"})`}
                                </span>
                              )
                            )}
                            <button
                              type="button"
                              onClick={() => openEditModal(habit)}
                              className="px-2.5 py-1.5 bg-slate-800 hover:bg-cyan-500/20 text-cyan-400 border border-slate-700 font-bold rounded-lg text-xs transition cursor-pointer"
                            >
                              ✏️
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteHabit(habit.id)}
                              className="px-3 py-1.5 bg-red-500/15 hover:bg-red-500/25 border border-red-500/40 text-red-300 font-bold rounded-lg text-xs transition cursor-pointer"
                            >
                              {isTr ? "Sil" : "Delete"}
                            </button>
                          </div>
                        </div>

                        {habit.taskTip && (
                          <div className="p-3 rounded-lg bg-indigo-950/60 border border-indigo-500/30 flex items-start gap-2.5">
                            <span className="text-sm">💡</span>
                            <div>
                              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">
                                {isTr ? "AI İpucu" : "AI Task-Tip"}
                              </span>
                              <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                                {habit.taskTip}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "analytics" && (
            <div className="space-y-6">
              <div className="p-6 bg-slate-900/80 border border-slate-800/80 rounded-2xl shadow-lg space-y-6">
                <div>
                  <h3 className="text-base font-bold text-white">
                    {isTr ? "Biyometri & HRV Trend Analizi" : "Biometrics & HRV Trend Analysis"}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    {isTr
                      ? "Health Connect ve bağlı cihazlardan alınan gerçek ölçümlerle oluşturulan haftalık kalp hızı ve HRV özeti."
                      : "Weekly heart rate and HRV summary built from real measurements via Health Connect and connected wearables."}
                  </p>
                </div>

                {wearableDevice === "No wearable" && !btConnected ? (
                  <div className="bg-slate-950 border border-cyan-500/20 rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center text-center space-y-5">
                    <div className="w-14 h-14 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-2xl">
                      🔋
                    </div>
                    <div className="space-y-1 max-w-md">
                      <h4 className="text-sm font-bold text-white">
                        {isTr ? "Günlük Enerji Check-in" : "Daily Energy Check-in"}
                      </h4>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {isTr
                          ? "Akıllı saatin olmadığı için boş grafik göstermek yerine, bugünkü enerjini aşağıdan seç. AI planlamanı buna göre optimize edelim."
                          : "Since you don't have a wearable connected, pick how you feel today so AI can adapt your schedule."}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-3 w-full max-w-md">
                      {[
                        { val: 3, emoji: "😴", label: isTr ? "Yorgunum" : "Tired" },
                        { val: 6, emoji: "😐", label: isTr ? "Normal" : "Normal" },
                        { val: 9, emoji: "⚡", label: isTr ? "Dinçim" : "Energized" },
                      ].map((opt) => (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => {
                            setManualEnergy(opt.val);
                            setManualEnergySaved(true);
                            saveSettings({ manualEnergy: opt.val });
                            setTimeout(() => setManualEnergySaved(false), 2500);
                          }}
                          className={`p-3 rounded-xl border text-center transition cursor-pointer ${
                            manualEnergy === opt.val
                              ? "bg-cyan-500/20 border-cyan-400 text-white shadow-lg shadow-cyan-500/10"
                              : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                          }`}
                        >
                          <div className="text-2xl mb-1">{opt.emoji}</div>
                          <div className="text-xs font-bold">{opt.label}</div>
                        </button>
                      ))}
                    </div>

                    {manualEnergySaved && (
                      <p className="text-xs font-bold text-emerald-400">
                        {isTr ? "✓ Bugünkü enerji durumun kaydedildi!" : "✓ Today's energy saved!"}
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={() => setActiveTab("settings")}
                      className="text-[11px] text-cyan-400 hover:underline font-semibold cursor-pointer pt-1"
                    >
                      {isTr
                        ? "⌚ Akıllı saatim var, HRV modunu aç →"
                        : "⌚ I have a wearable, enable HRV mode →"}
                    </button>
                  </div>
                ) : !btConnected && !btLiveBpm ? (
                  <div className="bg-slate-950 border border-dashed border-slate-800 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl">
                      ⌚
                    </div>
                    <div className="space-y-1 max-w-md">
                      <h4 className="text-sm font-bold text-white">
                        {isTr ? "Henüz Yeterli Veri Toplanmadı" : "Not Enough Data Yet"}
                      </h4>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {isTr
                          ? "Kişisel HRV ve nabız grafiğiniz, bir akıllı saat veya nabız bandı bağlanıp ilk ölçümler alındığında otomatik olarak oluşturulacaktır."
                          : "Your personal HRV and heart rate chart will be generated automatically once a wearable is connected and starts recording."}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab("settings")}
                      className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs rounded-xl transition shadow-lg shadow-cyan-500/20 cursor-pointer"
                    >
                      {isTr ? "Ayarlardan Cihaz Bağla →" : "Connect Device in Settings →"}
                    </button>
                  </div>
                ) : (
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-xs font-bold text-emerald-400">
                          {hrvHistory.length >= 7
                            ? isTr
                              ? "Haftalık Veri Hazır (7/7 Gün)"
                              : "Weekly Data Ready (7/7 Days)"
                            : isTr
                            ? `Kalibrasyon Sürüyor (${Math.max(1, hrvHistory.length)}/7 Gün)`
                            : `Calibrating (Day ${Math.max(1, hrvHistory.length)} of 7)`}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400 font-mono">
                        {btDeviceName || (isTr ? "Bağlı Cihaz" : "Connected Device")}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-xl">
                        <span className="text-[11px] text-slate-400 block">
                          {isTr ? "Anlık Nabız" : "Live Heart Rate"}
                        </span>
                        <div className="text-2xl font-black text-cyan-400 mt-1">
                          {btLiveBpm ?? "--"} <span className="text-xs font-semibold text-slate-400">bpm</span>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-xl">
                        <span className="text-[11px] text-slate-400 block">
                          {isTr ? "Anlık RR-Aralığı (HRV)" : "Live RR-Interval (HRV)"}
                        </span>
                        <div className="text-2xl font-black text-purple-400 mt-1">
                          {btLiveHrv ?? "--"} <span className="text-xs font-semibold text-slate-400">ms</span>
                        </div>
                      </div>
                    </div>

                    {hrvHistory.length >= 2 && (
                      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
                        <div className="flex justify-between items-center text-[11px] text-slate-400 mb-3">
                          <span>{isTr ? "Günlük Ortalama Nabız (bpm)" : "Daily Avg Heart Rate (bpm)"}</span>
                          <span className="font-mono text-cyan-400">
                            {hrvHistory.length} {isTr ? "gün kayıtlı" : "days recorded"}
                          </span>
                        </div>
                        <svg className="w-full h-36 overflow-visible" viewBox="0 0 420 120">
                          <polyline
                            fill="none"
                            stroke="#22d3ee"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            points={hrvHistory
                              .map((pt, i) => {
                                const x =
                                  hrvHistory.length === 1
                                    ? 210
                                    : (i / (hrvHistory.length - 1)) * 380 + 20;
                                const clamped = Math.min(120, Math.max(40, pt.bpm));
                                const y = 100 - ((clamped - 40) / 80) * 80;
                                return `${x},${y}`;
                              })
                              .join(" ")}
                          />
                          {hrvHistory.map((pt, i) => {
                            const x =
                              hrvHistory.length === 1
                                ? 210
                                : (i / (hrvHistory.length - 1)) * 380 + 20;
                            const clamped = Math.min(120, Math.max(40, pt.bpm));
                            const y = 100 - ((clamped - 40) / 80) * 80;
                            return (
                              <g key={pt.date}>
                                <circle cx={x} cy={y} r="4.5" className="fill-cyan-400 stroke-slate-950 stroke-2" />
                                <text x={x} y={y - 8} textAnchor="middle" className="text-[9px] fill-cyan-300 font-bold">
                                  {pt.bpm}
                                </text>
                                <text x={x} y="116" textAnchor="middle" className="text-[9px] fill-slate-400">
                                  {pt.label}
                                </text>
                              </g>
                            );
                          })}
                        </svg>
                      </div>
                    )}

                    <div className="space-y-2">
                      <div className="flex justify-between text-[11px] text-slate-400">
                        <span>{isTr ? "Haftalık grafik ilerlemesi" : "Weekly chart progress"}</span>
                        <span className="font-bold text-cyan-400">
                          {Math.min(7, Math.max(1, hrvHistory.length))} / 7
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-500"
                          style={{
                            width: `${Math.min(100, (Math.max(1, hrvHistory.length) / 7) * 100)}%`,
                          }}
                        />
                      </div>
                      <p className="text-[11px] text-slate-500">
                        {isTr
                          ? "Her ölçüm bugünün ortalamasına eklenir ve cihazınızda saklanır."
                          : "Every measurement is averaged into today's entry and saved locally."}
                      </p>
                    </div>
                  </div>
                )}

                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider flex items-center gap-2 text-amber-400">
                      🛡️ {isTr ? "Tükenmişlik Erken Uyarı Sistemi (3 Günlük HRV)" : "Burnout Early Warning (3-Day HRV)"}
                    </h4>
                    {userPlan === "free" || userPlan === "basic" ? (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-400">
                        PRO
                      </span>
                    ) : burnoutStatus.ready ? (
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                          burnoutStatus.level === "high"
                            ? "bg-red-500/15 border-red-500/30 text-red-400"
                            : burnoutStatus.level === "medium"
                            ? "bg-amber-500/15 border-amber-500/30 text-amber-400"
                            : "bg-emerald-500/15 border-emerald-500/30 text-emerald-400"
                        }`}
                      >
                        {burnoutStatus.level === "high"
                          ? isTr ? "Yüksek Risk" : "High Risk"
                          : burnoutStatus.level === "medium"
                          ? isTr ? "Orta Risk" : "Moderate Risk"
                          : isTr ? "Düşük Risk" : "Low Risk"}
                      </span>
                    ) : null}
                  </div>

                  {userPlan === "free" || userPlan === "basic" ? (
                    <p className="text-xs text-slate-400">
                      {isTr
                        ? "3 günlük HRV trendine göre otomatik tükenmişlik uyarısı almak için Pro veya Plus plana geçin."
                        : "Upgrade to Pro or Plus to unlock automatic burnout alerts based on your 3-day HRV trend."}
                    </p>
                  ) : !burnoutStatus.ready ? (
                    <p className="text-xs text-slate-400">
                      {isTr
                        ? `Erken uyarı analizi için en az 3 günlük HRV ölçümü gerekiyor (${hrvHistory.filter((d) => d.hrvMs != null).length}/3 gün).`
                        : `At least 3 days of HRV data are needed (${hrvHistory.filter((d) => d.hrvMs != null).length}/3 days).`}
                    </p>
                  ) : (
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {burnoutStatus.level === "high"
                        ? isTr
                          ? `Dikkat! Son 3 günlük ortalama RR-Aralığın ${burnoutStatus.avgHrv} ms (${burnoutStatus.trend} ms değişim). Zihinsel ve fiziksel yorgunluk belirtileri artmış olabilir; bugün ağır görevleri azaltıp dinlenmeye öncelik ver.`
                          : `Warning! Your 3-day average RR-Interval is ${burnoutStatus.avgHrv} ms (${burnoutStatus.trend} ms change). Consider reducing heavy tasks and prioritizing recovery today.`
                        : burnoutStatus.level === "medium"
                        ? isTr
                          ? `Son 3 günlük ortalama RR-Aralığın ${burnoutStatus.avgHrv} ms (${burnoutStatus.trend > 0 ? "+" : ""}${burnoutStatus.trend} ms). Hafif bir yorgunluk eğilimi var; uyku ve mola aralıklarını aksatma.`
                          : `Your 3-day average RR-Interval is ${burnoutStatus.avgHrv} ms (${burnoutStatus.trend > 0 ? "+" : ""}${burnoutStatus.trend} ms). Mild fatigue trend detected; protect your sleep and breaks.`
                        : isTr
                        ? `Harika gidiyorsun! Son 3 günlük ortalama RR-Aralığın ${burnoutStatus.avgHrv} ms ve toparlanma dengen stabil görünüyor.`
                        : `Looking great! Your 3-day average RR-Interval is ${burnoutStatus.avgHrv} ms and your recovery balance is stable.`}
                    </p>
                  )}
                </div>

                <div className="p-4 bg-slate-950 border border-cyan-500/30 rounded-xl space-y-2">
                  <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                    🤖 {isTr ? "AI Biyometri Özet ve Fayda Analizi" : "AI Biometrics Summary & Insights"}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {isTr
                      ? "HRV (Kalp Hızı Değişkenliği), kalp atışları arasındaki milisaniye (ms) cinsinden küçük değişimleri ölçerek otonom sinir sisteminizin stres ve toparlanma dengesini gösterir. Daha yüksek HRV (ms) değerleri genellikle vücudunuzun fiziksel ve zihinsel yüklere uyum sağlama kapasitesinin yüksek olduğuna işaret eder."
                      : "HRV (Heart Rate Variability) measures millisecond (ms) variations between heartbeats to reflect your autonomic nervous system's stress and recovery balance. Higher HRV (ms) values generally indicate stronger recovery and adaptability."}
                  </p>
                </div>

                <div className="p-4 bg-slate-950 border border-purple-500/30 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h4 className="text-xs font-bold text-purple-400 uppercase tracking-wider flex items-center gap-2">
                      📄 {isTr ? "HRV & Sağlık PDF Raporu" : "HRV & Health PDF Report"}
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {isTr
                        ? "7 günlük nabız, RR-aralığı (HRV) ve tükenmişlik özetini PDF olarak dışa aktar."
                        : "Export your 7-day heart rate, HRV, and burnout summary as a PDF."}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleExportHrvPdf}
                    className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl transition cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    {userPlan === "plus"
                      ? isTr ? "PDF Olarak İndir" : "Export PDF"
                      : isTr ? "🔒 Plus ile İndir" : "🔒 Plus Feature"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "group" && (
            <div className="space-y-6">
              <div className="p-6 bg-slate-900/80 border border-purple-500/30 rounded-2xl shadow-xl relative overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xl">👥</span>
                      <h3 className="text-lg font-bold text-white">{t.groupTitle}</h3>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">{t.groupSub}</p>
                  </div>
                  {userPlan !== "plus" && (
                    <button
                      onClick={() => setShowUpgradeModal(true)}
                      className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs rounded-xl shadow-lg shadow-purple-500/20 hover:opacity-90 transition cursor-pointer"
                    >
                      {t.getPlus}
                    </button>
                  )}
                </div>

                <div className="relative">
                  {userPlan !== "plus" ? (
                    <div className="bg-slate-950/70 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center rounded-xl border border-purple-500/30">
                      <div className="w-14 h-14 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-2xl mb-3 shadow-lg shadow-purple-500/20">
                        🔒
                      </div>
                      <h4 className="text-base font-bold text-white mb-1">{t.lockedTitle}</h4>
                      <p className="text-xs text-slate-400 max-w-md mb-5">{t.lockedSub}</p>
                      <button
                        onClick={() => setShowUpgradeModal(true)}
                        className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold text-xs rounded-xl shadow-xl shadow-purple-500/30 transition transform hover:scale-105 cursor-pointer"
                      >
                        {t.getPlus}
                      </button>
                    </div>
                  ) : !currentRoom ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <form onSubmit={handleCreateRoom} className="p-5 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                        <h4 className="text-sm font-bold text-white">
                          {isTr ? "✨ Yeni Odak Odası Oluştur" : "✨ Create Focus Room"}
                        </h4>
                        <p className="text-[11px] text-slate-400">
                          {isTr ? "Oluşturduğun davet kodunu arkadaşlarınla paylaş (max 10 kişi)." : "Share your invite code with up to 10 friends."}
                        </p>
                        <input
                          type="text"
                          maxLength={30}
                          placeholder={isTr ? "Oda Adı (Örn: YKS Ekibi)" : "Room Name"}
                          value={roomNameInput}
                          onChange={(e) => setRoomNameInput(e.target.value)}
                          className="w-full px-3 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                        />
                        <button
                          type="submit"
                          disabled={roomLoading}
                          className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs rounded-xl cursor-pointer disabled:opacity-50"
                        >
                          {roomLoading ? "..." : isTr ? "Oda Oluştur" : "Create Room"}
                        </button>
                      </form>

                      <form onSubmit={handleJoinRoom} className="p-5 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                        <h4 className="text-sm font-bold text-white">
                          {isTr ? "🔑 Davet Kodu ile Katıl" : "🔑 Join with Invite Code"}
                        </h4>
                        <p className="text-[11px] text-slate-400">
                          {isTr ? "Arkadaşının paylaştığı 6 haneli kodu gir." : "Enter the 6-character code shared by your friend."}
                        </p>
                        <input
                          type="text"
                          maxLength={6}
                          placeholder={isTr ? "ÖRN: AB12CD" : "E.G. AB12CD"}
                          value={inviteCodeInput}
                          onChange={(e) => setInviteCodeInput(e.target.value.toUpperCase())}
                          className="w-full px-3 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white font-mono uppercase tracking-widest focus:outline-none focus:border-cyan-500"
                        />
                        <button
                          type="submit"
                          disabled={roomLoading}
                          className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl cursor-pointer disabled:opacity-50"
                        >
                          {roomLoading ? "..." : isTr ? "Odaya Katıl" : "Join Room"}
                        </button>
                      </form>

                      {roomError && (
                        <p className="md:col-span-2 text-xs font-semibold text-red-400">{roomError}</p>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="p-4 bg-slate-950 border border-purple-500/30 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h4 className="text-sm font-bold text-white">{currentRoom.name}</h4>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            {isTr ? "Davet Kodu:" : "Invite Code:"}{" "}
                            <span className="font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                              {currentRoom.invite_code}
                            </span>
                            <span className="ml-2 text-slate-500">({roomMembers.length}/10)</span>
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={handleLeaveRoom}
                            className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-bold rounded-lg cursor-pointer"
                          >
                            {isTr ? "Ayrıl" : "Leave"}
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          maxLength={40}
                          placeholder={isTr ? "Şu an ne yapıyorsun?" : "What are you working on?"}
                          value={myStatusInput}
                          onChange={(e) => setMyStatusInput(e.target.value)}
                          className="flex-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500"
                        />
                        <button
                          type="button"
                          onClick={handleUpdateMyStatus}
                          disabled={roomLoading}
                          className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl cursor-pointer whitespace-nowrap"
                        >
                          {isTr ? "Durumu Güncelle" : "Update Status"}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {roomMembers.map((member) => (
                          <div key={member.id} className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-white text-xs shrink-0">
                                {(member.display_name || "?").charAt(0).toUpperCase()}
                              </div>
                              <div className="min-w-0">
                                <h4 className="text-xs font-bold text-white truncate">{member.display_name}</h4>
                                <p className="text-[11px] text-cyan-400 font-medium mt-0.5 truncate">{member.status}</p>
                              </div>
                            </div>
                            <div className="text-right shrink-0">
                              <span className="text-[10px] bg-slate-900 text-slate-300 px-2 py-0.5 rounded border border-slate-800 block">
                                {member.focus_level}
                              </span>
                              <span className="text-[10px] text-purple-400 font-mono block mt-1">
                                {member.hrv}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="space-y-8 max-w-4xl">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs text-slate-400">
                  {isTr ? "Tüm tercihlerin otomatik olarak buluta kaydedilir." : "All preferences are automatically synced."}
                </p>
                {settingsSaved && (
                  <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold shrink-0">
                    ✓ {isTr ? "Kaydedildi" : "Saved"}
                  </span>
                )}
              </div>

              <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-6">
                <h3 className="text-sm font-bold text-cyan-400 tracking-wider">{t.sec1Title}</h3>
                <div className="flex items-center justify-between gap-4 opacity-75">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-sm font-bold text-white">{t.appleHealth}</h4>
                      <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-[10px] font-bold shrink-0">
                        {isTr ? "Yakında" : "Coming Soon"}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {isTr
                        ? "Mobil uygulama (iOS & Android) ile yakında aktif olacak."
                        : "Available soon with the mobile app (iOS & Android)."}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled
                    className="w-11 h-6 rounded-full relative p-1 shrink-0 bg-slate-800 cursor-not-allowed opacity-60"
                    title={isTr ? "Mobil uygulama ile yakında" : "Coming soon with mobile app"}
                  >
                    <div className="w-4 h-4 rounded-full bg-slate-400 translate-x-0" />
                  </button>
                </div>
                <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-800/80">
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-white">{t.autoFocus}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">{t.autoFocusSub}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const next = !autoFocusSync;
                      setAutoFocusSync(next);
                      saveSettings({ autoFocusSync: next });
                    }}
                    className={`w-11 h-6 rounded-full transition-colors relative p-1 cursor-pointer shrink-0 ${autoFocusSync ? "bg-cyan-500" : "bg-slate-800"}`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform ${autoFocusSync ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                </div>

                <div className="pt-4 border-t border-slate-800/80">
                  <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start sm:items-center gap-3 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg border shrink-0 ${
                            btConnected
                              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                              : wearableDevice && wearableDevice !== "No wearable"
                              ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                              : "bg-slate-900 border-slate-800 text-slate-500"
                          }`}
                        >
                          ⌚
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-xs font-bold text-white break-words">
                              {btConnected
                                ? btDeviceName
                                : wearableDevice && wearableDevice !== "No wearable"
                                ? wearableDevice
                                : isTr
                                ? "Cihaz Bağlı Değil"
                                : "No Device Connected"}
                            </h4>
                            {btConnected ? (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold animate-pulse shrink-0">
                                ● {isTr ? "Canlı" : "Live"}
                              </span>
                            ) : wearableDevice && wearableDevice !== "No wearable" ? (
                              <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-[10px] font-bold shrink-0">
                                {isTr ? "Kayıtlı" : "Paired"}
                              </span>
                            ) : null}
                          </div>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                            {btConnected
                              ? `${isTr ? "Anlık Veri:" : "Live Data:"} ${btLiveBpm ? `${btLiveBpm} bpm` : "--"}${
                                  btLiveHrv ? ` • RR: ${btLiveHrv} ms` : ""
                                }`
                              : wearableDevice && wearableDevice !== "No wearable"
                              ? isTr
                                ? "Health Connect uyumlu. Canlı veriler Android uygulamasında otomatik senkronize edilir."
                                : "Health Connect compatible. Live data syncs automatically on the Android app."
                              : isTr
                              ? "Saat, yüzük veya nabız bandı bağlandığında modeli ve Health Connect uyumluluğu burada otomatik görünür."
                              : "Device model and Health Connect compatibility appear automatically once paired."}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
                        {btConnected ? (
                          <button
                            type="button"
                            onClick={handleDisconnectBluetooth}
                            className="w-full sm:w-auto px-4 py-2.5 bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-red-400 font-bold text-xs rounded-xl transition cursor-pointer whitespace-nowrap"
                          >
                            {isTr ? "Bağlantıyı Kes" : "Disconnect"}
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={handleConnectBluetooth}
                            disabled={btConnecting}
                            className="flex-1 sm:flex-none px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs rounded-xl transition shadow-lg shadow-cyan-500/20 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                          >
                            {btConnecting
                              ? isTr
                                ? "Aranıyor..."
                                : "Scanning..."
                              : isTr
                              ? "Bluetooth ile Bağla"
                              : "Connect via Bluetooth"}
                          </button>
                        )}
                      </div>
                    </div>

                    {btError && (
                      <p className="text-[11px] text-amber-400 font-medium">{btError}</p>
                    )}
                    <div className="pt-3 border-t border-slate-800/80">
                      <ConnectWearableButton />
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-2xl">
                <button
                  type="button"
                  onClick={() => setIsCircadianOpen(!isCircadianOpen)}
                  className="w-full flex items-center justify-between gap-3 cursor-pointer text-left group"
                >
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <h3 className="text-sm font-bold text-cyan-400 tracking-wider">{t.sec2Title}</h3>
                    {!isCircadianOpen && (
                      <div className="hidden sm:flex items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-full bg-slate-950/80 border border-slate-800 text-[10px] font-medium text-slate-300 whitespace-nowrap">
                          🌙 {sleepTarget.replace(" Hours", "h")}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-slate-950/80 border border-slate-800 text-[10px] font-medium text-slate-300 whitespace-nowrap">
                          ☕ {caffeineBuffer.split(" ")[0]}h
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-slate-950/80 border border-slate-800 text-[10px] font-medium text-slate-300 whitespace-nowrap">
                          🌍 {formatTzLabel(timezone)}
                        </span>
                      </div>
                    )}
                  </div>
                  <div
                    className={`w-7 h-7 rounded-full bg-slate-950/80 border border-slate-800 group-hover:border-cyan-500/40 flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isCircadianOpen ? "rotate-180 border-cyan-500/40" : "rotate-0"
                    }`}
                  >
                    <svg
                      className="w-4 h-4 text-cyan-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                {isCircadianOpen && (
                  <div className="space-y-6 mt-6 pt-5 border-t border-slate-800/80">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="relative">
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="text-xs font-bold text-white">{t.sleepTargetTitle}</h4>
                          <span className="text-xs text-cyan-400 font-bold">{sleepTarget}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setOpenDropdown(openDropdown === "sleep" ? null : "sleep")}
                          className="w-full px-4 py-3 bg-slate-950/90 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-xl flex items-center justify-between text-xs font-bold text-cyan-400 transition cursor-pointer"
                        >
                          <span>{sleepTarget}</span>
                          <span className={`transition-transform duration-200 ${openDropdown === "sleep" ? "rotate-180" : ""}`}>
                            ▾
                          </span>
                        </button>
                        {openDropdown === "sleep" && (
                          <div className="absolute left-0 right-0 mt-2 z-30 bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 rounded-2xl shadow-2xl p-1.5 max-h-56 overflow-y-auto space-y-1">
                            {sleepOptions.map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => {
                                  setSleepTarget(opt);
                                  saveSettings({ sleepTarget: opt });
                                  setOpenDropdown(null);
                                }}
                                className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center justify-between ${
                                  sleepTarget === opt
                                    ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"
                                    : "text-slate-300 hover:bg-slate-800"
                                }`}
                              >
                                <span>{opt}</span>
                                {sleepTarget === opt && <span>✓</span>}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="relative">
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="text-xs font-bold text-white">{t.caffeineTitle}</h4>
                          <span className="text-xs text-cyan-400 font-bold">{caffeineBuffer.split(" ")[0]}h</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setOpenDropdown(openDropdown === "caffeine" ? null : "caffeine")}
                          className="w-full px-4 py-3 bg-slate-950/90 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-xl flex items-center justify-between text-xs font-bold text-cyan-400 transition cursor-pointer"
                        >
                          <span>{caffeineBuffer.split(" ")[0]} {t.hoursBeforeSleep}</span>
                          <span className={`transition-transform duration-200 ${openDropdown === "caffeine" ? "rotate-180" : ""}`}>
                            ▾
                          </span>
                        </button>
                        {openDropdown === "caffeine" && (
                          <div className="absolute left-0 right-0 mt-2 z-30 bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 rounded-2xl shadow-2xl p-1.5 max-h-56 overflow-y-auto space-y-1">
                            {caffeineOptions.map((hr) => {
                              const val = `${hr.toFixed(1)} ${t.hoursBeforeSleep}`;
                              const isSelected = caffeineBuffer.startsWith(hr.toFixed(1));
                              return (
                                <button
                                  key={hr}
                                  type="button"
                                  onClick={() => {
                                    setCaffeineBuffer(val);
                                    saveSettings({ caffeineBuffer: val });
                                    setOpenDropdown(null);
                                  }}
                                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center justify-between ${
                                    isSelected
                                      ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"
                                      : "text-slate-300 hover:bg-slate-800"
                                  }`}
                                >
                                  <span>{val}</span>
                                  {isSelected && <span>✓</span>}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="p-3 bg-indigo-950/40 border border-indigo-500/20 rounded-xl text-[11px] text-indigo-200">
                      ☕ {isTr
                        ? `Aktif Özet: ${sleepTarget.replace("Hours", "saat")} uyku hedefi için önerilen uyku saatin ${recommendedBedTime}, kafeini kesmen gereken saat ${recommendedCaffeineCutoff}.`
                        : `Active Summary: For your ${sleepTarget} goal, recommended bedtime is ${recommendedBedTime} and caffeine cutoff is ${recommendedCaffeineCutoff}.`}
                    </div>

                    <div className="relative">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="text-sm font-bold text-white">{t.timezoneTitle}</h4>
                        <span className="text-xs text-cyan-400 font-bold">{formatTzLabel(timezone)}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(openDropdown === "timezone" ? null : "timezone")}
                        className="w-full px-4 py-3 bg-slate-950/90 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-xl flex items-center justify-between text-xs font-bold text-cyan-400 transition cursor-pointer"
                      >
                        <span>{formatTzLabel(timezone)}</span>
                        <span className={`transition-transform duration-200 ${openDropdown === "timezone" ? "rotate-180" : ""}`}>
                          ▾
                        </span>
                      </button>

                      {openDropdown === "timezone" && (
                        <div className="absolute left-0 right-0 mt-2 z-30 bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 rounded-2xl shadow-2xl p-1.5 max-h-56 overflow-y-auto space-y-1">
                          {timezoneOptions.map((opt) => (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => {
                                setTimezone(opt.value);
                                saveSettings({ timezone: opt.value });
                                setOpenDropdown(null);
                              }}
                              className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center justify-between ${
                                timezone === opt.value
                                  ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"
                                  : "text-slate-300 hover:bg-slate-800"
                              }`}
                            >
                              <span>{opt.label}</span>
                              {timezone === opt.value && <span>✓</span>}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-800/80">
                      <div className="min-w-0">
                        <h4 className="text-sm font-bold text-white">{t.aiVoiceTitle}</h4>
                        <p className="text-xs text-slate-400 mt-0.5">{t.aiVoiceSub}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const next = !aiVoiceBriefing;
                          setAiVoiceBriefing(next);
                          saveSettings({ aiVoiceBriefing: next });
                        }}
                        className={`w-11 h-6 rounded-full transition-colors relative p-1 cursor-pointer shrink-0 ${aiVoiceBriefing ? "bg-cyan-500" : "bg-slate-800"}`}
                      >
                        <div className={`w-4 h-4 rounded-full bg-white transition-transform ${aiVoiceBriefing ? "translate-x-5" : "translate-x-0"}`} />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-4">
                <h3 className="text-sm font-bold text-cyan-400 tracking-wider">{t.sec3Title}</h3>
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-1">
                  <div className="text-xs font-bold text-white">{t.linkedAccounts}</div>
                  <div className="text-xs text-slate-300">{t.connectedAs} <span className="text-cyan-400">{userEmail}</span></div>
                  <div className="text-[10px] text-slate-500">{t.demoSession}</div>
                </div>
                <div className="space-y-2 text-xs font-medium">
                  <button
                    type="button"
                    onClick={() => setOpenSettingPanel(openSettingPanel === "notifications" ? null : "notifications")}
                    className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl flex justify-between items-center hover:border-cyan-500 transition cursor-pointer text-left"
                  >
                    <span className="text-slate-300">{t.notifications}</span>
                    <span className="text-cyan-400 font-bold">
                      {openSettingPanel === "notifications" ? (isTr ? "Kapat ↑" : "Close ↑") : (isTr ? "Yapılandır ↓" : "Configure ↓")}
                    </span>
                  </button>
                  {openSettingPanel === "notifications" && (
                    <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-xl text-[11px] text-slate-300">
                      {isTr ? "E-posta ve tarayıcı içi hatırlatıcılar aktif. Rutin başlangıç ve bitişlerinde otomatik bildirim gönderilir." : "Email and browser notifications are active when routines start and finish."}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => window.open(`/${locale}/privacy`, "_blank")}
                    className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl flex justify-between items-center hover:border-cyan-500 transition cursor-pointer text-left"
                  >
                    <span className="text-slate-300">{t.privacy}</span>
                    <span className="text-cyan-400 font-bold">{isTr ? "Görüntüle ↗" : "View ↗"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOpenSettingPanel(openSettingPanel === "support" ? null : "support")}
                    className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl flex justify-between items-center hover:border-cyan-500 transition cursor-pointer text-left"
                  >
                    <span className="text-slate-300">{t.helpSupport}</span>
                    <span className="text-cyan-400 font-bold">
                      {openSettingPanel === "support" ? (isTr ? "Kapat ↑" : "Close ↑") : (isTr ? "İletişim ↓" : "Contact ↓")}
                    </span>
                  </button>
                  {openSettingPanel === "support" && (
                    <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-xl text-[11px] text-slate-300">
                      {isTr
                        ? "Destek için: akeonsupport@gmail.com adresine yazabilirsin."
                        : "For support, reach out to akeonsupport@gmail.com."}
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-bold text-cyan-400 tracking-wider">{t.membershipHeader}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {t.activePlan}: <span className="text-white font-bold uppercase">{(userPlan === 'free' || userPlan === 'basic') ? 'Basic ($0)' : userPlan}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-3 bg-slate-950 px-3 py-2 border border-slate-800 rounded-xl shrink-0">
                    <span className={`text-xs font-bold whitespace-nowrap ${!isAnnual ? "text-cyan-400" : "text-slate-400"}`}>
                      {t.monthly}
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsAnnual(!isAnnual)}
                      className={`w-11 h-6 rounded-full transition-colors relative p-1 cursor-pointer shrink-0 ${isAnnual ? "bg-emerald-500" : "bg-slate-800"}`}
                    >
                      <div className={`w-4 h-4 rounded-full bg-white transition-transform ${isAnnual ? "translate-x-5" : "translate-x-0"}`} />
                    </button>
                    <span className={`text-xs font-bold flex items-center gap-1.5 whitespace-nowrap ${isAnnual ? "text-emerald-400" : "text-slate-400"}`}>
                      <span>{t.annual}</span>
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30 whitespace-nowrap">
                        {t.save20}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className={`p-6 rounded-2xl border-2 relative flex flex-col justify-between transition-all ${userPlan === "pro" ? "border-cyan-400 bg-slate-950 shadow-lg shadow-cyan-500/10" : isAnnual ? "border-emerald-500/60 bg-slate-950 shadow-lg shadow-emerald-500/10" : "border-cyan-500/50 bg-slate-950/80"}`}>
                    <span className="absolute -top-3 right-4 bg-cyan-400 text-slate-950 font-black text-[10px] px-3 py-0.5 rounded-full uppercase tracking-wider shadow-md">
                      {t.mostPopular}
                    </span>
                    <div>
                      <h4 className="text-sm font-black text-cyan-400 tracking-wider">{t.proTitle}</h4>
                      <div className="my-5">
                        <div className="flex items-baseline gap-2.5 flex-wrap">
                          {isAnnual && (
                            <span className="text-xl font-bold text-slate-500 line-through decoration-red-500/80 decoration-2">
                              $5
                            </span>
                          )}
                          <span
                            className={`text-4xl font-black transition-all duration-300 ${
                              isAnnual ? "text-emerald-400 scale-105 origin-left" : "text-white"
                            }`}
                          >
                            {isAnnual ? "$4" : "$5"}
                          </span>
                          <span className="text-xs text-slate-400 font-medium">{t.perMonth}</span>
                        </div>
                        {isAnnual && (
                          <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold">
                            <span>{isTr ? "🔥 Yıllık $12 tasarruf" : "🔥 Save $12/year"}</span>
                            <span className="text-slate-400 font-normal">($48/{isTr ? "yıl" : "yr"})</span>
                          </div>
                        )}
                      </div>
                      <div className="text-xs font-bold text-slate-200 mt-4 mb-3 flex items-center gap-1.5">
                        {t.proHeader}
                      </div>
                      <ul className="text-xs text-slate-300 space-y-2.5">
                        <li className="flex items-start gap-2"><span className="text-cyan-400">✓</span> {t.proF1}</li>
                        <li className="flex items-start gap-2"><span className="text-cyan-400">✓</span> {t.proF2}</li>
                        <li className="flex items-start gap-2"><span className="text-cyan-400">✓</span> {t.proF3}</li>
                        <li className="flex items-start gap-2"><span className="text-cyan-400">✓</span> {t.proF4}</li>
                        <li className="flex items-start gap-2"><span className="text-cyan-400">✓</span> {t.proF5}</li>
                        <li className="flex items-start gap-2"><span className="text-cyan-400">✓</span> {t.proF6}</li>
                      </ul>
                    </div>
                    <button
                      disabled={userPlan === "pro" || userPlan === "plus"}
                      onClick={() => handleChangePlan("pro")}
                      className="mt-6 w-full py-3 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-extrabold rounded-xl text-xs transition shadow-lg shadow-cyan-400/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {userPlan === "pro"
                        ? t.activePlan
                        : userPlan === "plus"
                        ? (isTr ? "Daha Üst Plan Aktif" : "Higher Plan Active")
                        : t.trialBtn}
                    </button>
                  </div>

                  <div className={`p-6 rounded-2xl border-2 relative flex flex-col justify-between transition-all ${userPlan === "plus" ? "border-purple-500 bg-slate-950 shadow-lg shadow-purple-500/10" : isAnnual ? "border-emerald-500/60 bg-slate-950 shadow-lg shadow-emerald-500/10" : "border-purple-500/40 bg-slate-950/80"}`}>
                    <div>
                      <h4 className="text-sm font-black text-purple-400 tracking-wider">{t.plusTitle}</h4>
                      <div className="my-5">
                        <div className="flex items-baseline gap-2.5 flex-wrap">
                          {isAnnual && (
                            <span className="text-xl font-bold text-slate-500 line-through decoration-red-500/80 decoration-2">
                              $8
                            </span>
                          )}
                          <span
                            className={`text-4xl font-black transition-all duration-300 ${
                              isAnnual ? "text-emerald-400 scale-105 origin-left" : "text-white"
                            }`}
                          >
                            {isAnnual ? "$6.4" : "$8"}
                          </span>
                          <span className="text-xs text-slate-400 font-medium">{t.perMonth}</span>
                        </div>
                        {isAnnual && (
                          <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold">
                            <span>{isTr ? "🔥 Yıllık $19.2 tasarruf" : "🔥 Save $19.2/year"}</span>
                            <span className="text-slate-400 font-normal">($76.8/{isTr ? "yıl" : "yr"})</span>
                          </div>
                        )}
                      </div>
                      <div className="text-xs font-bold text-slate-200 mt-4 mb-3 flex items-center gap-1.5">
                        {t.plusHeader}
                      </div>
                      <ul className="text-xs text-slate-300 space-y-2.5">
                        <li className="flex items-start gap-2"><span className="text-purple-400">✓</span> {t.plusF1}</li>
                        <li className="flex items-start gap-2 opacity-60"><span className="text-purple-400">⏳</span> {t.plusF2}</li>
                        <li className="flex items-start gap-2"><span className="text-purple-400">✓</span> {t.plusF3}</li>
                        <li className="flex items-start gap-2 opacity-60"><span className="text-purple-400">⏳</span> {t.plusF4}</li>
                        <li className="flex items-start gap-2"><span className="text-purple-400">✓</span> {t.plusF5}</li>
                      </ul>
                    </div>
                    <button
                      disabled={userPlan === "plus"}
                      onClick={() => handleChangePlan("plus")}
                      className="mt-6 w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold rounded-xl text-xs transition shadow-lg shadow-purple-500/20 disabled:opacity-50 cursor-pointer"
                    >
                      {userPlan === "plus" ? t.activePlan : t.getPlusBtn}
                    </button>
                  </div>
                </div>

                {userPlan !== "free" && userPlan !== "basic" && (
                  <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h4 className="text-xs font-bold text-slate-300">
                        {isTr ? "Planı Düşür veya İptal Et" : "Downgrade or Cancel Plan"}
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        {isTr
                          ? "Mevcut ücretli planınızdan Basic ($0) planına geçmek için buradan işlem yapabilirsiniz."
                          : "Switch from your current paid plan back to Basic ($0)."}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setDowngradeReason("");
                        setDowngradeNote("");
                        setShowDowngradeModal(true);
                      }}
                      className="px-4 py-2 bg-slate-950 hover:bg-red-500/10 border border-slate-800 hover:border-red-500/30 text-slate-400 hover:text-red-400 text-xs font-bold rounded-xl transition cursor-pointer shrink-0"
                    >
                      {isTr ? "Basic Planına Düşür" : "Downgrade to Basic"}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      {editingHabit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-white">✏️ {isTr ? "Rutini Düzenle" : "Edit Routine"}</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  {isTr ? "Görev Adı (Max 50 kr.)" : "Task Title (Max 50 chars)"}
                </label>
                <input
                  type="text"
                  maxLength={50}
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400 truncate"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  {isTr ? "Saat Aralığı (Başlangıç ve Bitiş)" : "Time Range (Start & End)"}
                </label>
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 p-2 rounded-xl">
                  <input
                    type="time"
                    value={editStart}
                    onChange={(e) => setEditStart(e.target.value)}
                    className="bg-transparent text-center text-xs text-amber-400 font-mono focus:outline-none w-full cursor-pointer"
                  />
                  <span className="text-xs text-slate-500">-</span>
                  <input
                    type="time"
                    value={editEnd}
                    onChange={(e) => setEditEnd(e.target.value)}
                    className="bg-transparent text-center text-xs text-amber-400 font-mono focus:outline-none w-full cursor-pointer"
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingHabit(null)}
                className="px-4 py-2 bg-slate-800 text-slate-400 rounded-xl text-xs cursor-pointer"
              >
                {isTr ? "İptal" : "Cancel"}
              </button>
              <button
                type="button"
                onClick={handleSaveEdit}
                className="px-4 py-2 bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs cursor-pointer"
              >
                {isTr ? "Kaydet" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}

      {showUpgradeModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setShowUpgradeModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
            >
              ✕
            </button>
            <h3 className="text-xl font-bold text-white mb-2 text-center">
              {isTr ? "Üyeliğini Yükselt" : "Upgrade Your Membership"}
            </h3>
            <p className="text-xs text-slate-400 text-center mb-6">
              {isTr
                ? "Bio-Sync, Tükenmişlik Erken Uyarı ve Sınırsız AI Rutin Danışmanı özelliklerini aç."
                : "Unlock Bio-Sync, Burnout Early Warning & Unlimited AI Routine Advisor."}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div
                className={`p-4 bg-slate-950 border rounded-xl flex flex-col justify-between ${
                  userPlan === "pro" ? "border-cyan-400" : "border-cyan-500/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-bold text-cyan-400 text-sm">PRO ($5/mo)</h4>
                    {userPlan === "pro" && (
                      <span className="text-[10px] font-bold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded-full">
                        {t.activePlan}
                      </span>
                    )}
                  </div>
                  <ul className="text-[11px] text-slate-300 space-y-1 my-3">
                    <li>✓ {isTr ? "Günlük 10 Etkinlik" : "Up to 10 Daily Events"}</li>
                    <li>✓ {isTr ? "Tükenmişlik Uyarı Sistemi" : "Burnout Warning System"}</li>
                  </ul>
                </div>
                <button
                  disabled={userPlan === "pro" || userPlan === "plus"}
                  onClick={() => handleChangePlan("pro")}
                  className="w-full py-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold rounded-lg text-xs cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {userPlan === "pro"
                    ? t.activePlan
                    : userPlan === "plus"
                    ? (isTr ? "Daha Üst Plan Aktif" : "Higher Plan Active")
                    : isTr
                    ? "7 Günlük Denemeyi Başlat"
                    : "Start 7-Day Trial"}
                </button>
              </div>
              <div
                className={`p-4 bg-slate-950 border rounded-xl flex flex-col justify-between ${
                  userPlan === "plus" ? "border-purple-400" : "border-purple-500/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-bold text-purple-400 text-sm">PLUS ($8/mo)</h4>
                    {userPlan === "plus" && (
                      <span className="text-[10px] font-bold bg-purple-500/15 text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded-full">
                        {t.activePlan}
                      </span>
                    )}
                  </div>
                  <ul className="text-[11px] text-slate-300 space-y-1 my-3">
                    <li>✓ {isTr ? "Günlük 25 Etkinlik" : "Up to 25 Daily Events"}</li>
                    <li>✓ {isTr ? "Sosyal Grup Odaları" : "Social Party Rooms"}</li>
                  </ul>
                </div>
                <button
                  disabled={userPlan === "plus"}
                  onClick={() => handleChangePlan("plus")}
                  className="w-full py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg text-xs cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {userPlan === "plus" ? t.activePlan : isTr ? "Plus'a Geç" : "Get Plus"}
                </button>
              </div>
            </div>
            <button
              onClick={() => setShowUpgradeModal(false)}
              className="w-full text-center text-xs text-slate-500 hover:text-slate-300 cursor-pointer"
            >
              {isTr ? "Kapat" : "Close"}
            </button>
          </div>
        </div>
      )}

      {showDowngradeModal && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-5 relative">
            <button
              onClick={() => setShowDowngradeModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
            >
              ✕
            </button>

            <div className="text-center space-y-2">
              <div className="w-12 h-12 mx-auto rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-2xl">
                😔
              </div>
              <h3 className="text-lg font-bold text-white">
                {isTr ? "Ayrıldığını Görmek Üzücü" : "We're Sorry to See You Go"}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {isTr
                  ? `${userPlan.toUpperCase()} planındaki avantajlarını kaybedeceksin. Akeon'u geliştirmemiz için neden plan düşürmek istediğini paylaşır mısın?`
                  : `You'll lose access to your ${userPlan.toUpperCase()} perks. Could you tell us why you're downgrading?`}
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 block">
                {isTr ? "Neden ayrılmak istiyorsun?" : "Reason for downgrading"}
              </label>
              <select
                value={downgradeReason}
                onChange={(e) => setDowngradeReason(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="">{isTr ? "Bir neden seç..." : "Select a reason..."}</option>
                <option value="price">{isTr ? "Fiyat yüksek geldi" : "Too expensive"}</option>
                <option value="usage">{isTr ? "Yeterince sık kullanmıyorum" : "Not using it enough"}</option>
                <option value="features">{isTr ? "Beklediğim özellikler yok" : "Missing features I need"}</option>
                <option value="bugs">{isTr ? "Teknik sorunlar yaşadım" : "Experienced technical issues"}</option>
                <option value="other">{isTr ? "Diğer" : "Other"}</option>
              </select>

              <textarea
                rows={3}
                maxLength={250}
                placeholder={
                  isTr
                    ? "İstersen bize kısa bir not bırak (isteğe bağlı)..."
                    : "Leave us a short note (optional)..."
                }
                value={downgradeNote}
                onChange={(e) => setDowngradeNote(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500 resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowDowngradeModal(false)}
                className="flex-1 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl cursor-pointer transition"
              >
                {isTr ? "Planımda Kal" : "Keep My Plan"}
              </button>
              <button
                type="button"
                disabled={!downgradeReason}
                onClick={async () => {
                  try {
                    const { data: { session } } = await supabase.auth.getSession();
                    const res = await fetch("/api/paddle/cancel", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${session?.access_token || ""}`,
                      },
                      body: JSON.stringify({
                        reason: downgradeReason,
                        note: downgradeNote.trim(),
                      }),
                    });

                    if (!res.ok) {
                      alert(isTr ? "Abonelik iptal edilirken bir hata oluştu." : "Failed to cancel subscription.");
                      return;
                    }

                    await supabase.auth.refreshSession();
                    setUserPlan("free");
                    localStorage.setItem("omni_user_plan", "free");
                    setShowDowngradeModal(false);
                    setShowUpgradeModal(false);
                    setUpdateMsg(
                      isTr
                        ? "Aboneliğiniz iptal edildi ve planınız Basic olarak güncellendi."
                        : "Your subscription has been canceled and updated to Basic."
                    );
                  } catch (err) {
                    console.error(err);
                    alert(isTr ? "Bağlantı hatası oluştu." : "A connection error occurred.");
                  }
                }}
                className="flex-1 py-2.5 bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-red-400 font-bold text-xs rounded-xl cursor-pointer transition disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {isTr ? "Onayla ve Basic'e Geç" : "Confirm Downgrade"}
              </button>
            </div>
          </div>
        </div>
      )}

      {showDailyModal && canClaimDaily && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-sm w-full p-6 shadow-2xl text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-3xl animate-bounce">
              🎁
            </div>
            <div>
              <h3 className="text-lg font-black text-white">
                {isTr ? "Günlük Giriş Ödülü!" : "Daily Login Reward!"}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {isTr
                  ? "Ritim serini koruduğun için bugünkü ödülün hazır."
                  : "Thanks for keeping your rhythm! Claim today's reward."}
              </p>
            </div>
            <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl">
              <div className="text-3xl font-black text-amber-400">+{dailyRewardAmount} RP</div>
              <div className="text-[11px] text-slate-400 mt-1">
                {isTr ? "Mevcut Seri:" : "Current Streak:"} 🔥 {loginStreak + 1} {isTr ? "gün" : "days"}
              </div>
            </div>
            <button
              type="button"
              onClick={handleClaimDailyReward}
              className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black rounded-xl text-xs transition cursor-pointer shadow-lg shadow-amber-500/20"
            >
              {isTr ? "Ödülü Al" : "Claim Reward"}
            </button>
          </div>
        </div>
      )}

      <div
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
          showShopModal
            ? "opacity-100 pointer-events-auto bg-slate-950/80 backdrop-blur-md"
            : "opacity-0 pointer-events-none bg-slate-950/0 backdrop-blur-none"
        }`}
        onClick={() => setShowShopModal(false)}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`bg-slate-900/95 border border-amber-500/30 rounded-3xl max-w-xl w-full p-6 shadow-2xl shadow-amber-500/10 space-y-5 relative max-h-[90vh] overflow-y-auto transition-all duration-300 ease-out ${
            showShopModal
              ? "opacity-100 scale-100 translate-y-0"
              : "opacity-0 scale-95 translate-y-6"
          }`}
        >
          <button
            type="button"
            onClick={() => setShowShopModal(false)}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition cursor-pointer"
          >
            ✕
          </button>

          <div className="flex items-center justify-between pr-10">
            <div>
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-400" />
                {isTr ? "Avatar & Rozet Mağazası" : "Avatar & Badge Shop"}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {isTr
                  ? "Rutin tamamlayarak ve günlük giriş yaparak kazandığın RP puanlarını harca."
                  : "Spend RP earned from daily logins and completed routines."}
              </p>
            </div>
            <div className="px-3.5 py-1.5 bg-gradient-to-r from-amber-500/20 to-orange-500/10 border border-amber-500/40 rounded-xl text-xs font-black text-amber-400 shrink-0 shadow-lg shadow-amber-500/10">
              💎 {ritimPoints} RP
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {avatarShopItems.map((item) => {
              const isOwned = ownedAvatars.includes(item.id);
              const isEquipped = equippedAvatar === item.id;
              const canAfford = ritimPoints >= item.price;

              return (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl border flex items-center justify-between gap-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                    isEquipped
                      ? "bg-slate-950/90 border-emerald-500/60 shadow-emerald-500/10"
                      : "bg-slate-950/70 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-11 h-11 rounded-full bg-gradient-to-tr ${item.color} flex items-center justify-center shadow-md shrink-0 ring-2 ${item.ring}`}
                    >
                      <item.Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white leading-tight">{item.name}</div>
                      <div className="text-[11px] font-bold text-amber-400 mt-0.5">
                        {isOwned ? (isTr ? "Sahipsin" : "Owned") : `💎 ${item.price} RP`}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={isEquipped || (!isOwned && !canAfford)}
                    onClick={() => handleBuyOrEquipAvatar(item)}
                    className={`px-3.5 py-1.5 rounded-xl text-[11px] font-bold transition-all duration-200 shrink-0 cursor-pointer disabled:cursor-not-allowed active:scale-95 ${
                      isEquipped
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                        : isOwned
                        ? "bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-md shadow-cyan-500/20"
                        : canAfford
                        ? "bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md shadow-amber-500/20"
                        : "bg-slate-800 text-slate-500"
                    }`}
                  >
                    {isEquipped
                      ? isTr ? "Kuşanıldı" : "Equipped"
                      : isOwned
                      ? isTr ? "Kuşan" : "Equip"
                      : isTr ? "Satın Al" : "Buy"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {activeTimerHabit && !isTimerMinimized && (
        <div
          onClick={() => setIsTimerMinimized(true)}
          className="fixed inset-0 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-900 border border-emerald-500/40 rounded-2xl max-w-sm w-full p-6 shadow-2xl text-center space-y-5 relative"
          >
            <button
              type="button"
              onClick={() => setIsTimerMinimized(true)}
              title={isTr ? "Arka Plana Al" : "Minimize"}
              className="absolute top-4 right-4 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-bold transition cursor-pointer"
            >
              —
            </button>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full">
                {isTr ? "Odak Modu Aktif" : "Focus Mode Active"}
              </span>
              <h3 className="text-base font-bold text-white mt-3 truncate">
                {activeTimerHabit.title}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {getEffectiveHabitRp(activeTimerHabit) > 0
                  ? isTr
                    ? `Süre dolduğunda +${getEffectiveHabitRp(activeTimerHabit)} RP kazanacaksın`
                    : `Earn +${getEffectiveHabitRp(activeTimerHabit)} RP when finished`
                  : isTr
                  ? `Günlük ${getDailyRpLimit(userPlan)} RP limitine ulaştın`
                  : `Daily ${getDailyRpLimit(userPlan)} RP cap reached`}
              </p>
            </div>

            <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl">
              <div className="text-5xl font-black font-mono text-emerald-400 tracking-wider">
                {formatSeconds(timerRemainingSec)}
              </div>
              <div className="text-[11px] text-slate-500 mt-2">
                {getHabitDurationMinutes(activeTimerHabit)} {isTr ? "dakikalık oturum" : "min session"}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleToggleTimerRun}
                className="flex-1 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl cursor-pointer transition"
              >
                {isTimerRunning
                  ? isTr ? "Duraklat" : "Pause"
                  : isTr ? "Devam Et" : "Resume"}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm(isTr ? "Oturumu iptal edersen RP kazanamazsın. Emin misin?" : "Cancel session without earning RP?")) {
                    setIsTimerRunning(false);
                    setActiveTimerHabit(null);
                    setIsTimerMinimized(true);
                    syncTimerToCloud(null);
                  }
                }}
                className="flex-1 py-2.5 bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-red-400 font-bold text-xs rounded-xl cursor-pointer transition"
              >
                {isTr ? "İptal Et" : "Cancel"}
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTimerHabit && isTimerMinimized && (
        <div
          onClick={() => setIsTimerMinimized(false)}
          className="fixed bottom-4 right-4 z-50 bg-slate-900/95 backdrop-blur-md border border-emerald-500/40 rounded-2xl px-4 py-3 shadow-2xl shadow-emerald-500/10 flex items-center gap-3 cursor-pointer hover:border-emerald-400 transition"
        >
          <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${isTimerRunning ? "bg-emerald-400 animate-pulse" : "bg-amber-400"}`} />
          <div className="min-w-0">
            <div className="text-[11px] font-bold text-white truncate max-w-[140px]">
              {activeTimerHabit.title}
            </div>
            <div className="text-sm font-black font-mono text-emerald-400 leading-tight">
              {formatSeconds(timerRemainingSec)}
            </div>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleToggleTimerRun();
            }}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-cyan-400 rounded-lg text-xs font-bold cursor-pointer"
          >
            {isTimerRunning ? "⏸" : "▶"}
          </button>
        </div>
      )}

    </div>
  );
}
