"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

const CONTENT = {
  tr: {
    subtitle: "Hesabınıza giriş yapın",
    googleBtn: "Google ile Devam Et",
    orEmail: "veya e-posta ile",
    emailLabel: "E-Posta Adresi",
    emailPlaceholder: "ornek@gmail.com",
    passwordLabel: "Şifre",
    forgotPassword: "Şifremi Unuttum?",
    loginBtn: "Giriş Yap",
    loggingIn: "Doğrulanıyor...",
    invalidCreds: "E-posta adresi veya şifre hatalı!",
    googleError: "Google ile giriş yapılırken bir hata oluştu.",
    noAccount: "Hesabınız yok mu?",
    signUp: "Kayıt Ol",
    discoverBtn: "Akeon Nasıl Çalışır? (Keşfet)",
    privacy: "Gizlilik Politikası",
    terms: "Kullanım Koşulları",
    refunds: "İade Politikası",
    back: "← Geri",
    next: "İleri →",
    getStarted: "Hemen Başla →",
    backToLogin: "Girişe Dön",
    resetTitle: "Şifreni Sıfırla",
    resetDesc: "Kayıtlı e-posta adresini gir, sana şifre sıfırlama bağlantısı gönderelim.",
    resetBtn: "Sıfırlama Bağlantısı Gönder",
    resetSending: "Gönderiliyor...",
    resetSuccess: "Şifre sıfırlama bağlantısı e-posta adresine gönderildi! Gelen kutunu ve spam klasörünü kontrol et.",
    heroBadge: "AI Destekli Kişisel Planlama Asistanı",
    heroTitle: "Zihinsel Enerjine Göre Planla, Daha Az Yorularak Daha Fazlasını Başar.",
    heroDesc: "Akeon; odak zirvelerini, uyku-kafein ritmini ve günlük görevlerini tek merkezde birleştirerek verimliliğini korur.",
    pricingTitle: "Planlar ve Fiyatlandırma",
    pricingSub: "İhtiyacına uygun planı seç. İstediğin zaman iptal et.",
    monthly: "Aylık",
    yearly: "Yıllık",
    perMonth: "/ ay",
    perYear: "/ yıl",
    plans: [
      {
        name: "Akeon Plus",
        monthlyPrice: "$9.99",
        yearlyPrice: "$99.99",
        desc: "Günlük ritmini ve odağını yönetmek isteyenler için.",
        features: [
          "AI Ritim Motoru & Günlük Planlama",
          "Uyku ve Kafein Kesme Hesaplayıcı",
          "Temel Odak ve Tamamlama İstatistikleri",
          "5 Kişilik Social Party Odaları",
        ],
      },
      {
        name: "Akeon Pro",
        monthlyPrice: "$19.99",
        yearlyPrice: "$199.99",
        desc: "Maksimum performans ve gelişmiş biyometrik takip için.",
        features: [
          "Plus'taki her şey",
          "Sınırsız AI Asistan & Görev Optimizasyonu",
          "Giyilebilir Cihaz (Sağlık) Senkronizasyonu",
          "10 Kişilik Öncelikli Odak Odaları",
        ],
      },
    ],
    slides: [
      {
        icon: "🧠",
        badge: "AI Ritim Motoru",
        title: "Gününe Değil, Zihinsel Enerjine Göre Planla",
        desc: "Akeon, gün içindeki odak zirvelerini ve enerji düşüşlerini analiz eder. Ağır görevleri en verimli saatlerine otomatik yerleştirir.",
        accent: "border-cyan-500/30 text-cyan-300",
        image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1600&q=85",
      },
      {
        icon: "🌙",
        badge: "Sirkadiyen Denge",
        title: "Uyku & Kafein Ritmini Koru",
        desc: "Hedef uyku sürene göre kafein kesme limitini otomatik hesaplar, tükenmişliği (burnout) daha başlamadan önler.",
        accent: "border-indigo-500/30 text-indigo-300",
        image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1600&q=85",
      },
      {
        icon: "⌚",
        badge: "Biyometri & Odak",
        title: "Gerçek Verilerle Performansını İzle",
        desc: "Günlük tamamlama oranları, AI odak puanları ve giyilebilir cihaz uyumuyla kendini her gün daha yakından tanı.",
        accent: "border-emerald-500/30 text-emerald-300",
        image: "https://images.unsplash.com/photo-1510017803434-a899398421b3?auto=format&fit=crop&w=1600&q=85",
      },
      {
        icon: "👥",
        badge: "Social Party",
        title: "Arkadaşlarınla Aynı Anda Odaklan",
        desc: "10 kişilik canlı odak odalarında arkadaşlarının anlık durumunu gör, birlikte disiplin kazan ve hedeflerini tuttur.",
        accent: "border-amber-500/30 text-amber-300",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=85",
      },
    ],
  },
  en: {
    subtitle: "Sign in to your account",
    googleBtn: "Continue with Google",
    orEmail: "or with email",
    emailLabel: "Email Address",
    emailPlaceholder: "example@gmail.com",
    passwordLabel: "Password",
    forgotPassword: "Forgot Password?",
    loginBtn: "Sign In",
    loggingIn: "Verifying...",
    invalidCreds: "Invalid email address or password!",
    googleError: "An error occurred while signing in with Google.",
    noAccount: "Don't have an account?",
    signUp: "Sign Up",
    discoverBtn: "How Akeon Works (Explore)",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    refunds: "Refund Policy",
    back: "← Back",
    next: "Next →",
    getStarted: "Get Started →",
    backToLogin: "Back to Login",
    resetTitle: "Reset Password",
    resetDesc: "Enter your registered email address and we will send you a password reset link.",
    resetBtn: "Send Reset Link",
    resetSending: "Sending...",
    resetSuccess: "Password reset link sent to your email! Check your inbox and spam folder.",
    heroBadge: "AI-Powered Personal Planning Assistant",
    heroTitle: "Plan Around Your Mental Energy, Achieve More Without Burnout.",
    heroDesc: "Akeon combines your focus peaks, sleep & caffeine rhythm, and daily tasks into one intelligent workspace.",
    pricingTitle: "Simple, Transparent Pricing",
    pricingSub: "Choose the plan that fits your rhythm. Cancel anytime.",
    monthly: "Monthly",
    yearly: "Yearly",
    perMonth: "/ mo",
    perYear: "/ yr",
    plans: [
      {
        name: "Akeon Plus",
        monthlyPrice: "$9.99",
        yearlyPrice: "$99.99",
        desc: "For individuals managing their daily rhythm and focus.",
        features: [
          "AI Rhythm Engine & Daily Planning",
          "Sleep & Caffeine Cutoff Calculator",
          "Core Focus & Completion Analytics",
          "Up to 5-Person Social Party Rooms",
        ],
      },
      {
        name: "Akeon Pro",
        monthlyPrice: "$19.99",
        yearlyPrice: "$199.99",
        desc: "For peak performers wanting full biometric integration.",
        features: [
          "Everything in Plus",
          "Unlimited AI Assistant & Task Optimization",
          "Wearable Health Data Sync",
          "10-Person Priority Focus Rooms",
        ],
      },
    ],
    slides: [
      {
        icon: "🧠",
        badge: "AI Rhythm Engine",
        title: "Plan Around Your Mental Energy, Not Just the Clock",
        desc: "Akeon analyzes your focus peaks and energy dips throughout the day, automatically scheduling heavy tasks when you're sharpest.",
        accent: "border-cyan-500/30 text-cyan-300",
        image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1600&q=85",
      },
      {
        icon: "🌙",
        badge: "Circadian Balance",
        title: "Protect Your Sleep & Caffeine Rhythm",
        desc: "Automatically calculates your caffeine cutoff based on your target sleep duration to prevent burnout before it starts.",
        accent: "border-indigo-500/30 text-indigo-300",
        image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1600&q=85",
      },
      {
        icon: "⌚",
        badge: "Biometrics & Focus",
        title: "Track Performance With Real Data",
        desc: "Daily completion rates, AI focus scores, and wearable sync help you understand yourself better every single day.",
        accent: "border-emerald-500/30 text-emerald-300",
        image: "https://images.unsplash.com/photo-1510017803434-a899398421b3?auto=format&fit=crop&w=1600&q=85",
      },
      {
        icon: "👥",
        badge: "Social Party",
        title: "Focus Together With Friends",
        desc: "See your friends' live status in 10-person focus rooms, build discipline together, and hit your goals.",
        accent: "border-amber-500/30 text-amber-300",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=85",
      },
    ],
  },
};

