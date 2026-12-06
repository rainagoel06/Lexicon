export const STOPWORDS = new Set([
  "a","about","above","after","again","against","all","am","an","and","any","are","aren't","as","at",
  "be","because","been","before","being","below","between","both","but","by",
  "can","cannot","could","couldn't",
  "did","didn't","do","does","doesn't","doing","don't","down","during",
  "each","few","for","from","further",
  "had","hadn't","has","hasn't","have","haven't","having","he","he'd","he'll","he's","her","here","here's","hers","herself","him","himself","his","how","how's",
  "i","i'd","i'll","i'm","i've","if","in","into","is","isn't","it","it's","its","itself",
  "just",
  "let's",
  "me","more","most","mustn't","my","myself",
  "no","nor","not","now",
  "of","off","on","once","only","or","other","ought","our","ours","ourselves","out","over","own",
  "same","shan't","she","she'd","she'll","she's","should","shouldn't","so","some","such",
  "than","that","that's","the","their","theirs","them","themselves","then","there","there's","these","they","they'd","they'll","they're","they've","this","those","through","to","too",
  "under","until","up",
  "very",
  "was","wasn't","we","we'd","we'll","we're","we've","were","weren't","what","what's","when","when's","where","where's","which","while","who","who's","whom","why","why's","with","won't","would","wouldn't",
  "you","you'd","you'll","you're","you've","your","yours","yourself","yourselves",
  "im","dont","cant","wont","youre","its","theyre",
]);

export const POSITIVE_WORDS: Record<string, number> = {
  good: 1, great: 2, excellent: 2.5, amazing: 2.5, awesome: 2.5, fantastic: 2.5, wonderful: 2,
  love: 2, loved: 2, loving: 1.5, like: 1, liked: 1, best: 2, better: 1, happy: 1.5, happiness: 1.5,
  joy: 1.5, joyful: 1.5, delighted: 2, pleased: 1.5, satisfied: 1.5, satisfying: 1.5, glad: 1.5,
  perfect: 2.5, brilliant: 2, superb: 2.5, outstanding: 2.5, impressive: 2, impressed: 2,
  recommend: 1.5, recommended: 1.5, favorite: 1.5, favourite: 1.5, beautiful: 1.5, nice: 1,
  fun: 1, enjoy: 1.5, enjoyed: 1.5, enjoyable: 1.5, positive: 1.5, success: 1.5, successful: 1.5,
  win: 1.5, winning: 1.5, won: 1.5, smooth: 1, fast: 0.8, reliable: 1.5, helpful: 1.5, friendly: 1.5,
  thanks: 1, thank: 1, grateful: 1.5, appreciate: 1.5, appreciated: 1.5, quality: 1, comfortable: 1,
  worth: 1, easy: 1, efficient: 1.5, innovative: 1.5, elegant: 1.5, delightful: 2, smart: 1,
  incredible: 2.5, exceptional: 2.5, flawless: 2.5, seamless: 1.5, top: 1, cool: 1, solid: 1,
};

export const NEGATIVE_WORDS: Record<string, number> = {
  bad: 1, terrible: 2.5, horrible: 2.5, awful: 2.5, worst: 2.5, poor: 1.5, hate: 2, hated: 2,
  hating: 1.5, dislike: 1.5, disliked: 1.5, disappointing: 2, disappointed: 2, disappointment: 2,
  sad: 1.5, angry: 1.5, anger: 1.5, upset: 1.5, annoyed: 1.5, annoying: 1.5, frustrated: 1.8,
  frustrating: 1.8, useless: 2, worthless: 2, broken: 1.5, fail: 1.5, failed: 1.5, failure: 1.5,
  problem: 1, problems: 1, issue: 1, issues: 1, bug: 1, bugs: 1, error: 1, errors: 1, slow: 1,
  waste: 1.5, wasted: 1.5, cheap: 0.8, fake: 1.5, scam: 2.5, rude: 1.5, unacceptable: 2, negative: 1.5,
  regret: 1.8, regretted: 1.8, disgusting: 2.5, nasty: 2, pathetic: 2, mediocre: 1.2, boring: 1.2,
  confusing: 1.3, unreliable: 1.8, dangerous: 1.8, painful: 1.5, uncomfortable: 1.3, delay: 1,
  delayed: 1, complain: 1.5, complaint: 1.5, refund: 1, broke: 1.5, crash: 1.8, crashed: 1.8,
  glitchy: 1.5, overpriced: 1.5, misleading: 1.8, ignored: 1.5, rejected: 1.5, sorry: 0.8,
};

