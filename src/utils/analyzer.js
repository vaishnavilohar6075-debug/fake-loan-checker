import { RISK_RULES, SUSPICIOUS_URL_PATTERNS } from "../data/rules";

export function analyzeMessage(text, lang = "en") {
  if (!text || !text.trim()) return null;

  const lowerText = text.toLowerCase();
  let score = 0;
  const triggeredReasons = [];
  const matchedPhrases = [];

  for (const rule of RISK_RULES) {
    const found = rule.keywords.filter((kw) => lowerText.includes(kw.toLowerCase()));
    if (found.length > 0) {
      score += rule.weight;
      matchedPhrases.push(...found);
      triggeredReasons.push({
        id: rule.id,
        text: rule.reason[lang] || rule.reason.en,
        matches: found
      });
    }
  }

  const urlRegex = /(https?:\/\/[^\s]+|(?:www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(?:\/[^\s]*)?)/gi;
  const urls = text.match(urlRegex) || [];
  const urlFlags = [];

  urls.forEach((url) => {
    SUSPICIOUS_URL_PATTERNS.forEach((pattern) => {
      if (pattern.regex.test(url)) {
        score += 20;
        urlFlags.push({ url, issue: pattern.label });
        matchedPhrases.push(url);
      }
    });
  });

  score = Math.min(score, 100);

  let level = "low";
  if (score >= 60) level = "high";
  else if (score >= 30) level = "medium";

  return {
    score,
    level,
    triggeredReasons,
    urlFlags,
    urls,
    matchedPhrases: [...new Set(matchedPhrases)]
  };
}