export default function LoginPage() {
  const router = useRouter();
  const params = useParams();
  const locale = ((params?.locale as string) === "en" ? "en" : "tr") as "tr" | "en";
  const t = CONTENT[locale];

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  const [showForgotModal, setShowForgotModal] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetLoading, setResetLoading] = useState(false);
  const [resetMsg, setResetMsg] = useState("");
  const [resetError, setResetError] = useState("");

  const [showShowcase, setShowShowcase] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (!showShowcase) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % t.slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [showShowcase, t.slides.length]);

  const handleGoogleLogin = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/${locale}/dashboard`,
        },
      });
      if (error) setErrorMsg(error.message);
    } catch {
      setErrorMsg(t.googleError);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data?.user) {
      setErrorMsg(t.invalidCreds);
      setLoading(false);
      return;
    }

    if (typeof window !== "undefined") {
      localStorage.setItem("omni_user_email", data.user.email || email);
    }

    setLoading(false);
    if (data.user.user_metadata?.onboarding_completed === false) {
      router.push(`/${locale}/onboarding`);
    } else {
      router.push(`/${locale}/dashboard`);
    }
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetLoading(true);
    setResetMsg("");
    setResetError("");

    const { error } = await supabase.auth.resetPasswordForEmail(resetEmail.trim(), {
      redirectTo: `${window.location.origin}/${locale}/reset-password`,
    });

    if (error) {
      setResetError(error.message);
    } else {
      setResetMsg(t.resetSuccess);
    }
    setResetLoading(false);
  };

  const currentSlide = t.slides[slideIndex];

  return (
    <div className="min