export const NEGATIONS = new Set(["not", "no", "never", "n't", "cannot", "without", "hardly", "barely"]);
export const INTENSIFIERS: Record<string, number> = {
  very: 1.4, extremely: 1.7, incredibly: 1.7, really: 1.3, so: 1.2, totally: 1.4, absolutely: 1.6,
  utterly: 1.6, highly: 1.3, super: 1.3, quite: 1.15,
};

export const TOPIC_KEYWORDS: Record<string, string[]> = {
  Technology: ["software","app","tech","technology","computer","ai","algorithm","data","code","coding","developer","internet","device","gadget","smartphone","laptop","cloud","cybersecurity","robot","automation","hardware","website","server","network","programming","startup"],
  Business: ["business","market","company","finance","investment","stock","revenue","profit","economy","startup","entrepreneur","sales","customer","marketing","brand","strategy","industry","corporate","trade","budget","funding","merger","acquisition"],
  Health: ["health","medical","doctor","hospital","medicine","disease","treatment","patient","wellness","fitness","diet","nutrition","therapy","mental","exercise","vaccine","symptom","clinic","surgery","healthcare"],
  Sports: ["game","team","player","match","score","tournament","league","championship","coach","athlete","football","basketball","soccer","cricket","tennis","goal","win","season","stadium","olympic"],
  Entertainment: ["movie","film","music","song","actor","actress","celebrity","show","concert","album","tv","series","theater","drama","comedy","festival","streaming","artist","performance"],
  Politics: ["government","election","policy","president","senator","congress","vote","political","law","legislation","minister","parliament","campaign","democracy","diplomat","reform"],
  Science: ["research","study","scientist","experiment","discovery","physics","chemistry","biology","space","climate","environment","laboratory","theory","universe","genetic","astronomy"],
  Education: ["school","student","teacher","university","college","course","education","learning","classroom","curriculum","exam","degree","academic","lecture","scholarship"],
  Travel: ["travel","trip","flight","hotel","vacation","destination","tourist","tourism","airport","journey","cruise","passport","itinerary","resort","backpacking"],
  Food: ["food","recipe","restaurant","cuisine","cooking","chef","meal","dish","flavor","ingredient","dining","kitchen","taste","menu","dessert"],
  "Customer Service": ["support","service","complaint","refund","order","delivery","shipping","customer","response","representative","warranty","return","subscription"],
};

export const SPAM_TRIGGER_WORDS: Record<string, number> = {
  free: 1.5, win: 1.5, winner: 2, "won": 1.5, cash: 1.8, prize: 1.8, congratulations: 1.5,
  urgent: 1.8, act: 0.8, "act now": 2, "click here": 2.2, "limited time": 1.8, guarantee: 1.5,
  guaranteed: 1.8, offer: 1, discount: 0.9, deal: 0.7, "buy now": 2, subscribe: 1, unsubscribe: 1,
  credit: 1.3, loan: 1.5, "risk-free": 2, viagra: 2.5, crypto: 1.3, bitcoin: 1.3, investment: 1,
  "make money": 2.2, "work from home": 1.8, income: 1.2, million: 1.5, lottery: 2.2, casino: 2,
  bonus: 1.3, "no cost": 1.6, "no obligation": 1.6, "call now": 1.8, "order now": 1.8, exclusive: 1,
  "100% free": 2.2, verify: 1, "verify your account": 2, password: 1.3, "bank account": 1.6,
  inheritance: 2, "you have been selected": 2.2, giveaway: 1.6, cheap: 0.8, pills: 1.6, weight: 0.6,
  "double your": 2, "earn extra": 1.8,
};
