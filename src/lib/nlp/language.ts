export interface LanguageMetadata {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  script: string;
  stopwords: string[];
}

export interface LanguageMatch {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  script: string;
  score: number;
}

export interface LanguageResult {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  confidence: number; // 0 - 100
  script: string;
  distribution: LanguageMatch[];
}

export const LANGUAGES: Record<string, LanguageMetadata> = {
  en: {
    code: "en",
    name: "English",
    nativeName: "English",
    flag: "🇬🇧",
    script: "Latin script",
    stopwords: ["the", "be", "to", "of", "and", "a", "in", "that", "have", "i", "it", "for", "not", "on", "with", "he", "as", "you", "do", "at", "this", "but", "his", "by", "from", "they", "we", "say", "her", "she", "or", "an", "will", "my", "one", "all", "would", "there", "their", "what", "so", "up", "out", "if", "about", "who", "get", "which", "go", "me", "is", "are", "was", "were", "been", "has", "had", "love", "great", "good", "bad", "very"],
  },
  fr: {
    code: "fr",
    name: "French",
    nativeName: "Français",
    flag: "🇫🇷",
    script: "Latin script",
    stopwords: ["je", "tu", "il", "elle", "nous", "vous", "ils", "elles", "le", "la", "les", "un", "une", "des", "du", "de", "et", "est", "sont", "pas", "pour", "dans", "sur", "avec", "que", "qui", "ce", "cette", "ces", "mon", "ma", "mes", "m'appelle", "bonjour", "merci", "oui", "non", "plus", "fait", "comme", "mais", "aussi", "bien", "très", "tout", "tous", "avec", "sans"],
  },
  es: {
    code: "es",
    name: "Spanish",
    nativeName: "Español",
    flag: "🇪🇸",
    script: "Latin script",
    stopwords: ["el", "la", "los", "las", "un", "una", "unos", "unas", "y", "o", "de", "del", "en", "que", "es", "son", "con", "por", "para", "como", "mas", "más", "pero", "si", "no", "yo", "tu", "él", "ella", "nosotros", "ustedes", "ellos", "hola", "gracias", "muy", "bien", "todo", "todos", "esta", "este", "estos", "estas", "hacer", "me", "te", "se", "lo", "mi", "mis"],
  },
  de: {
    code: "de",
    name: "German",
    nativeName: "Deutsch",
    flag: "🇩🇪",
    script: "Latin script",
    stopwords: ["der", "die", "das", "und", "in", "den", "von", "zu", "mit", "sich", "des", "auf", "für", "ist", "im", "dem", "nicht", "ein", "eine", "einer", "eines", "einen", "einem", "als", "auch", "es", "an", "er", "hat", "dass", "sie", "nach", "wird", "bei", "oder", "um", "wir", "guten", "tag", "hallo", "danke", "sehr", "gut", "schlecht", "jahr", "aus"],
  },
  it: {
    code: "it",
    name: "Italian",
    nativeName: "Italiano",
    flag: "🇮🇹",
    script: "Latin script",
    stopwords: ["il", "lo", "la", "i", "gli", "le", "un", "uno", "una", "e", "ed", "o", "di", "del", "della", "dei", "delle", "in", "con", "su", "per", "tra", "fra", "che", "chi", "non", "si", "ma", "come", "ciao", "grazie", "molto", "bene", "questo", "questa", "sono", "tutto", "tutti", "quando", "perché", "più"],
  },
  pt: {
    code: "pt",
    name: "Portuguese",
    nativeName: "Português",
    flag: "🇵🇹",
    script: "Latin script",
    stopwords: ["o", "a", "os", "as", "um", "uma", "uns", "umas", "e", "ou", "de", "do", "da", "dos", "das", "em", "no", "na", "nos", "nas", "que", "com", "por", "para", "como", "mas", "se", "não", "olá", "obrigado", "obrigada", "muito", "bem", "este", "esta", "estamos", "são", "mais", "tudo", "todos"],
  },
  nl: {
    code: "nl",
    name: "Dutch",
    nativeName: "Nederlands",
    flag: "🇳🇱",
    script: "Latin script",
    stopwords: ["de", "het", "een", "en", "van", "in", "is", "op", "te", "met", "voor", "niet", "dat", "die", "om", "ook", "als", "zijn", "er", "naar", "aan", "hallo", "dank", "zeer", "goed", "maar", "wel", "of", "uit", "door", "over"],
  },
  ru: {
    code: "ru",
    name: "Russian",
    nativeName: "Русский",
    flag: "🇷🇺",
    script: "Cyrillic script",
    stopwords: ["и", "в", "не", "на", "я", "с", "что", "по", "но", "как", "к", "у", "из", "за", "от", "о", "так", "его", "все", "ею", "меня", "привет", "спасибо", "очень", "хорошо", "это", "этот", "был", "была", "было", "были"],
  },
  ja: {
    code: "ja",
    name: "Japanese",
    nativeName: "日本語",
    flag: "🇯🇵",
    script: "Japanese script (Kana/Kanji)",
    stopwords: ["です", "ます", "の", "に", "は", "を", "た", "が", "で", "て", "と", "し", "れ", "さ", "ある", "いる", "も", "する", "から", "な", "こと", "私", "あなた", "これ", "それ", "素晴らしい", "ありがとう", "こんにちは"],
  },
  zh: {
    code: "zh",
    name: "Chinese",
    nativeName: "中文",
    flag: "🇨🇳",
    script: "Han script (Chinese)",
    stopwords: ["的", "我", "是", "了", "在", "他", "它", "她", "们", "就", "不", "人", "都", "一", "一个", "上", "也", "很", "到", "说", "要", "去", "你", "会", "着", "没有", "看", "好", "自己", "这", "你好", "谢谢"],
  },
  hi: {
    code: "hi",
    name: "Hindi",
    nativeName: "हिन्दी",
    flag: "🇮🇳",
    script: "Devanagari script",
    stopwords: ["है", "हैं", "का", "की", "के", "में", "और", "से", "को", "पर", "यह", "वह", "ने", "एक", "इस", "उस", "जो", "कर", "किया", "लिए", "नहीं", "नमस्ते", "धन्यवाद", "बहुत", "अच्छा", "आप", "हम", "मैं"],
  },
  ar: {
    code: "ar",
    name: "Arabic",
    nativeName: "العربية",
    flag: "🇸🇦",
    script: "Arabic script",
    stopwords: ["في", "من", "على", "أن", "إلى", "عن", "لا", "ما", "مع", "هذا", "هذه", "التي", "الذي", "كان", "كانت", "أو", "ثم", "أنا", "أنت", "مرحبا", "شكرا", "جدا", "ممتاز", "نعم", "كل"],
  },
  ko: {
    code: "ko",
    name: "Korean",
    nativeName: "한국어",
    flag: "🇰🇷",
    script: "Hangul script",
    stopwords: ["이", "그", "저", "것", "수", "등", "들", "및", "에서", "그리고", "하지만", "있다", "없다", "안녕하세요", "감사합니다", "좋은", "최고"],
  },
  tr: {
    code: "tr",
    name: "Turkish",
    nativeName: "Türkçe",
    flag: "🇹🇷",
    script: "Latin script",
    stopwords: ["bir", "ve", "bu", "de", "da", "için", "en", "çok", "ile", "o", "bu", "şu", "ne", "ama", "daha", "gibi", "kadar", "sonra", "merhaba", "teşekkürler", "harika", "evet", "hayır"],
  },
  pl: {
    code: "pl",
    name: "Polish",
    nativeName: "Polski",
    flag: "🇵🇱",
    script: "Latin script",
    stopwords: ["i", "w", "na", "z", "do", "ze", "o", "to", "się", "nie", "jak", "ale", "że", "od", "po", "za", "co", "dla", "tak", "bardzo", "dziękuję", "cześć", "dobry"],
  },
  sv: {
    code: "sv",
    name: "Swedish",
    nativeName: "Svenska",
    flag: "🇸🇪",
    script: "Latin script",
    stopwords: ["och", "i", "att", "det", "som", "en", "på", "är", "av", "för", "med", "till", "den", "har", "de", "inte", "om", "ett", "han", "hon", "hej", "tack", "mycket", "bra"],
  },
  el: {
    code: "el",
    name: "Greek",
    nativeName: "Ελληνικά",
    flag: "🇬🇷",
    script: "Greek script",
    stopwords: ["και", "να", "το", "στην", "τον", "της", "για", "που", "είναι", "από", "με", "στα", "τα", "στο", "γεια", "ευχαριστώ", "πολύ", "καλό"],
  },
  vi: {
    code: "vi",
    name: "Vietnamese",
    nativeName: "Tiếng Việt",
    flag: "🇻🇳",
    script: "Latin script",
    stopwords: ["và", "của", "la", "là", "trong", "có", "cho", "được", "không", "với", "người", "như", "này", "đó", "xin", "chào", "cảm", "ơn", "rất", "tốt"],
  },
  id: {
    code: "id",
    name: "Indonesian",
    nativeName: "Bahasa Indonesia",
    flag: "🇮🇩",
    script: "Latin script",
    stopwords: ["yang", "di", "dan", "dari", "untuk", "dengan", "ini", "itu", "tidak", "akan", "pada", "bisa", "halo", "terima", "kasih", "sangat", "bagus"],
  },
};

