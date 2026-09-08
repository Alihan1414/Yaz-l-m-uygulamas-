'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ShieldCheck, Lock, Unlock, Smartphone, CheckCircle2, ChevronRight,
  Settings, Calculator, Image, FileSpreadsheet, MapPin, Calendar,
  Presentation, FileText, Play, Search, Video, Clock, Phone,
  MessageCircle, Camera, Gamepad2, ShoppingBag, Bot, Newspaper,
  Zap, BookOpen, Shield, Globe, Activity, MousePointer, Languages,
  Mic, CreditCard, Trophy, Music, Tv, Building2, TrendingUp,
  GraduationCap, Sparkles, RefreshCw, AlertTriangle, ArrowRight,
  Clock3, CalendarDays, KeyRound, Wifi, BatteryCharging, Check, Eye,
  LockKeyhole, ArrowLeft, MoreVertical, Layers, CheckCircle
} from 'lucide-react';

// Uygulamalar Veri Tablosu
const INITIAL_APPS = [
  // Page 1 (Görsel 1)
  { id: 'settings',     name: 'Ayarlar',         page: 1, icon: Settings,        color: 'from-blue-600 to-indigo-700',   bgColor: 'bg-blue-600',   isAllowed: true,  isSystem: true },
  { id: 'calculator',   name: 'Hesap Makinesi',  page: 1, icon: Calculator,      color: 'from-emerald-500 to-teal-700',  bgColor: 'bg-emerald-600',isAllowed: true,  isSystem: true },
  { id: 'gallery',      name: 'Galeri',          page: 1, icon: Image,           color: 'from-amber-500 to-orange-600',  bgColor: 'bg-amber-600',  isAllowed: false, isSystem: false },
  { id: 'excel',        name: 'Excel',           page: 1, icon: FileSpreadsheet, color: 'from-emerald-700 to-green-900',  bgColor: 'bg-emerald-800', isAllowed: false, isSystem: false },
  { id: 'maps',         name: 'Haritalar',       page: 1, icon: MapPin,          color: 'from-red-500 to-rose-700',     bgColor: 'bg-rose-600',    isAllowed: false, isSystem: false },
  { id: 'calendar',     name: 'Takvim',          page: 1, icon: Calendar,        color: 'from-blue-500 to-sky-700',     bgColor: 'bg-sky-600',     isAllowed: false, isSystem: false },
  { id: 'powerpoint',   name: 'PowerPoint',      page: 1, icon: Presentation,    color: 'from-orange-600 to-red-700',  bgColor: 'bg-orange-700', isAllowed: false, isSystem: false },
  { id: 'notes',        name: 'Samsung Notes',   page: 1, icon: FileText,        color: 'from-amber-600 to-yellow-700',  bgColor: 'bg-amber-700', isAllowed: false, isSystem: false },
  { id: 'playstore',    name: 'Play Store',      page: 1, icon: Play,            color: 'from-cyan-500 via-emerald-500 to-amber-500', bgColor: 'bg-cyan-600', isAllowed: true, isSystem: true },
  { id: 'google',       name: 'Google',          page: 1, icon: Search,          color: 'from-blue-500 to-red-500',     bgColor: 'bg-blue-500',    isAllowed: false, isSystem: false },
  { id: 'youtube',      name: 'YouTube',         page: 1, icon: Video,           color: 'from-red-600 to-rose-700',     bgColor: 'bg-red-600',     isAllowed: false, isSystem: false },
  { id: 'clock',        name: 'Saat',            page: 1, icon: Clock,           color: 'from-indigo-600 to-blue-800',  bgColor: 'bg-indigo-600', isAllowed: true,  isSystem: true },
  
  // Dock (Sabit Alt Bar)
  { id: 'phone',        name: 'Telefon',         page: 1, icon: Phone,           color: 'from-emerald-500 to-green-600', bgColor: 'bg-emerald-500', isAllowed: true, isDock: true },
  { id: 'whatsapp',     name: 'WhatsApp',        page: 1, icon: MessageCircle,   color: 'from-green-500 to-emerald-600', bgColor: 'bg-green-500', isAllowed: true, isDock: true },
  { id: 'camera',       name: 'Kamera',          page: 1, icon: Camera,          color: 'from-slate-600 to-slate-800',  bgColor: 'bg-slate-700',  isAllowed: false, isDock: true },

  // Page 2 (Görsel 2)
  { id: 'games',        name: 'Oyunlar',         page: 2, icon: Gamepad2,        color: 'from-purple-600 to-indigo-800', bgColor: 'bg-purple-700', isAllowed: false },
  { id: 'shopping',     name: 'Alışveriş',       page: 2, icon: ShoppingBag,     color: 'from-pink-500 to-rose-700',    bgColor: 'bg-pink-600',   isAllowed: false },
  { id: 'aimobil',      name: 'Ai Mobil',        page: 2, icon: Bot,             color: 'from-teal-500 to-cyan-700',    bgColor: 'bg-teal-600',   isAllowed: false },
  { id: 'gundem',       name: 'Gündem',          page: 2, icon: Newspaper,       color: 'from-sky-500 to-blue-700',     bgColor: 'bg-sky-600',    isAllowed: false },
  { id: 'alihanvs',     name: 'AlihanVS',        page: 2, icon: Zap,             color: 'from-violet-600 to-purple-800',bgColor: 'bg-violet-700', isAllowed: false },
  { id: 'fazilet',      name: 'Fazilet Takvimi', page: 2, icon: BookOpen,        color: 'from-amber-600 to-yellow-800', bgColor: 'bg-amber-700', isAllowed: false },
  { id: 'besiktas',     name: 'Beşiktaş',        page: 2, icon: Shield,          color: 'from-slate-800 to-black',      bgColor: 'bg-slate-900',  isAllowed: false },
  { id: 'chrome',       name: 'Chrome',          page: 2, icon: Globe,           color: 'from-yellow-500 to-red-600',   bgColor: 'bg-yellow-600', isAllowed: false },
  { id: 'pedometer',    name: 'Adım Sayar',      page: 2, icon: Activity,        color: 'from-lime-500 to-emerald-600', bgColor: 'bg-lime-600',   isAllowed: false },
  { id: 'sibionics',    name: 'SIBIONICS GS1',   page: 2, icon: MousePointer,    color: 'from-teal-400 to-emerald-600',  bgColor: 'bg-teal-500',   isAllowed: true },
  { id: 'busuu',        name: 'Busuu',           page: 2, icon: Languages,       color: 'from-blue-600 to-cyan-600',    bgColor: 'bg-blue-600',   isAllowed: false },
  { id: 'translator',   name: 'Konuşan Çevirmen',page: 2, icon: Mic,             color: 'from-violet-500 to-indigo-700',bgColor: 'bg-violet-600', isAllowed: false },
  { id: 'istanbulkart', name: 'İstanbulkart',    page: 2, icon: CreditCard,      color: 'from-red-600 to-rose-800',     bgColor: 'bg-red-700',    isAllowed: false },
  { id: 'mackolik',     name: 'Mackolik',        page: 2, icon: Trophy,          color: 'from-emerald-600 to-teal-800',  bgColor: 'bg-emerald-700', isAllowed: false },

  // Page 3 & 4 (Görsel 3 & 4)
  { id: 'spotify',      name: 'Spotify',         page: 3, icon: Music,           color: 'from-green-500 to-emerald-700', bgColor: 'bg-green-600', isAllowed: false },
  { id: 'netflix',      name: 'Netflix',         page: 3, icon: Tv,              color: 'from-red-700 to-black',        bgColor: 'bg-red-800',    isAllowed: false },
  { id: 'ziraat',       name: 'Ziraat Mobil',    page: 4, icon: Building2,       color: 'from-red-600 to-rose-900',     bgColor: 'bg-red-700',    isAllowed: false },
  { id: 'tradingview',  name: 'TradingView',     page: 4, icon: TrendingUp,      color: 'from-blue-600 to-slate-900',   bgColor: 'bg-blue-700',   isAllowed: false },
  { id: 'talebetakip',  name: 'Talebe Takip',    page: 4, icon: GraduationCap,   color: 'from-amber-500 to-indigo-900',  bgColor: 'bg-indigo-700', isAllowed: false },
];

