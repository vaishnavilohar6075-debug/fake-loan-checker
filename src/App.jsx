import { useState, useEffect } from "react";
import {
  Shield,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  Lock,
  Link2Off,
  Search,
  RotateCcw,
  ClipboardPaste,
  Copy,
  Check,
  EyeOff,
  Volume2,
  Square
} from "lucide-react";
import { analyzeMessage } from "./utils/analyzer";

const UI_TEXT = {
  en: {
    brand: "LoanGuard",
    badge: "100% On-Device",
    privacyLine: "Data never leaves your browser • Links are never opened",
    heroTitle: "Spot Fake Loan Messages & Links",
    heroSubtitle:
      "Analyze suspicious loan SMS, WhatsApp messages, or links. Checked 100% locally in your browser.",
    inputLabel: "Message to Inspect",
    pasteBtn: "Paste",
    placeholder: "Paste any suspicious loan SMS, WhatsApp message, or link here...",
    checkBtn: "Analyze Message",
    clearBtn: "Clear",
    scoreLabel: "Risk Score",
    highRisk: "High Risk — Likely Scam",
    mediumRisk: "Suspicious — Verify Carefully",
    lowRisk: "Low Risk — No Major Red Flags",
    summaryCopied: "Copied!",
    copySummary: "Copy Report",
    listenBtn: "Listen",
    stopBtn: "Stop",
    reasonsTitle: "Why This Looks Risky",
    reasonsSafeTitle: "Why This Looks Safe",
    urlsTitle: "Links Inspected Safely (Not Opened)",
    urlsSub: "Not Opened",
    safeStepsTitle: "Safe Next Steps",
    noFlags:
      "No common scam keywords or suspicious link patterns were detected. Always verify directly with your bank before sharing details.",
    noUrls: "No links found in this message.",
    safeUrls: "Links detected, no high-risk URL patterns found.",
    safeSteps: [
      "Do not click links in unsolicited messages.",
      "Never pay upfront fees or deposits for a loan.",
      "Never share OTP, PIN, Aadhaar, or PAN on WhatsApp.",
      "Verify directly with your bank's official branch."
    ],
    footerNote: "100% local on-device analysis • Zero data uploads • Privacy Protected"
  },
  mr: {
    brand: "LoanGuard",
    badge: "१००% ऑन-डिव्हाइस",
    privacyLine: "माहिती कुठेही पाठवली जात नाही • लिंक उघडल्या जात नाहीत",
    heroTitle: "बनावट कर्ज मेसेज आणि लिंक ओळखा",
    heroSubtitle:
      "संशयास्पद कर्ज SMS किंवा व्हॉट्सॲप मेसेज तपासा. सर्व तपासणी तुमच्या ब्राउझरवर सुरक्षितपणे होते.",
    inputLabel: "तपासायचा मेसेज",
    pasteBtn: "पेस्ट करा",
    placeholder: "संशयास्पद कर्ज SMS किंवा व्हॉट्सॲप मेसेज येथे पेस्ट करा...",
    checkBtn: "मेसेज तपासा",
    clearBtn: "साफ करा",
    scoreLabel: "धोका गुण",
    highRisk: "अतिशय धोकादायक — फसवणूक असू शकते",
    mediumRisk: "संशयास्पद — काळजीपूर्वक तपासा",
    lowRisk: "कमी धोका — मोठे धोकादायक संकेत नाहीत",
    summaryCopied: "कॉपी केले!",
    copySummary: "रिपोर्ट कॉपी करा",
    listenBtn: "ऐका",
    stopBtn: "थांबवा",
    reasonsTitle: "हा मेसेज संशयास्पद का वाटतो",
    reasonsSafeTitle: "हा मेसेज सुरक्षित का वाटतो",
    urlsTitle: "तपासलेल्या लिंक (उघडल्या नाहीत)",
    urlsSub: "उघडल्या नाहीत",
    safeStepsTitle: "सुरक्षित राहण्यासाठी पुढे काय करावे",
    noFlags:
      "कोणतेही सामान्य फसवणूक शब्द आढळले नाहीत. तरीही माहिती देण्यापूर्वी थेट बँकेशी संपर्क साधा.",
    noUrls: "या मेसेजमध्ये कोणतीही लिंक आढळली नाही.",
    safeUrls: "लिंक आढळल्या, पण कोणतेही धोकादायक पॅटर्न सापडले नाहीत.",
    safeSteps: [
      "अनोळखी मेसेजमधील लिंकवर क्लिक करू नका.",
      "कर्जासाठी कोणतीही आगाऊ फी किंवा ठेव भरू नका.",
      "OTP, PIN, आधार किंवा पॅन व्हॉट्सॲपवर पाठवू नका.",
      "थेट बँकेच्या अधिकृत शाखेतूनच खात्री करा."
    ],
    footerNote: "१००% स्थानिक ऑन-डिव्हाइस तपासणी • डेटा अपलोड होत नाही • सुरक्षित"
  },
  hi: {
    brand: "LoanGuard",
    badge: "100% ऑन-डिवाइस",
    privacyLine: "डेटा बाहर नहीं जाता • लिंक कभी खोले नहीं जाते",
    heroTitle: "फर्जी लोन मैसेज और लिंक पहचानें",
    heroSubtitle:
      "संदिग्ध लोन SMS, व्हाट्सएप मैसेज या लिंक जांचें। सारी जांच आपके ब्राउज़र में लोकल होती है।",
    inputLabel: "जांचने के लिए मैसेज",
    pasteBtn: "पेस्ट करें",
    placeholder: "कोई भी संदिग्ध लोन SMS या व्हाट्सएप मैसेज यहाँ पेस्ट करें...",
    checkBtn: "मैसेज जांचें",
    clearBtn: "साफ करें",
    scoreLabel: "जोखिम स्कोर",
    highRisk: "उच्च जोखिम — धोखाधड़ी हो सकती है",
    mediumRisk: "संदिग्ध — सावधानी से जांचें",
    lowRisk: "कम जोखिम — कोई बड़ा संकेत नहीं",
    summaryCopied: "कॉपी हो गया!",
    copySummary: "रिपोर्ट कॉपी करें",
    listenBtn: "सुनें",
    stopBtn: "रोकें",
    reasonsTitle: "यह संदिग्ध क्यों लग रहा है",
    reasonsSafeTitle: "यह सुरक्षित क्यों लग रहा है",
    urlsTitle: "जांचे गए लिंक (खोले नहीं गए)",
    urlsSub: "खोले नहीं गए",
    safeStepsTitle: "सुरक्षित रहने के अगले कदम",
    noFlags:
      "कोई सामान्य धोखाधड़ी शब्द या संदिग्ध लिंक नहीं मिला। फिर भी सीधे बैंक से पुष्टि करें।",
    noUrls: "इस मैसेज में कोई लिंक नहीं मिला।",
    safeUrls: "लिंक मिले हैं, लेकिन कोई उच्च जोखिम वाला पैटर्न नहीं मिला।",
    safeSteps: [
      "अनजान मैसेज में दिए लिंक पर क्लिक न करें।",
      "लोन के लिए पहले कोई फीस या डिपॉजिट न दें।",
      "OTP, PIN, आधार या पैन व्हाट्सएप पर न भेजें।",
      "सीधे बैंक की आधिकारिक शाखा से पुष्टि करें।"
    ],
    footerNote: "100% लोकल ऑन-डिवाइस जांच • कोई डेटा अपलोड नहीं • गोपनीयता सुरक्षित"
  }
};