/**
 * Detect script family based on character code points
 */
function detectScript(text: string): { script: string; primaryLangHint?: string } {
  let cyrillic = 0;
  let devanagari = 0;
  let han = 0;
  let kana = 0;
  let hangul = 0;
  let arabic = 0;
  let greek = 0;

  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    if (code >= 0x0400 && code <= 0x04ff) cyrillic++;
    else if (code >= 0x0900 && code <= 0x097f) devanagari++;
    else if (code >= 0x3040 && code <= 0x30ff) kana++;
    else if (code >= 0x4e00 && code <= 0x9fff) han++;
    else if ((code >= 0xac00 && code <= 0xd7af) || (code >= 0x1100 && code <= 0x11ff)) hangul++;
    else if (code >= 0x0600 && code <= 0x06ff) arabic++;
    else if (code >= 0x0370 && code <= 0x03ff) greek++;
  }

  const totalNonAscii = cyrillic + devanagari + han + kana + hangul + arabic + greek;
  if (totalNonAscii === 0) return { script: "Latin script" };

  if (cyrillic > totalNonAscii * 0.3) return { script: "Cyrillic script", primaryLangHint: "ru" };
  if (devanagari > totalNonAscii * 0.3) return { script: "Devanagari script", primaryLangHint: "hi" };
  if (hangul > totalNonAscii * 0.3) return { script: "Hangul script", primaryLangHint: "ko" };
  if (kana > 0 || (han > 0 && kana > 0)) return { script: "Japanese script (Kana/Kanji)", primaryLangHint: "ja" };
  if (han > totalNonAscii * 0.3) return { script: "Han script (Chinese)", primaryLangHint: "zh" };
  if (arabic > totalNonAscii * 0.3) return { script: "Arabic script", primaryLangHint: "ar" };
  if (greek > totalNonAscii * 0.3) return { script: "Greek script", primaryLangHint: "el" };

  return { script: "Latin script" };
}