export default function Home() {
  // Step state: 1: Google Login, 2: Scan Device, 3: App Restrictions, 4: Schedule, 5: Lock Confirmation, 6: Live Control Center
  const [step, setStep] = useState(1);

  // Form State (Step 1)
  const [email, setEmail] = useState('ebeveyn.hesabi@gmail.com');
  const [password, setPassword] = useState('••••••••••••');

  // Device Scan State (Step 2)
  const [isScanning, setIsScanning] = useState(false);
  const [deviceFound, setDeviceFound] = useState(false);

  // App Selection State (Step 3)
  const [apps, setApps] = useState(INITIAL_APPS);
  const [selectedSimPage, setSelectedSimPage] = useState(1);
  const [autoSelected, setAutoSelected] = useState(false);

  // Schedule State (Step 4)
  const [lockDay, setLockDay] = useState('Hafta İçi Her Gün');
  const [lockStartTime, setLockStartTime] = useState('21:30');
  const [lockEndTime, setLockEndTime] = useState('07:00');

  // Lock Execution State (Step 5 & 6)
  const [isLockingInProgress, setIsLockingInProgress] = useState(false);
  const [isDeviceLocked, setIsDeviceLocked] = useState(false);

  // Auto-Select Action (Görsellerdeki 7 renkli uygulama izinli kalır, diğer tüm uygulamalar kilitlenir)
  const handleAutoSelect = () => {
    const ALLOWED_IDS = ['settings', 'calculator', 'playstore', 'clock', 'sibionics', 'phone', 'whatsapp'];
    
    setApps(prev => prev.map(app => ({
      ...app,
      isAllowed: ALLOWED_IDS.includes(app.id)
    })));
    setAutoSelected(true);
  };

  // Toggle single app state manually
  const toggleAppPermission = (appId) => {
    setApps(prev => prev.map(app => 
      app.id === appId ? { ...app, isAllowed: !app.isAllowed } : app
    ));
  };

  // Step 2 Device scanning
  const startDeviceScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setDeviceFound(true);
    }, 2200);
  };

  // Step 5 Lock execution
  const executeDeviceLock = () => {
    setIsLockingInProgress(true);
    setTimeout(() => {
      setIsLockingInProgress(false);
      setIsDeviceLocked(true);
      setStep(6);
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 }
      });
    }, 2500);
  };

  const activeAllowedAppsCount = apps.filter(a => a.isAllowed).length;
  const lockedAppsCount = apps.length - activeAllowedAppsCount;

  return (
    <main className="h-screen w-screen bg-[#131314] text-[#e3e3e3] flex flex-col justify-between selection:bg-blue-600 selection:text-white font-sans overflow-hidden">
      
      {/* ── OFFICIAL GOOGLE FAMILY LINK TOP BAR ── */}
      <header className="w-full bg-[#1e1f20] border-b border-[#2d2f31] px-4 sm:px-6 py-2.5 flex items-center justify-between shrink-0 shadow-sm">
        {/* Left: Brand & Service Name */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#1a73e8] via-[#4285f4] to-[#34a853] flex items-center justify-center shadow-sm">
            <ShieldCheck className="w-4 h-4 text-white" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[17px] font-semibold text-white tracking-tight">Google <span className="font-normal text-[#c4c7c5]">Family Link</span></span>
            <span className="text-[11px] px-2 py-0.5 rounded-md bg-[#282a2c] text-[#8ab4f8] font-medium border border-[#3c4043] hidden sm:inline-block">
              Ebeveyn Portalı
            </span>
          </div>
        </div>

        {/* Center: Device Badge */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#282a2c] border border-[#3c4043] text-xs text-[#e3e3e3]">
          <Smartphone className="w-3.5 h-3.5 text-[#8ab4f8]" />
          <span>Yönetilen Cihaz: <strong className="text-white font-semibold">Galaxy S20 FE</strong></span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 ml-1"></span>
        </div>

        {/* Right: Account & Security */}
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <div className="text-xs font-semibold text-white leading-tight">Ebeveyn Hesabı</div>
            <div className="text-[10px] text-[#9aa0a6]">ebeveyn.hesabi@gmail.com</div>
          </div>
          <div className="w-8 h-8 rounded-full bg-[#1a73e8] flex items-center justify-center text-white font-bold text-xs shadow ring-2 ring-[#3c4043]">
            E
          </div>
        </div>
      </header>

      {/* ── MAIN CONTENT CONTAINER (FULL HEIGHT FITTED) ── */}
      <div className="flex-1 w-full max-w-6xl mx-auto px-4 py-3 sm:py-4 flex flex-col items-center justify-center min-h-0 overflow-y-auto">
        
        {/* Step Progress Navigation Bar */}
        <div className="w-full max-w-3xl mb-3 sm:mb-4 flex items-center justify-between px-4 py-2.5 rounded-2xl bg-[#1e1f20] border border-[#2d2f31] shrink-0">
          {[
            { stepNum: 1, label: 'Google Hesabı' },
            { stepNum: 2, label: 'Cihaz Tespiti' },
            { stepNum: 3, label: 'Uygulama İzinleri' },
            { stepNum: 4, label: 'Zamanlama' },
            { stepNum: 5, label: 'Cihazı Kilitle' },
            { stepNum: 6, label: 'Canlı Durum' }
          ].map((item) => (
            <div
              key={item.stepNum}
              onClick={() => step > item.stepNum && setStep(item.stepNum)}
              className={`flex items-center gap-2 text-xs font-semibold transition-all cursor-pointer ${
                step === item.stepNum
                  ? 'text-[#8ab4f8] font-bold'
                  : step > item.stepNum
                  ? 'text-emerald-400'
                  : 'text-[#80868b]'
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${
                  step === item.stepNum
                    ? 'bg-[#1a73e8] text-white shadow-md shadow-blue-500/30'
                    : step > item.stepNum
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                    : 'bg-[#282a2c] text-[#80868b]'
                }`}
              >
                {step > item.stepNum ? <Check className="w-3.5 h-3.5" /> : item.stepNum}
              </div>
              <span className="hidden md:inline">{item.label}</span>
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">

          {/* ──────── STEP 1: GOOGLE ACCOUNT AUTHENTICATION ──────── */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="w-full max-w-md bg-[#1e1f20] p-7 sm:p-8 rounded-3xl border border-[#2d2f31] shadow-2xl relative my-auto"
            >
              {/* Google Brand Color Indicator Bar */}
              <div className="absolute top-0 left-8 right-8 h-1 bg-gradient-to-r from-[#4285f4] via-[#ea4335] via-[#fbbc05] to-[#34a853] rounded-full" />

              <div className="w-12 h-12 rounded-2xl bg-[#282a2c] border border-[#3c4043] flex items-center justify-center mx-auto mb-4 text-[#8ab4f8]">
                <KeyRound className="w-6 h-6" />
              </div>

              <h2 className="text-xl font-bold text-center text-white mb-1">Ebeveyn Google Hesabı</h2>
              <p className="text-xs text-[#9aa0a6] text-center mb-6">
                Galaxy S20 FE cihazını uzaktan denetlemek ve bağlamak için ebeveyn oturumunuzu açın.
              </p>

              <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#c4c7c5] uppercase tracking-wider mb-2">Ebeveyn E-posta Adresi</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ebeveyn@gmail.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#131314] border border-[#3c4043] text-sm text-white placeholder-[#5f6368] focus:outline-none focus:border-[#8ab4f8] focus:ring-1 focus:ring-[#8ab4f8] font-medium transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#c4c7c5] uppercase tracking-wider mb-2">Ebeveyn Güvenlik Parolası</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Parolanız"
                    className="w-full px-4 py-3 rounded-xl bg-[#131314] border border-[#3c4043] text-sm text-white placeholder-[#5f6368] focus:outline-none focus:border-[#8ab4f8] focus:ring-1 focus:ring-[#8ab4f8] font-medium transition-all"
                    required
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 px-6 rounded-full bg-[#1a73e8] hover:bg-[#1b66c9] text-white font-semibold text-sm shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                  >
                    <span>Oturum Aç & Devam Et</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* ──────── STEP 2: DEVICE SCANNING & PAIRING ──────── */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="w-full max-w-md bg-[#1e1f20] p-7 sm:p-8 rounded-3xl border border-[#2d2f31] shadow-2xl text-center relative my-auto"
            >
              <div className="relative w-24 h-24 mx-auto mb-5 flex items-center justify-center">
                {isScanning && (
                  <div className="absolute inset-0 rounded-full border-2 border-[#8ab4f8]/40 animate-ping" />
                )}
                <div className={`w-18 h-18 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                  deviceFound
                    ? 'bg-emerald-500 text-slate-950 shadow-xl shadow-emerald-500/30 scale-105'
                    : isScanning
                    ? 'bg-[#282a2c] text-[#8ab4f8] border border-[#8ab4f8]/40 animate-pulse'
                    : 'bg-[#282a2c] text-[#9aa0a6] border border-[#3c4043]'
                }`}>
                  <Smartphone className="w-9 h-9" />
                </div>
              </div>

              {!deviceFound ? (
                <>
                  <h2 className="text-xl font-bold text-white mb-1">Cihaz Arama & Eşleştirme</h2>
                  <p className="text-xs text-[#9aa0a6] mb-6">
                    Ailenize bağlı aktif çocuk cihazlarını tespit etmek için aramayı başlatın.
                  </p>

                  <button
                    onClick={startDeviceScan}
                    disabled={isScanning}
                    className="w-full py-3 px-6 rounded-full bg-[#1a73e8] hover:bg-[#1b66c9] text-white font-semibold text-sm shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 active:scale-95"
                  >
                    {isScanning ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Ağ Taranıyor...</span>
                      </>
                    ) : (
                      <>
                        <Wifi className="w-4 h-4" />
                        <span>Telefon Tara & Eşleştir</span>
                      </>
                    )}
                  </button>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Galaxy S20 FE Bulundu & Eşlendi!</span>
                  </div>

                  {/* Device Specification Box */}
                  <div className="bg-[#131314] p-4 rounded-2xl text-left border border-[#3c4043] space-y-2.5 text-xs text-[#c4c7c5]">
                    <div className="flex items-center justify-between border-b border-[#2d2f31] pb-2">
                      <div>
                        <div className="text-sm font-bold text-white">Samsung Galaxy S20 FE</div>
                        <div className="text-[11px] text-[#9aa0a6]">SM-G780F • IP: 192.168.1.45</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                          <BatteryCharging className="w-3.5 h-3.5" /> %100
                        </div>
                        <div className="text-[10px] text-[#9aa0a6]">Android 13</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-[11px]">
                      <span>Family Link Bağlantısı:</span>
                      <span className="font-bold text-[#8ab4f8]">Aktif & Senkronize</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setStep(3)}
                    className="w-full py-3 px-6 rounded-full bg-[#1a73e8] hover:bg-[#1b66c9] text-white font-semibold text-sm shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                  >
                    <span>Cihazı Yönet & Uygulamaları Ayarla</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* ──────── STEP 3: APP SELECTION & AUTO-SELECT RULES ──────── */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="w-full h-full max-h-[calc(100vh-140px)] grid grid-cols-1 md:grid-cols-12 gap-5 items-center my-auto"
            >
              {/* Left Control Panel */}
              <div className="md:col-span-5 bg-[#1e1f20] p-5 sm:p-6 rounded-3xl border border-[#2d2f31] shadow-2xl space-y-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold text-[#8ab4f8] uppercase tracking-widest">ADIM 3 / 6</span>
                    <span className="text-[11px] text-[#9aa0a6]">Galaxy S20 FE</span>
                  </div>
                  <h2 className="text-xl font-bold text-white">Uygulama İzin Kuralı</h2>
                  <p className="text-xs text-[#9aa0a6] mt-1 leading-relaxed">
                    Ekranda izinli kalacak uygulamaları belirleyin. Sağdaki telefondan veya aşağıdaki otomatik sistem kuralından seçim yapabilirsiniz.
                  </p>
                </div>

                {/* AUTO SELECT BUTTON (Ana Kural Butonu) */}
                <div className="p-4 rounded-2xl bg-[#131314] border border-[#3c4043] space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#8ab4f8]">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>Önerilen Ebeveyn Kuralı</span>
                  </div>
                  <p className="text-[11px] text-[#c4c7c5] leading-relaxed">
                    Yalnızca <strong>7 temel uygulamaya</strong> (Ayarlar, Hesap Makinesi, Play Store, Saat, SIBIONICS, Telefon, WhatsApp) izin ver; <strong>diğer tüm oyun ve sosyal medyayı kilitle.</strong>
                  </p>
                  <button
                    onClick={handleAutoSelect}
                    className={`w-full py-2.5 px-4 rounded-full font-semibold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm ${
                      autoSelected
                        ? 'bg-emerald-500 text-slate-950 shadow-emerald-500/20'
                        : 'bg-gradient-to-r from-[#1a73e8] to-[#1256b1] text-white hover:brightness-110 shadow-blue-500/20'
                    }`}
                  >
                    {autoSelected ? (
                      <>
                        <CheckCircle className="w-4 h-4" />
                        <span>Kural Uygulandı (7 İzinli, 18 Kilitli)</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>⚡ Kuralı Uygula & Kilitle</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Stats Summary */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#131314] p-3 rounded-2xl border border-[#2d2f31]">
                    <div className="text-[10px] font-semibold text-[#9aa0a6] uppercase tracking-wider">İzin Verilen</div>
                    <div className="text-xl font-bold text-emerald-400 mt-0.5">{activeAllowedAppsCount} Uygulama</div>
                  </div>
                  <div className="bg-[#131314] p-3 rounded-2xl border border-[#2d2f31]">
                    <div className="text-[10px] font-semibold text-[#9aa0a6] uppercase tracking-wider">Kilitlenen</div>
                    <div className="text-xl font-bold text-rose-400 mt-0.5">{lockedAppsCount} Uygulama</div>
                  </div>
                </div>

                <button
                  onClick={() => setStep(4)}
                  className="w-full py-3 px-6 rounded-full bg-[#1a73e8] hover:bg-[#1b66c9] text-white font-semibold text-sm shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                >
                  <span>Zamanlama ve Kilit Onayına İlerle</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Right: Phone Simulator */}
              <div className="md:col-span-7 flex flex-col items-center justify-center">
                <div className="w-full max-w-[340px] flex items-center justify-between text-xs text-[#9aa0a6] mb-1.5 px-2">
                  <div className="flex items-center gap-1.5 font-medium">
                    <Eye className="w-3.5 h-3.5 text-[#8ab4f8]" />
                    <span>Galaxy S20 FE Canlı Önizleme</span>
                  </div>
                  <span className="text-[11px] text-[#80868b]">Dokunup izin değiştir</span>
                </div>

                {/* Realistic Phone Frame */}
                <div className="w-[320px] sm:w-[335px] h-[550px] sm:h-[570px] rounded-[42px] border-[6px] border-[#2d2f31] bg-black shadow-2xl relative overflow-hidden flex flex-col justify-between ring-1 ring-white/10 shadow-black/80">
                  
                  {/* Camera Hole Punch */}
                  <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-black border border-zinc-700/80 z-30" />

                  {/* Phone Status Bar */}
                  <div className="pt-2 px-5 flex items-center justify-between text-white text-[10px] font-bold z-20 pointer-events-none drop-shadow">
                    <span>23:16</span>
                    <div className="flex items-center gap-1.5">
                      <Wifi className="w-3 h-3" />
                      <span>%100</span>
                    </div>
                  </div>

                  {/* Wallpaper */}
                  <div className="absolute inset-0 samsung-wallpaper z-0" />

                  {/* App Grid */}
                  <div className="relative z-10 flex-1 px-3.5 pt-4 pb-2 flex flex-col justify-between min-h-0">
                    
                    <div className="grid grid-cols-4 gap-y-3.5 gap-x-2">
                      {apps.filter(a => a.page === selectedSimPage && !a.isDock).map(app => {
                        const IconComponent = app.icon;
                        return (
                          <div
                            key={app.id}
                            onClick={() => toggleAppPermission(app.id)}
                            className="flex flex-col items-center cursor-pointer select-none group"
                          >
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center relative transition-all duration-200 ${
                              app.isAllowed
                                ? `bg-gradient-to-tr ${app.color} shadow-md shadow-black/40 scale-100 group-hover:scale-105`
                                : 'bg-black/60 grayscale opacity-40 border border-white/10 scale-95'
                            }`}>
                              <IconComponent className="w-6 h-6 text-white drop-shadow-sm" />
                              
                              {!app.isAllowed && (
                                <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white flex items-center justify-center border border-white/30 shadow">
                                  <Lock className="w-2.5 h-2.5" />
                                </div>
                              )}
                              {app.isAllowed && (
                                <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center border border-white/30 shadow">
                                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                                </div>
                              )}
                            </div>
                            <span className={`text-[10px] font-medium mt-1 text-center leading-tight transition-colors line-clamp-1 drop-shadow ${
                              app.isAllowed ? 'text-white font-semibold' : 'text-zinc-400'
                            }`}>
                              {app.name}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Page Indicator Dots */}
                    <div className="flex items-center justify-center gap-1.5 py-1">
                      {[1, 2, 3, 4].map(p => (
                        <button
                          key={p}
                          onClick={() => setSelectedSimPage(p)}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            selectedSimPage === p ? 'w-5 bg-white' : 'w-1.5 bg-white/40'
                          }`}
                        />
                      ))}
                    </div>

                    {/* Bottom Phone Dock */}
                    <div className="px-2.5 py-2 rounded-2xl bg-black/30 backdrop-blur-md border border-white/10 grid grid-cols-3 gap-3">
                      {apps.filter(a => a.isDock).map(app => {
                        const IconComponent = app.icon;
                        return (
                          <div
                            key={app.id}
                            onClick={() => toggleAppPermission(app.id)}
                            className="flex flex-col items-center cursor-pointer select-none"
                          >
                            <div className={`w-11 h-11 rounded-xl flex items-center justify-center relative transition-all ${
                              app.isAllowed
                                ? `bg-gradient-to-tr ${app.color} shadow-md shadow-black/40`
                                : 'bg-black/60 grayscale opacity-40 border border-white/10'
                            }`}>
                              <IconComponent className="w-5 h-5 text-white" />
                              {!app.isAllowed && (
                                <div className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-rose-600 text-white flex items-center justify-center">
                                  <Lock className="w-2 h-2" />
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                  </div>

                  {/* Android Navigation Bar */}
                  <div className="py-1.5 px-10 flex items-center justify-between text-white/60 text-[10px] z-20">
                    <span>|||</span>
                    <div className="w-3 h-3 rounded-full border border-white/60" />
                    <span>&lt;</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ──────── STEP 4: TIME & SCHEDULE SETTINGS ──────── */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="w-full max-w-md bg-[#1e1f20] p-7 sm:p-8 rounded-3xl border border-[#2d2f31] shadow-2xl relative my-auto"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#282a2c] border border-[#3c4043] flex items-center justify-center mx-auto mb-4 text-[#8ab4f8]">
                <Clock3 className="w-6 h-6" />
              </div>

              <h2 className="text-xl font-bold text-center text-white mb-1">Kilitlenme Takvimi</h2>
              <p className="text-xs text-[#9aa0a6] text-center mb-6">
                Galaxy S20 FE cihazının kilit kuralının geçerli olacağı gün ve saatleri ayarlayın.
              </p>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#c4c7c5] uppercase tracking-wider mb-2 flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 text-[#8ab4f8]" />
                    <span>Kilitlenme Günü</span>
                  </label>
                  <select
                    value={lockDay}
                    onChange={(e) => setLockDay(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#131314] border border-[#3c4043] text-sm text-white focus:outline-none focus:border-[#8ab4f8] font-medium"
                  >
                    <option value="Hafta İçi Her Gün">Hafta İçi Her Gün (Pazartesi - Cuma)</option>
                    <option value="Hafta Sonu">Hafta Sonu (Cumartesi - Pazar)</option>
                    <option value="Tüm Hafta (7 Gün)">Tüm Hafta (Kesintisiz)</option>
                    <option value="Ders Saatleri">Ders Saatleri (Okul Günleri)</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#c4c7c5] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-rose-400" />
                      <span>Kilit Başlangıcı</span>
                    </label>
                    <input
                      type="time"
                      value={lockStartTime}
                      onChange={(e) => setLockStartTime(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#131314] border border-[#3c4043] text-sm text-white focus:outline-none focus:border-[#8ab4f8] font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#c4c7c5] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Unlock className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Otomatik Açılış</span>
                    </label>
                    <input
                      type="time"
                      value={lockEndTime}
                      onChange={(e) => setLockEndTime(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#131314] border border-[#3c4043] text-sm text-white focus:outline-none focus:border-[#8ab4f8] font-medium"
                    />
                  </div>
                </div>

                {/* Summary Card */}
                <div className="bg-[#131314] p-3 rounded-xl border border-[#2d2f31] text-xs text-[#c4c7c5] space-y-1">
                  <div className="font-semibold text-white mb-0.5 flex items-center gap-1.5">
                    <span>⏰ Takvim Özeti</span>
                  </div>
                  <div>Kapsam: <strong>{lockDay}</strong></div>
                  <div>Aktif Saatler: <strong className="text-[#8ab4f8]">{lockStartTime} - {lockEndTime}</strong></div>
                </div>

                <button
                  onClick={() => setStep(5)}
                  className="w-full py-3 px-6 rounded-full bg-[#1a73e8] hover:bg-[#1b66c9] text-white font-semibold text-sm shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 mt-1"
                >
                  <span>Kilitlenme Onayına Geç</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* ──────── STEP 5: LOCK EXECUTION CONFIRMATION ──────── */}
          {step === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="w-full max-w-md bg-[#1e1f20] p-7 sm:p-8 rounded-3xl border border-[#2d2f31] shadow-2xl text-center relative my-auto"
            >
              <div className="w-14 h-14 rounded-2xl bg-rose-600 text-white flex items-center justify-center mx-auto mb-4 shadow-xl shadow-rose-600/30">
                <Lock className="w-7 h-7" />
              </div>

              <h2 className="text-xl font-bold text-white mb-1">Galaxy S20 FE'yi Kilitle</h2>
              <p className="text-xs text-[#9aa0a6] mb-5">
                Belirlenen kurallar doğrultusunda <strong>{lockedAppsCount} kilitli uygulama</strong> uzaktan cihaza gönderilecektir.
              </p>

              {/* Config Details */}
              <div className="bg-[#131314] p-3.5 rounded-2xl text-left border border-[#2d2f31] space-y-2 text-xs text-[#c4c7c5] mb-5">
                <div className="flex justify-between border-b border-[#2d2f31] pb-1.5">
                  <span>Hedef Cihaz:</span>
                  <strong className="text-white">Galaxy S20 FE</strong>
                </div>
                <div className="flex justify-between border-b border-[#2d2f31] pb-1.5">
                  <span>İzinli Uygulamalar:</span>
                  <strong className="text-emerald-400">{activeAllowedAppsCount} Uygulama</strong>
                </div>
                <div className="flex justify-between border-b border-[#2d2f31] pb-1.5">
                  <span>Kilitli Uygulamalar:</span>
                  <strong className="text-rose-400">{lockedAppsCount} Uygulama</strong>
                </div>
                <div className="flex justify-between">
                  <span>Kilit Takvimi:</span>
                  <strong className="text-[#8ab4f8]">{lockDay} ({lockStartTime} - {lockEndTime})</strong>
                </div>
              </div>

              <button
                onClick={executeDeviceLock}
                disabled={isLockingInProgress}
                className="w-full py-3 px-6 rounded-full bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm shadow-xl shadow-rose-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 active:scale-95"
              >
                {isLockingInProgress ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Cihaza Güvenli Kilit Sinyali Gönderiliyor...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Galaxy S20 FE'yi Kilitle 🔒</span>
                  </>
                )}
              </button>
            </motion.div>
          )}

          {/* ──────── STEP 6: ACTIVE CONTROL DASHBOARD ──────── */}
          {step === 6 && (
            <motion.div
              key="step6"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-4xl space-y-4 my-auto"
            >
              {/* Status Header Banner */}
              <div className="bg-[#1e1f20] p-5 sm:p-6 rounded-3xl border border-emerald-500/30 flex flex-col md:flex-row items-center justify-between gap-4 shadow-2xl relative">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
                    <Lock className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-semibold mb-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      Cihaz Kilitli & Güvende
                    </div>
                    <h2 className="text-xl font-bold text-white">Galaxy S20 FE Kilitlendi!</h2>
                    <p className="text-xs text-[#9aa0a6] mt-0.5">İstediğiniz zaman tek tıkla kilidi açabilir veya tekrar kilitleyebilirsiniz.</p>
                  </div>
                </div>

                {/* Instant Lock / Unlock Toggle Button */}
                <button
                  onClick={() => setIsDeviceLocked(prev => !prev)}
                  className={`py-2.5 px-5 rounded-full font-semibold text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-lg active:scale-95 ${
                    isDeviceLocked
                      ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-emerald-500/20'
                      : 'bg-rose-600 text-white hover:bg-rose-500 shadow-rose-600/30'
                  }`}
                >
                  {isDeviceLocked ? (
                    <>
                      <Unlock className="w-4 h-4" />
                      <span>Kilidi Aç (Cihazı Serbest Bırak)</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>Tekrar Kilitle</span>
                    </>
                  )}
                </button>
              </div>

              {/* Active Overview Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Panel 1: Device Details */}
                <div className="bg-[#1e1f20] p-4 sm:p-5 rounded-3xl border border-[#2d2f31] space-y-3">
                  <h3 className="text-xs font-semibold text-white flex items-center gap-2 border-b border-[#2d2f31] pb-2">
                    <Smartphone className="w-4 h-4 text-[#8ab4f8]" />
                    <span>Cihaz Bilgisi</span>
                  </h3>
                  <div className="space-y-2 text-xs text-[#c4c7c5]">
                    <div className="flex justify-between"><span>Cihaz:</span> <strong className="text-white">Galaxy S20 FE</strong></div>
                    <div className="flex justify-between"><span>Model:</span> <strong className="text-[#9aa0a6]">SM-G780F</strong></div>
                    <div className="flex justify-between"><span>Durum:</span> <strong className="text-emerald-400">Korumalı 🛡️</strong></div>
                    <div className="flex justify-between"><span>Pil:</span> <strong className="text-emerald-400">%100</strong></div>
                  </div>
                </div>

                {/* Panel 2: Allowed Apps List */}
                <div className="bg-[#1e1f20] p-4 sm:p-5 rounded-3xl border border-[#2d2f31] space-y-3">
                  <h3 className="text-xs font-semibold text-white flex items-center gap-2 border-b border-[#2d2f31] pb-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>İzinli Uygulamalar ({activeAllowedAppsCount})</span>
                  </h3>
                  <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1">
                    {apps.filter(a => a.isAllowed).map(a => (
                      <span key={a.id} className="text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                        {a.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Panel 3: Schedule Stats */}
                <div className="bg-[#1e1f20] p-4 sm:p-5 rounded-3xl border border-[#2d2f31] space-y-3">
                  <h3 className="text-xs font-semibold text-white flex items-center gap-2 border-b border-[#2d2f31] pb-2">
                    <Clock3 className="w-4 h-4 text-[#8ab4f8]" />
                    <span>Aktif Zamanlayıcı</span>
                  </h3>
                  <div className="space-y-1 text-xs text-[#c4c7c5]">
                    <div>Kapsam: <strong className="text-white">{lockDay}</strong></div>
                    <div>Saat Aralığı: <strong className="text-[#8ab4f8]">{lockStartTime} - {lockEndTime}</strong></div>
                    <div className="text-[10px] text-[#80868b] pt-1">Belirlenen saatte otomatik kilit uygulanır.</div>
                  </div>
                </div>

              </div>

              {/* Reset Control Button */}
              <div className="text-center pt-1">
                <button
                  onClick={() => { setStep(1); setAutoSelected(false); setApps(INITIAL_APPS); }}
                  className="px-4 py-1.5 rounded-full bg-[#282a2c] hover:bg-[#35373a] text-[#c4c7c5] text-xs font-medium transition-all border border-[#3c4043]"
                >
                  🔄 Yönetim Ayarlarını Sıfırla
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>

      </div>

      {/* ── GOOGLE OFFICIAL COMPACT FOOTER ── */}
      <footer className="w-full bg-[#1e1f20] border-t border-[#2d2f31] py-2 px-6 text-center text-[11px] text-[#80868b] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <span className="font-medium text-[#c4c7c5]">Google Family Link Console</span>
          <span>•</span>
          <span className="hover:underline cursor-pointer">Gizlilik</span>
          <span>•</span>
          <span className="hover:underline cursor-pointer">Şartlar</span>
        </div>
        <div className="text-[10px] text-[#5f6368]">
          Galaxy S20 FE • Android 13
        </div>
      </footer>
    </main>
  );
}
