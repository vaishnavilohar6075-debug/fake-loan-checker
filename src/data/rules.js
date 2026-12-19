export const RISK_RULES = [
  {
    id: "upfront_fee",
    weight: 35,
    keywords: [
      "processing fee", "registration fee", "gst first", "security deposit",
      "advance fee", "insurance charge", "refundable fee", "pay first",
      "प्रोसेसिंग फी", "नोंदणी शुल्क", "आगाऊ रक्कम", "सुरक्षा ठेव", "फी भरा",
      "प्रोसेसिंग फीस", "रजिस्ट्रेशन चार्ज", "अग्रिम राशि", "सिक्योरिटी डिपॉजिट", "पहले भुगतान"
    ],
    reason: {
      en: "Asks for an upfront fee or deposit before giving the loan. Real lenders deduct fees from the loan amount.",
      mr: "कर्ज देण्यापूर्वी आगाऊ फी किंवा ठेव मागितली जात आहे. खऱ्या बँका थेट फी मागत नाहीत.",
      hi: "लोन देने से पहले फीस या डिपॉजिट मांगा जा रहा है। असली बैंक पहले पैसे नहीं मांगते।"
    }
  },
  {
    id: "unrealistic_offer",
    weight: 25,
    keywords: [
      "guaranteed approval", "no cibil", "0% interest", "zero interest",
      "instant approval", "no documents", "pre-approved loan",
      "हमी कर्ज", "सिबिल शिवाय", "कागदपत्रांशिवाय", "०% व्याज",
      "गारंटीड लोन", "बिना सिबिल", "बिना दस्तावेज", "0% ब्याज"
    ],
    reason: {
      en: "Promises unrealistic terms like guaranteed approval, no CIBIL check, or 0% interest.",
      mr: "सिबिल तपासणीशिवाय, कागदपत्रांशिवाय किंवा ०% व्याजावर खात्रीशीर कर्जाचे अवास्तव आश्वासन दिले आहे.",
      hi: "बिना सिबिल जांच, बिना दस्तावेज या 0% ब्याज पर पक्के लोन का अवास्तविक वादा किया गया है।"
    }
  },
  {
    id: "urgency",
    weight: 20,
    keywords: [
      "urgent", "last chance", "expires today", "within 2 hours", "limited time",
      "offer valid today", "account blocked", "legal action",
      "तातडीचे", "शेवटची संधी", "आजच संपेल", "खाते बंद",
      "तुरंत", "आखिरी मौका", "आज समाप्त", "खाता बंद"
    ],
    reason: {
      en: "Uses urgency or fear tactics to pressure you into acting without checking.",
      mr: "तुम्हाला विचार न करता निर्णय घ्यायला लावण्यासाठी घाई किंवा भीती दाखवली आहे.",
      hi: "आपको बिना सोचे-समझे क्लिक करने के लिए मजबूर करने हेतु जल्दबाजी या डर दिखाया गया है।"
    }
  },
  {
    id: "sensitive_info",
    weight: 25,
    keywords: [
      "otp", "pin", "cvv", "share aadhaar", "send pan", "whatsapp number",
      "telegram", "bank password",
      "ओटीपी", "पिन", "व्हॉट्सॲपवर पाठवा", "आधार पाठवा",
      "व्हाट्सएप पर भेजें", "आधार भेजें", "पैन भेजें"
    ],
    reason: {
      en: "Asks for sensitive details (OTP, PIN, Aadhaar/PAN) or pushes you to personal WhatsApp/Telegram.",
      mr: "OTP, PIN, आधार किंवा पॅनसारखी वैयक्तिक माहिती मागितली जात आहे किंवा व्हॉट्सॲपवर बोलायला सांगितले आहे.",
      hi: "OTP, PIN, आधार या पैन जैसी निजी जानकारी मांगी जा रही है या व्हाट्सएप/टेलीग्राम पर बुलाया जा रहा है।"
    }
  }
];

export const SUSPICIOUS_URL_PATTERNS = [
  { regex: /(bit\.ly|tinyurl\.com|cutt\.ly|t\.co|goo\.gl|rb\.gy)/i, label: "Shortened link hides real destination" },
  { regex: /http:\/\/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/i, label: "Raw IP address used instead of a bank domain" },
  { regex: /\.(xyz|top|click|loan|gq|ml|tk|cf)\b/i, label: "Unusual / high-risk domain extension" },
  { regex: /^http:\/\//i, label: "Insecure HTTP link (not HTTPS)" }
];