/**
 * Detect language from raw text input in real-time
 */
export function detectLanguage(text: string): LanguageResult {
  const trimmed = text.trim();
  if (!trimmed || trimmed.length < 2) {
    return {
      code: "en",
      name: "English",
      nativeName: "English",
      flag: "🇬🇧",
      confidence: 100,
      script: "Latin script",
      distribution: [
        { code: "en", name: "English", nativeName: "English", flag: "🇬🇧", script: "Latin script", score: 100 },
      ],
    };
  }

  const scriptInfo = detectScript(trimmed);

  if (scriptInfo.primaryLangHint && LANGUAGES[scriptInfo.primaryLangHint]) {
    const meta = LANGUAGES[scriptInfo.primaryLangHint];
    return {
      code: meta.code,
      name: meta.name,
      nativeName: meta.nativeName,
      flag: meta.flag,
      confidence: 96,
      script: meta.script,
      distribution: [
        { code: meta.code, name: meta.name, nativeName: meta.nativeName, flag: meta.flag, script: meta.script, score: 96 },
        { code: "en", name: "English", nativeName: "English", flag: "🇬🇧", script: "Latin script", score: 4 },
      ],
    };
  }

  const normalized = trimmed.toLowerCase();
  const tokens = normalized.match(/\b[\p{L}'’\-]+\b/gu) || normalized.split(/\s+/);

  const scores: Record<string, number> = {};
  for (const langKey of Object.keys(LANGUAGES)) {
    scores[langKey] = 0;
  }

  for (const token of tokens) {
    for (const [key, lang] of Object.entries(LANGUAGES)) {
      if (lang.stopwords.includes(token)) {
        const weight = lang.code === "en" ? 1.0 : 1.8;
        scores[key] += weight;
      }
    }
  }

  if (/[ñ¿¡]/i.test(trimmed)) scores["es"] += 5;
  if (/[çàâêîôûëïü]/i.test(trimmed) && /\b(je|le|la|de|est|du|des|pas|bonjour|merci|un|une|m'appelle)\b/i.test(trimmed)) scores["fr"] += 7;
  if (/[äöüß]/i.test(trimmed)) scores["de"] += 5;
  if (/[ãõçáéíóú]/i.test(trimmed) && /\b(para|com|não|obrigado|uma|esta)\b/i.test(trimmed)) scores["pt"] += 5;
  if (/[àèéìòù]/i.test(trimmed) && /\b(ciao|grazie|del|della|che)\b/i.test(trimmed)) scores["it"] += 5;
  if (/\b(het|een|zijn|voor|geen)\b/i.test(trimmed)) scores["nl"] += 4;
  if (/\b(dziękuję|cześć|jest|bardzo)\b/i.test(trimmed)) scores["pl"] += 5;
  if (/\b(tack|mycket|och|svenska)\b/i.test(trimmed)) scores["sv"] += 5;

  let totalScore = 0;
  for (const score of Object.values(scores)) {
    totalScore += score;
  }

  if (totalScore === 0) {
    return {
      code: "en",
      name: "English",
      nativeName: "English",
      flag: "🇬🇧",
      confidence: 85,
      script: scriptInfo.script,
      distribution: [
        { code: "en", name: "English", nativeName: "English", flag: "🇬🇧", script: scriptInfo.script, score: 85 },
      ],
    };
  }

  const matches: LanguageMatch[] = [];
  for (const [key, score] of Object.entries(scores)) {
    if (score > 0) {
      const meta = LANGUAGES[key];
      const percent = Math.min(99, Math.max(10, Math.round((score / totalScore) * 100)));
      matches.push({
        code: meta.code,
        name: meta.name,
        nativeName: meta.nativeName,
        flag: meta.flag,
        script: meta.script,
        score: percent,
      });
    }
  }

  matches.sort((a, b) => b.score - a.score);

  const bestMatch = matches[0] || {
    code: "en",
    name: "English",
    nativeName: "English",
    flag: "🇬🇧",
    script: "Latin script",
    score: 85,
  };

  const topConfidence = Math.min(99, Math.max(72, bestMatch.score > 70 ? bestMatch.score : 85));

  return {
    code: bestMatch.code,
    name: bestMatch.name,
    nativeName: bestMatch.nativeName,
    flag: bestMatch.flag,
    confidence: topConfidence,
    script: bestMatch.script,
    distribution: matches.slice(0, 4),
  };
}