// Auto-detect English, Marathi, or Hindi based on script and common words
function detectLanguage(text) {
  const hasDevanagari = /[\u0900-\u097F]/.test(text);
  if (!hasDevanagari) return "en";

  const marathiMarkers = ["आहे", "नाही", "तुमचा", "तुमची", "कर्ज", "आणि", "शिवाय", "भरा", "तातडीचे", "पाहिजे", "पाठवा", "ॲप", "ळ"];
  const isMarathi = marathiMarkers.some((word) => text.includes(word));
  return isMarathi ? "mr" : "hi";
}

function HighlightedMessage({ text, phrases, level }) {
  if (!phrases || phrases.length === 0) {
    return <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{text}</p>;
  }

  const escaped = phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = text.split(regex);

  const highlightClass =
    level === "high"
      ? "bg-red-100 text-red-900 border border-red-200"
      : "bg-amber-100 text-amber-900 border border-amber-200";

  return (
    <p className="text-slate-800 leading-relaxed whitespace-pre-wrap">
      {parts.map((part, i) =>
        phrases.some((p) => p.toLowerCase() === part.toLowerCase()) ? (
          <mark key={i} className={`${highlightClass} px-1 py-0.5 rounded font-medium`}>
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </p>
  );
}

export default function App() {
  const [lang, setLang] = useState("en");
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const t = UI_TEXT[lang];

  // Stop speech when leaving page or switching language
  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopSpeech = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const handleAnalyze = (customText = input, autoDetect = true) => {
    if (!customText.trim()) return;
    stopSpeech();
    const targetLang = autoDetect ? detectLanguage(customText) : lang;
    setLang(targetLang);
    const res = analyzeMessage(customText, targetLang);
    setResult(res);
  };

  const handleLangChange = (newLang) => {
    stopSpeech();
    setLang(newLang);
    if (input.trim() && result) {
      setResult(analyzeMessage(input, newLang));
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setInput(text);
        const detected = detectLanguage(text);
        setLang(detected);
      }
    } catch {
      // Clipboard access denied
    }
  };

  const handleClear = () => {
    stopSpeech();
    setInput("");
    setResult(null);
    setCopied(false);
  };

  const handleSpeak = () => {
    if (!result || !("speechSynthesis" in window)) return;

    if (isSpeaking) {
      stopSpeech();
      return;
    }

    const verdict =
      result.level === "high"
        ? t.highRisk
        : result.level === "medium"
        ? t.mediumRisk
        : t.lowRisk;

    const reasonsText =
      result.triggeredReasons.length > 0
        ? result.triggeredReasons.map((r) => r.text).join(". ")
        : t.noFlags;

    const fullSpeech = `${verdict}. ${t.scoreLabel}: ${result.score}. ${reasonsText}`;

    const utterance = new SpeechSynthesisUtterance(fullSpeech);
    utterance.lang = lang === "mr" ? "mr-IN" : lang === "hi" ? "hi-IN" : "en-IN";
    utterance.rate = 0.95;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.cancel();
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopySummary = async () => {
    if (!result) return;
    const verdict =
      result.level === "high"
        ? t.highRisk
        : result.level === "medium"
        ? t.mediumRisk
        : t.lowRisk;
    const summary = `LoanGuard Report\nVerdict: ${verdict}\nRisk Score: ${result.score}/100\nWarning Patterns: ${result.triggeredReasons.length}\nLinks Inspected (Not Opened): ${result.urls.length}`;
    await navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const theme = {
    high: {
      banner: "bg-red-50 border-red-200 text-red-700",
      iconBg: "bg-red-600 text-white",
      scoreText: "text-red-600",
      bar: "bg-red-600",
      dot: "bg-red-600",
      linkCard: "bg-red-50 border-red-200 text-red-700"
    },
    medium: {
      banner: "bg-amber-50 border-amber-200 text-amber-800",
      iconBg: "bg-amber-500 text-white",
      scoreText: "text-amber-600",
      bar: "bg-amber-500",
      dot: "bg-amber-500",
      linkCard: "bg-amber-50 border-amber-200 text-amber-800"
    },
    low: {
      banner: "bg-emerald-50 border-emerald-200 text-emerald-800",
      iconBg: "bg-emerald-600 text-white",
      scoreText: "text-emerald-600",
      bar: "bg-emerald-600",
      dot: "bg-emerald-600",
      linkCard: "bg-slate-50 border-slate-200 text-slate-700"
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col font-sans">
      {/* Header / Navbar */}
      <header className="bg-white border-b border-[#E2E8F0] sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#2563EB] text-white flex items-center justify-center shadow-sm">
              <Shield className="w-4 h-4" />
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-900">{t.brand}</span>
            <span className="inline-flex items-center gap-1 bg-emerald-50 text-[#16A34A] border border-emerald-200 text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
              {t.badge}
            </span>
          </div>

          <div className="flex flex-col items-end gap-1">
            <div className="inline-flex bg-slate-100 border border-[#E2E8F0] rounded-full p-0.5">
              {[
                { code: "en", label: "English" },
                { code: "mr", label: "मराठी" },
                { code: "hi", label: "हिंदी" }
              ].map((item) => (
                <button
                  key={item.code}
                  onClick={() => handleLangChange(item.code)}
                  className={`px-3 py-1 text-xs font-medium rounded-full transition cursor-pointer ${
                    lang === item.code
                      ? "bg-[#2563EB] text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="hidden sm:flex items-center gap-1 text-[11px] text-slate-500">
              <Lock className="w-3 h-3" />
              {t.privacyLine}
            </p>
          </div>
        </div>
        {/* Mobile privacy sub-bar */}
        <div className="sm:hidden border-t border-[#E2E8F0] bg-slate-50 py-1.5 px-4 text-center text-[11px] text-slate-600 flex items-center justify-center gap-1">
          <Lock className="w-3 h-3" />
          {t.privacyLine}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        {/* Hero */}
        <section className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {t.heroTitle}
          </h1>
          <p className="text-sm sm:text-base text-slate-600">{t.heroSubtitle}</p>
        </section>

        {/* Input Card */}
        <section className="bg-white rounded-xl border border-[#E2E8F0] shadow-sm p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-700">
              {t.inputLabel}
            </label>
            <button
              onClick={handlePaste}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2563EB] hover:bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-md transition cursor-pointer"
            >
              <ClipboardPaste className="w-3.5 h-3.5" />
              {t.pasteBtn}
            </button>
          </div>

          <textarea
            rows={4}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.placeholder}
            className="w-full rounded-lg border border-[#E2E8F0] bg-white p-3.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent resize-y"
          />

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              onClick={() => handleAnalyze(input, true)}
              disabled={!input.trim()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-blue-700 disabled:bg-blue-300 text-white text-sm font-semibold py-2.5 px-5 rounded-lg transition cursor-pointer disabled:cursor-not-allowed"
            >
              <Search className="w-4 h-4" />
              {t.checkBtn}
            </button>
            <button
              onClick={handleClear}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-[#E2E8F0] text-sm font-medium py-2.5 px-5 rounded-lg transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              {t.clearBtn}
            </button>
          </div>
        </section>

        {/* Results */}
        {result && (
          <section className="space-y-5">
            {/* Highlighted Message Preview */}
            {result.matchedPhrases.length > 0 && (
              <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-sm p-4 sm:p-5 space-y-2">
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  Flagged Phrases Highlighted
                </div>
                <div className="text-sm bg-slate-50 border border-[#E2E8F0] rounded-lg p-3.5">
                  <HighlightedMessage
                    text={input}
                    phrases={result.matchedPhrases}
                    level={result.level}
                  />
                </div>
              </div>
            )}

            {/* Verdict Banner */}
            <div className={`border rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${theme[result.level].banner}`}>
              <div className="flex items-center gap-3.5">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${theme[result.level].iconBg}`}>
                  {result.level === "high" && <ShieldAlert className="w-5 h-5" />}
                  {result.level === "medium" && <AlertTriangle className="w-5 h-5" />}
                  {result.level === "low" && <ShieldCheck className="w-5 h-5" />}
                </div>
                <div>
                  <h2 className="text-lg font-bold leading-snug">
                    {result.level === "high" && t.highRisk}
                    {result.level === "medium" && t.mediumRisk}
                    {result.level === "low" && t.lowRisk}
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {result.triggeredReasons.length} warning pattern(s) • {result.urls.length} link(s) checked safely
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
                <div className="flex-1 sm:w-44 space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-medium text-slate-600">{t.scoreLabel}:</span>
                    <span className={`text-xl font-extrabold ${theme[result.level].scoreText}`}>
                      {result.score}/100
                    </span>
                  </div>
                  <div className="w-full h-2 bg-white/80 border border-black/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${theme[result.level].bar}`}
                      style={{ width: `${Math.max(result.score, 6)}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={handleSpeak}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-[#E2E8F0] text-xs font-semibold px-3 py-2 rounded-lg shadow-xs transition cursor-pointer"
                  >
                    {isSpeaking ? (
                      <>
                        <Square className="w-3.5 h-3.5 text-red-600 fill-red-600" />
                        {t.stopBtn}
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5 text-[#2563EB]" />
                        {t.listenBtn}
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleCopySummary}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-[#E2E8F0] text-xs font-semibold px-3 py-2 rounded-lg shadow-xs transition cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? t.summaryCopied : t.copySummary}
                  </button>
                </div>
              </div>
            </div>

            {/* Two-Column Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {/* Why Risky / Safe */}
              <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-sm p-5 space-y-3">
                <h3 className="text-sm font-bold text-slate-900">
                  {result.level === "low" ? t.reasonsSafeTitle : t.reasonsTitle}
                </h3>
                {result.triggeredReasons.length === 0 ? (
                  <p className="text-sm text-slate-600 leading-relaxed">{t.noFlags}</p>
                ) : (
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {result.triggeredReasons.map((r) => (
                      <li key={r.id} className="flex items-start gap-2.5">
                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${theme[result.level].dot}`} />
                        <span>{r.text}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Links Inspected */}
              <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-sm p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900 inline-flex items-center gap-1.5">
                    <Link2Off className="w-4 h-4 text-slate-500" />
                    {t.urlsTitle}
                  </h3>
                  <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                    <EyeOff className="w-3 h-3" />
                    {t.urlsSub}
                  </span>
                </div>

                {result.urlFlags.length === 0 ? (
                  <div className="bg-slate-50 border border-[#E2E8F0] rounded-lg p-3 text-sm text-slate-600 flex items-center gap-2">
                    <EyeOff className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{result.urls.length > 0 ? t.safeUrls : t.noUrls}</span>
                  </div>
                ) : (
                  <ul className="space-y-2 text-sm">
                    {result.urlFlags.map((flag, i) => (
                      <li
                        key={i}
                        className={`border rounded-lg p-3 flex items-start gap-2.5 ${theme[result.level].linkCard}`}
                      >
                        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <div className="font-mono text-xs font-semibold break-all">{flag.url}</div>
                          <div className="text-xs opacity-90 mt-0.5">{flag.issue}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Safe Next Steps */}
            <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-sm p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900">{t.safeStepsTitle}</h3>
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                {t.safeSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-semibold text-slate-500 shrink-0">{i + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E2E8F0] bg-white py-4 px-4 text-center text-xs text-slate-500">
        {t.footerNote}
      </footer>
    </div>
  );
}