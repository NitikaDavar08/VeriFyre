
const API_BASE = "https://verifyre-backend.onrender.com";

// Cache the popup result elements after popup.html has been parsed.
const urlResultBox = document.getElementById("urlResult");
const newsResultBox = document.getElementById("newsResult");
const upiResultBox = document.getElementById("upiResult");

const LANG_KEY = "preferredLanguage";

const LANGUAGES = {
  hinglish: {
    languageNote: "Aapki choice is browser mein save rahegi.",
    settings: "Settings", preferredLanguage: "Apni language choose karein", active: "ACTIVE",
    intro: "Websites, messages aur news check karne ki ek jagah.",
    websiteProtection: "Website Protection", liveCheck: "Current tab ka live check",
    newsVerification: "News Verification", checkClaim: "Claim ya screenshot verify karein",
    newsClaim: "News claim", newsPlaceholder: "News claim ya viral message paste karein...",
    screenshotOptional: "Screenshot (optional)", verifyGemini: "Gemini se verify karein",
    upiDetection: "UPI Fraud Detection", scanPayments: "Suspicious payment messages scan karein",
    upiSms: "UPI / bank SMS", upiPlaceholder: "Suspicious UPI ya bank SMS paste karein...",
    scanTransaction: "Transaction scan karein", footerTagline: "TRUST KARNE SE PEHLE VERIFY KAREIN",
    noUrl: "Is tab ka scan result abhi available nahi hai. Website refresh karke VeriFyre dobara kholein.",
    unavailable: "URL scan available nahi hai", noThreat: "KOI KNOWN THREAT NAHI MILA",
    knownThreat: "KNOWN THREAT LISTING", review: "CAUTION — UNVERIFIED SIGNAL",
    details: "Details", website: "Website", mlScore: "ML Risk Score",
    safeNote: "Available checks mein koi known threat nahi mila. Iska matlab 100% safe hone ki guarantee nahi hai.",
    threatNote: "Is exact URL ka threat-intelligence listing se match mila hai. Is par credentials ya payment details enter na karein.",
    verifyWait: "Gemini se news verify ho rahi hai...", newsEmpty: "Pehle news claim likhein ya screenshot choose karein.",
    newsFail: "News verification fail hui", newsNoResult: "Koi verification result nahi mila.",
    upiEmpty: "Pehle SMS ya UPI transaction message paste karein.", upiWait: "Transaction message scan ho raha hai...",
    upiFail: "UPI scan fail hua", risk: "Risk probability", normal: "Model ke mutabik message normal lagta hai.",
    fraud: "FRAUD ALERT: Apna UPI PIN enter na karein aur suspicious links par click na karein.",
    unavailableError: "URL scan unavailable"
  },

  hi: {
    languageNote: "आपकी पसंद इस ब्राउज़र में सेव रहेगी।",
    settings: "सेटिंग्स", preferredLanguage: "अपनी भाषा चुनें", active: "सक्रिय",
    intro: "वेबसाइट, संदेश और समाचार जाँचने की एक जगह।",
    websiteProtection: "वेबसाइट सुरक्षा", liveCheck: "वर्तमान टैब की लाइव जाँच",
    newsVerification: "समाचार सत्यापन", checkClaim: "दावे या स्क्रीनशॉट की जाँच करें",
    newsClaim: "समाचार दावा", newsPlaceholder: "समाचार दावा या वायरल संदेश यहाँ लिखें...",
    screenshotOptional: "स्क्रीनशॉट (वैकल्पिक)", verifyGemini: "Gemini से सत्यापित करें",
    upiDetection: "UPI धोखाधड़ी जाँच", scanPayments: "संदिग्ध भुगतान संदेशों की जाँच करें",
    upiSms: "UPI / बैंक SMS", upiPlaceholder: "संदिग्ध UPI या बैंक SMS यहाँ लिखें...",
    scanTransaction: "लेन-देन की जाँच करें", footerTagline: "भरोसा करने से पहले जाँचें",
    noUrl: "इस टैब का स्कैन परिणाम अभी उपलब्ध नहीं है। वेबसाइट रीफ़्रेश करके VeriFyre फिर खोलें।",
    unavailable: "URL जाँच उपलब्ध नहीं है", noThreat: "कोई ज्ञात खतरा नहीं मिला",
    knownThreat: "ज्ञात खतरे की सूची में मिला", review: "सावधानी — अपुष्ट संकेत",
    details: "विवरण", website: "वेबसाइट", mlScore: "ML जोखिम स्कोर",
    safeNote: "उपलब्ध जाँच में कोई ज्ञात खतरा नहीं मिला। यह वेबसाइट सुरक्षित होने की गारंटी नहीं है।",
    threatNote: "इस URL का खतरा-सूचना सूची से मिलान हुआ है। यहाँ लॉगिन या भुगतान विवरण न डालें।",
    verifyWait: "Gemini समाचार की जाँच कर रहा है...", newsEmpty: "पहले समाचार दावा लिखें या स्क्रीनशॉट चुनें।",
    newsFail: "समाचार सत्यापन विफल", newsNoResult: "सत्यापन परिणाम उपलब्ध नहीं है।",
    upiEmpty: "पहले SMS या UPI संदेश लिखें।", upiWait: "लेन-देन संदेश की जाँच हो रही है...",
    upiFail: "UPI जाँच विफल", risk: "जोखिम संभावना", normal: "मॉडल के अनुसार संदेश सामान्य लगता है।",
    fraud: "धोखाधड़ी चेतावनी: अपना UPI PIN न डालें और संदिग्ध लिंक न खोलें।",
    unavailableError: "URL जाँच उपलब्ध नहीं है"
  },

  en: {
    languageNote: "Your choice is saved on this browser.",
    settings: "Settings", preferredLanguage: "Preferred language", active: "ACTIVE",
    intro: "One place to check websites, messages and news.",
    websiteProtection: "Website Protection", liveCheck: "Live check of the current tab",
    newsVerification: "News Verification", checkClaim: "Check a claim or screenshot",
    newsClaim: "News claim", newsPlaceholder: "Paste a news claim or viral message...",
    screenshotOptional: "Screenshot (optional)", verifyGemini: "Verify with Gemini",
    upiDetection: "UPI Fraud Detection", scanPayments: "Scan suspicious payment messages",
    upiSms: "UPI / bank SMS", upiPlaceholder: "Paste a suspicious UPI or bank SMS...",
    scanTransaction: "Scan Transaction", footerTagline: "VERIFY BEFORE YOU TRUST",
    noUrl: "No scan result is available for this tab yet. Refresh the website and open VeriFyre again.",
    unavailable: "URL scan unavailable", noThreat: "NO KNOWN THREAT DETECTED",
    knownThreat: "KNOWN THREAT LISTING", review: "CAUTION — UNVERIFIED SIGNAL",
    details: "Details", website: "Website", mlScore: "ML Risk Score",
    safeNote: "No known threat was identified by the available checks. This is not a guarantee that the website is safe.",
    threatNote: "This exact URL matches a threat-intelligence listing. Do not enter credentials or payment details.",
    verifyWait: "Verifying the news with Gemini...", newsEmpty: "Please enter a news claim or choose a screenshot first.",
    newsFail: "News verification failed", newsNoResult: "No verification result was returned.",
    upiEmpty: "Please paste an SMS or UPI transaction message first.", upiWait: "Scanning transaction message...",
    upiFail: "UPI scan failed", risk: "Risk probability", normal: "Message appears normal according to the model.",
    fraud: "FRAUD ALERT: Do NOT enter your UPI PIN or click suspicious links!",
    unavailableError: "URL scan unavailable"
  },

  pa: {
    languageNote: "ਤੁਹਾਡੀ ਚੋਣ ਇਸ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਸੰਭਾਲੀ ਜਾਵੇਗੀ।",
    settings: "ਸੈਟਿੰਗਾਂ", preferredLanguage: "ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ", active: "ਚਾਲੂ",
    intro: "ਵੈੱਬਸਾਈਟਾਂ, ਸੁਨੇਹਿਆਂ ਅਤੇ ਖ਼ਬਰਾਂ ਦੀ ਜਾਂਚ ਲਈ ਇੱਕ ਥਾਂ।",
    websiteProtection: "ਵੈੱਬਸਾਈਟ ਸੁਰੱਖਿਆ", liveCheck: "ਮੌਜੂਦਾ ਟੈਬ ਦੀ ਲਾਈਵ ਜਾਂਚ",
    newsVerification: "ਖ਼ਬਰਾਂ ਦੀ ਪੁਸ਼ਟੀ", checkClaim: "ਦਾਅਵੇ ਜਾਂ ਸਕ੍ਰੀਨਸ਼ਾਟ ਦੀ ਜਾਂਚ ਕਰੋ",
    newsClaim: "ਖ਼ਬਰ ਦਾ ਦਾਅਵਾ", newsPlaceholder: "ਖ਼ਬਰ ਦਾ ਦਾਅਵਾ ਜਾਂ ਵਾਇਰਲ ਸੁਨੇਹਾ ਲਿਖੋ...",
    screenshotOptional: "ਸਕ੍ਰੀਨਸ਼ਾਟ (ਵਿਕਲਪਿਕ)", verifyGemini: "Gemini ਨਾਲ ਜਾਂਚੋ",
    upiDetection: "UPI ਧੋਖਾਧੜੀ ਜਾਂਚ", scanPayments: "ਸ਼ੱਕੀ ਭੁਗਤਾਨ ਸੁਨੇਹਿਆਂ ਦੀ ਜਾਂਚ ਕਰੋ",
    upiSms: "UPI / ਬੈਂਕ SMS", upiPlaceholder: "ਸ਼ੱਕੀ UPI ਜਾਂ ਬੈਂਕ SMS ਲਿਖੋ...",
    scanTransaction: "ਲੈਣ-ਦੇਣ ਦੀ ਜਾਂਚ ਕਰੋ", footerTagline: "ਭਰੋਸਾ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਜਾਂਚੋ",
    noUrl: "ਇਸ ਟੈਬ ਦਾ ਨਤੀਜਾ ਹਾਲੇ ਉਪਲਬਧ ਨਹੀਂ। ਵੈੱਬਸਾਈਟ ਰੀਫ੍ਰੈਸ਼ ਕਰਕੇ VeriFyre ਖੋਲ੍ਹੋ।",
    unavailable: "URL ਜਾਂਚ ਉਪਲਬਧ ਨਹੀਂ", noThreat: "ਕੋਈ ਜਾਣਿਆ ਖ਼ਤਰਾ ਨਹੀਂ ਮਿਲਿਆ",
    knownThreat: "ਖ਼ਤਰੇ ਦੀ ਸੂਚੀ ਵਿੱਚ ਮਿਲਿਆ", review: "ਸਾਵਧਾਨੀ — ਅਪੁਸ਼ਟ ਸੰਕੇਤ",
    details: "ਵੇਰਵਾ", website: "ਵੈੱਬਸਾਈਟ", mlScore: "ML ਜੋਖਮ ਸਕੋਰ",
    safeNote: "ਉਪਲਬਧ ਜਾਂਚਾਂ ਵਿੱਚ ਕੋਈ ਜਾਣਿਆ ਖ਼ਤਰਾ ਨਹੀਂ ਮਿਲਿਆ। ਇਹ ਸੁਰੱਖਿਅਤ ਹੋਣ ਦੀ ਗਾਰੰਟੀ ਨਹੀਂ ਹੈ।",
    threatNote: "ਇਹ URL ਖ਼ਤਰਾ-ਸੂਚੀ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ। ਲਾਗਇਨ ਜਾਂ ਭੁਗਤਾਨ ਜਾਣਕਾਰੀ ਨਾ ਦਿਓ।",
    verifyWait: "Gemini ਖ਼ਬਰ ਦੀ ਜਾਂਚ ਕਰ ਰਿਹਾ ਹੈ...", newsEmpty: "ਪਹਿਲਾਂ ਖ਼ਬਰ ਦਾ ਦਾਅਵਾ ਲਿਖੋ ਜਾਂ ਸਕ੍ਰੀਨਸ਼ਾਟ ਚੁਣੋ।",
    newsFail: "ਖ਼ਬਰ ਦੀ ਜਾਂਚ ਅਸਫਲ", newsNoResult: "ਜਾਂਚ ਦਾ ਨਤੀਜਾ ਨਹੀਂ ਮਿਲਿਆ।",
    upiEmpty: "ਪਹਿਲਾਂ SMS ਜਾਂ UPI ਸੁਨੇਹਾ ਲਿਖੋ।", upiWait: "ਲੈਣ-ਦੇਣ ਸੁਨੇਹੇ ਦੀ ਜਾਂਚ ਹੋ ਰਹੀ ਹੈ...",
    upiFail: "UPI ਜਾਂਚ ਅਸਫਲ", risk: "ਜੋਖਮ ਸੰਭਾਵਨਾ", normal: "ਮਾਡਲ ਮੁਤਾਬਕ ਸੁਨੇਹਾ ਆਮ ਲੱਗਦਾ ਹੈ।",
    fraud: "ਧੋਖਾਧੜੀ ਚੇਤਾਵਨੀ: ਆਪਣਾ UPI PIN ਨਾ ਦਿਓ ਅਤੇ ਸ਼ੱਕੀ ਲਿੰਕ ਨਾ ਖੋਲ੍ਹੋ!",
    unavailableError: "URL ਜਾਂਚ ਉਪਲਬਧ ਨਹੀਂ"
  },

  bn: {
    languageNote: "আপনার পছন্দ এই ব্রাউজারে সংরক্ষিত থাকবে।",
    settings: "সেটিংস", preferredLanguage: "পছন্দের ভাষা", active: "সক্রিয়",
    intro: "ওয়েবসাইট, বার্তা ও খবর যাচাই করার এক জায়গা।",
    websiteProtection: "ওয়েবসাইট সুরক্ষা", liveCheck: "বর্তমান ট্যাবের লাইভ পরীক্ষা",
    newsVerification: "খবর যাচাই", checkClaim: "দাবি বা স্ক্রিনশট যাচাই করুন",
    newsClaim: "খবরের দাবি", newsPlaceholder: "খবরের দাবি বা ভাইরাল বার্তা লিখুন...",
    screenshotOptional: "স্ক্রিনশট (ঐচ্ছিক)", verifyGemini: "Gemini দিয়ে যাচাই",
    upiDetection: "UPI জালিয়াতি শনাক্তকরণ", scanPayments: "সন্দেহজনক পেমেন্ট বার্তা পরীক্ষা করুন",
    upiSms: "UPI / ব্যাংক SMS", upiPlaceholder: "সন্দেহজনক UPI বা ব্যাংক SMS লিখুন...",
    scanTransaction: "লেনদেন পরীক্ষা করুন", footerTagline: "বিশ্বাসের আগে যাচাই করুন",
    noUrl: "এই ট্যাবের স্ক্যান ফল এখনো নেই। ওয়েবসাইট রিফ্রেশ করে VeriFyre খুলুন।",
    unavailable: "URL পরীক্ষা উপলব্ধ নয়", noThreat: "পরিচিত কোনো হুমকি পাওয়া যায়নি",
    knownThreat: "হুমকি তালিকায় পাওয়া গেছে", review: "সতর্কতা — অযাচাইকৃত সংকেত",
    details: "বিবরণ", website: "ওয়েবসাইট", mlScore: "ML ঝুঁকির স্কোর",
    safeNote: "উপলব্ধ পরীক্ষায় পরিচিত কোনো হুমকি পাওয়া যায়নি। এটি নিরাপদ হওয়ার নিশ্চয়তা নয়।",
    threatNote: "এই URL একটি হুমকি-তথ্য তালিকার সঙ্গে মিলে গেছে। লগইন বা পেমেন্ট তথ্য দেবেন না।",
    verifyWait: "Gemini খবর যাচাই করছে...", newsEmpty: "প্রথমে খবরের দাবি লিখুন বা স্ক্রিনশট বেছে নিন।",
    newsFail: "খবর যাচাই ব্যর্থ", newsNoResult: "যাচাইয়ের ফল পাওয়া যায়নি।",
    upiEmpty: "প্রথমে SMS বা UPI বার্তা লিখুন।", upiWait: "লেনদেনের বার্তা পরীক্ষা হচ্ছে...",
    upiFail: "UPI পরীক্ষা ব্যর্থ", risk: "ঝুঁকির সম্ভাবনা", normal: "মডেল অনুযায়ী বার্তাটি স্বাভাবিক মনে হচ্ছে।",
    fraud: "জালিয়াতির সতর্কতা: UPI PIN দেবেন না বা সন্দেহজনক লিঙ্ক খুলবেন না!",
    unavailableError: "URL পরীক্ষা উপলব্ধ নয়"
  },

  ta: {
    languageNote: "உங்கள் விருப்பம் இந்த உலாவியில் சேமிக்கப்படும்.",
    settings: "அமைப்புகள்", preferredLanguage: "விருப்ப மொழி", active: "செயலில்",
    intro: "இணையதளங்கள், செய்திகள் மற்றும் தகவல்களைச் சரிபார்க்க ஒரே இடம்.",
    websiteProtection: "இணையதள பாதுகாப்பு", liveCheck: "தற்போதைய தாவலின் நேரடி சரிபார்ப்பு",
    newsVerification: "செய்தி சரிபார்ப்பு", checkClaim: "கூற்று அல்லது ஸ்கிரீன்ஷாட்டைச் சரிபார்க்கவும்",
    newsClaim: "செய்திக் கூற்று", newsPlaceholder: "செய்திக் கூற்று அல்லது வைரல் செய்தியை உள்ளிடவும்...",
    screenshotOptional: "ஸ்கிரீன்ஷாட் (விருப்பம்)", verifyGemini: "Gemini மூலம் சரிபார்க்கவும்",
    upiDetection: "UPI மோசடி கண்டறிதல்", scanPayments: "சந்தேகமான பணப்பரிவர்த்தனை செய்திகளைச் சரிபார்க்கவும்",
    upiSms: "UPI / வங்கி SMS", upiPlaceholder: "சந்தேகமான UPI அல்லது வங்கி SMS-ஐ உள்ளிடவும்...",
    scanTransaction: "பரிவர்த்தனையைச் சரிபார்க்கவும்", footerTagline: "நம்புவதற்கு முன் சரிபார்க்கவும்",
    noUrl: "இந்தத் தாவலுக்கான முடிவு இல்லை. பக்கத்தைப் புதுப்பித்து VeriFyre-ஐத் திறக்கவும்.",
    unavailable: "URL சரிபார்ப்பு கிடைக்கவில்லை", noThreat: "அறியப்பட்ட அச்சுறுத்தல் இல்லை",
    knownThreat: "அச்சுறுத்தல் பட்டியலில் உள்ளது", review: "எச்சரிக்கை — உறுதிப்படுத்தப்படாத குறிப்பு",
    details: "விவரங்கள்", website: "இணையதளம்", mlScore: "ML அபாய மதிப்பெண்",
    safeNote: "கிடைத்த சோதனைகளில் அறியப்பட்ட அச்சுறுத்தல் இல்லை. இது பாதுகாப்புக்கான உத்தரவாதம் அல்ல.",
    threatNote: "இந்த URL அச்சுறுத்தல் தகவல் பட்டியலில் பொருந்துகிறது. உள்நுழைவு அல்லது கட்டண விவரங்களை உள்ளிட வேண்டாம்.",
    verifyWait: "Gemini செய்தியைச் சரிபார்க்கிறது...", newsEmpty: "முதலில் செய்திக் கூற்றை உள்ளிடவும் அல்லது படத்தைத் தேர்ந்தெடுக்கவும்.",
    newsFail: "செய்தி சரிபார்ப்பு தோல்வியடைந்தது", newsNoResult: "சரிபார்ப்பு முடிவு கிடைக்கவில்லை.",
    upiEmpty: "முதலில் SMS அல்லது UPI செய்தியை உள்ளிடவும்.", upiWait: "பரிவர்த்தனை செய்தி சரிபார்க்கப்படுகிறது...",
    upiFail: "UPI சரிபார்ப்பு தோல்வியடைந்தது", risk: "அபாய சாத்தியம்", normal: "மாதிரியின் படி செய்தி இயல்பாக உள்ளது.",
    fraud: "மோசடி எச்சரிக்கை: UPI PIN உள்ளிட வேண்டாம்; சந்தேகமான இணைப்புகளைத் திறக்க வேண்டாம்!",
    unavailableError: "URL சரிபார்ப்பு கிடைக்கவில்லை"
  },

  te: {
    languageNote: "మీ ఎంపిక ఈ బ్రౌజర్‌లో సేవ్ అవుతుంది.",
    settings: "సెట్టింగ్‌లు", preferredLanguage: "మీ భాషను ఎంచుకోండి", active: "క్రియాశీలం",
    intro: "వెబ్‌సైట్‌లు, సందేశాలు, వార్తలను తనిఖీ చేయడానికి ఒకే స్థలం.",
    websiteProtection: "వెబ్‌సైట్ రక్షణ", liveCheck: "ప్రస్తుత ట్యాబ్‌ను ప్రత్యక్షంగా తనిఖీ చేయండి",
    newsVerification: "వార్తల ధృవీకరణ", checkClaim: "వాదన లేదా స్క్రీన్‌షాట్‌ను తనిఖీ చేయండి",
    newsClaim: "వార్తా వాదన", newsPlaceholder: "వార్తా వాదన లేదా వైరల్ సందేశాన్ని నమోదు చేయండి...",
    screenshotOptional: "స్క్రీన్‌షాట్ (ఐచ్ఛికం)", verifyGemini: "Geminiతో ధృవీకరించండి",
    upiDetection: "UPI మోసం గుర్తింపు", scanPayments: "అనుమానాస్పద చెల్లింపు సందేశాలను తనిఖీ చేయండి",
    upiSms: "UPI / బ్యాంక్ SMS", upiPlaceholder: "అనుమానాస్పద UPI లేదా బ్యాంక్ SMS నమోదు చేయండి...",
    scanTransaction: "లావాదేవీని తనిఖీ చేయండి", footerTagline: "నమ్మే ముందు ధృవీకరించండి",
    noUrl: "ఈ ట్యాబ్‌కు స్కాన్ ఫలితం లేదు. పేజీని రిఫ్రెష్ చేసి VeriFyre తెరవండి.",
    unavailable: "URL తనిఖీ అందుబాటులో లేదు", noThreat: "తెలిసిన ముప్పు కనుగొనబడలేదు",
    knownThreat: "ముప్పు జాబితాలో ఉంది", review: "జాగ్రత్త — ధృవీకరించని సూచన",
    details: "వివరాలు", website: "వెబ్‌సైట్", mlScore: "ML ప్రమాద స్కోర్",
    safeNote: "అందుబాటులో ఉన్న తనిఖీల్లో తెలిసిన ముప్పు లేదు. ఇది సురక్షితమనే హామీ కాదు.",
    threatNote: "ఈ URL ముప్పు-సమాచార జాబితాతో సరిపోలింది. లాగిన్ లేదా చెల్లింపు వివరాలు ఇవ్వవద్దు.",
    verifyWait: "Gemini వార్తను ధృవీకరిస్తోంది...", newsEmpty: "ముందుగా వార్తా వాదన నమోదు చేయండి లేదా స్క్రీన్‌షాట్ ఎంచుకోండి.",
    newsFail: "వార్తల ధృవీకరణ విఫలమైంది", newsNoResult: "ధృవీకరణ ఫలితం అందలేదు.",
    upiEmpty: "ముందుగా SMS లేదా UPI సందేశాన్ని నమోదు చేయండి.", upiWait: "లావాదేవీ సందేశాన్ని తనిఖీ చేస్తోంది...",
    upiFail: "UPI తనిఖీ విఫలమైంది", risk: "ప్రమాద సంభావ్యత", normal: "మోడల్ ప్రకారం సందేశం సాధారణంగా కనిపిస్తోంది.",
    fraud: "మోసం హెచ్చరిక: UPI PIN నమోదు చేయవద్దు; అనుమానాస్పద లింక్‌లను తెరవవద్దు!",
    unavailableError: "URL తనిఖీ అందుబాటులో లేదు"
  },

  mr: {
    languageNote: "तुमची निवड या ब्राउझरमध्ये जतन केली जाईल.",
    settings: "सेटिंग्ज", preferredLanguage: "तुमची भाषा निवडा", active: "सक्रिय",
    intro: "वेबसाइट, संदेश आणि बातम्या तपासण्यासाठी एकच ठिकाण.",
    websiteProtection: "वेबसाइट संरक्षण", liveCheck: "सध्याच्या टॅबची थेट तपासणी",
    newsVerification: "बातमी पडताळणी", checkClaim: "दावा किंवा स्क्रीनशॉट तपासा",
    newsClaim: "बातमीचा दावा", newsPlaceholder: "बातमीचा दावा किंवा व्हायरल संदेश लिहा...",
    screenshotOptional: "स्क्रीनशॉट (ऐच्छिक)", verifyGemini: "Gemini द्वारे पडताळा",
    upiDetection: "UPI फसवणूक शोध", scanPayments: "संशयास्पद पेमेंट संदेश तपासा",
    upiSms: "UPI / बँक SMS", upiPlaceholder: "संशयास्पद UPI किंवा बँक SMS लिहा...",
    scanTransaction: "व्यवहार तपासा", footerTagline: "विश्वास ठेवण्यापूर्वी पडताळा",
    noUrl: "या टॅबसाठी स्कॅन निकाल उपलब्ध नाही. पृष्ठ रिफ्रेश करून VeriFyre उघडा.",
    unavailable: "URL तपासणी उपलब्ध नाही", noThreat: "कोणताही ज्ञात धोका आढळला नाही",
    knownThreat: "धोका यादीत आढळला", review: "सावधान — अप्रमाणित संकेत",
    details: "तपशील", website: "वेबसाइट", mlScore: "ML जोखीम गुण",
    safeNote: "उपलब्ध तपासणीत ज्ञात धोका आढळला नाही. ही सुरक्षिततेची हमी नाही.",
    threatNote: "हा URL धोका-माहिती यादीशी जुळतो. लॉगिन किंवा पेमेंट तपशील देऊ नका.",
    verifyWait: "Gemini बातमी तपासत आहे...", newsEmpty: "आधी बातमीचा दावा लिहा किंवा स्क्रीनशॉट निवडा.",
    newsFail: "बातमी पडताळणी अयशस्वी", newsNoResult: "पडताळणीचा निकाल मिळाला नाही.",
    upiEmpty: "आधी SMS किंवा UPI संदेश लिहा.", upiWait: "व्यवहार संदेश तपासत आहे...",
    upiFail: "UPI तपासणी अयशस्वी", risk: "जोखीम शक्यता", normal: "मॉडेलनुसार संदेश सामान्य दिसतो.",
    fraud: "फसवणूक इशारा: UPI PIN टाकू नका आणि संशयास्पद लिंक उघडू नका!",
    unavailableError: "URL तपासणी उपलब्ध नाही"
  }
};

let currentLanguage = "en";

const t = (key) =>
  (LANGUAGES[currentLanguage] || LANGUAGES.en)[key] ||
  LANGUAGES.en[key] ||
  key;

async function getLanguage() {
  const stored = await chrome.storage.local.get(LANG_KEY);
  currentLanguage = LANGUAGES[stored[LANG_KEY]]
    ? stored[LANG_KEY]
    : "en";
  return currentLanguage;
}

function applyLanguage() {
  document.documentElement.lang =
    currentLanguage === "hinglish" ? "hi" : currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const value = t(node.dataset.i18n);
    if (value) node.textContent = value;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });

  document.getElementById("languageSelect").value = currentLanguage;
}

// WEBSITE SCAN RESULT DISPLAY
function showUrlResult(result, activeTabUrl) {
  if (!result || result.url !== activeTabUrl) {
    urlResultBox.innerText = t("noUrl");
    return;
  }

  if (result.status === "error") {
    urlResultBox.innerText =
      `⚠️ ${t("unavailable")}\n${result.message || ""}`;
    return;
  }

  let verdict;
  let detail;

  if (
    result.verdict === "known_threat" ||
    result.threat_confirmed === true
  ) {
    verdict = `⛔ ${t("knownThreat")}`;
    detail = t("threatNote");

  } else if (result.verdict === "verification_unavailable") {
    verdict = `⚠️ ${t("unavailable")}`;
    detail = result.message || t("unavailable");

  } else if (
    result.verdict === "needs_review" ||
    result.model_flagged === true
  ) {
    verdict = `⚠️ ${t("review")}`;
    detail = result.message || t("review");

  } else {
    verdict = `ℹ️ ${t("noThreat")}`;
    detail = t("safeNote");
  }

  // Corrected: Show the ML score whenever a valid score is available.
  // This is an advisory model indicator, NOT a confirmed threat verdict.
  const rawScore = Number(
    result.ml_risk_score ?? result.risk_score
  );

  const hasScore =
    result.ml_risk_score !== null &&
    result.ml_risk_score !== undefined &&
    Number.isFinite(rawScore);

  const scoreLine = hasScore
    ? `${t("mlScore")}: ${rawScore.toFixed(1)}% (model indicator; not a verified probability)\n`
    : "";

  urlResultBox.innerText =
    `${verdict}\n${scoreLine}${t("details")}: ${detail}\n\n${t("website")}: ${result.url}`;
}

// LOAD CURRENT TAB RESULT
async function loadCurrentUrlResult() {
  try {
    const [tabs, stored] = await Promise.all([
      chrome.tabs.query({
        active: true,
        currentWindow: true
      }),
      chrome.storage.local.get("latestUrlCheck")
    ]);

    showUrlResult(
      stored.latestUrlCheck,
      tabs[0]?.url
    );

  } catch (error) {
    urlResultBox.innerText =
      `${t("unavailable")}: ${error.message}`;
  }
}

// POPUP INITIALIZATION
document.addEventListener("DOMContentLoaded", async () => {
  await getLanguage();
  applyLanguage();

  const languageSelect =
    document.getElementById("languageSelect");

  languageSelect.addEventListener("change", async () => {
    currentLanguage = languageSelect.value;

    await chrome.storage.local.set({
      [LANG_KEY]: currentLanguage
    });

    applyLanguage();
    loadCurrentUrlResult();
  });

  document.getElementById("settingsToggle")
    .addEventListener("click", () => {
      const panel =
        document.getElementById("settingsPanel");

      panel.hidden = !panel.hidden;
    });

  loadCurrentUrlResult();
});

// UPDATE WEBSITE RESULT WHEN STORAGE CHANGES
chrome.storage.onChanged.addListener((changes, areaName) => {
  if (
    areaName === "local" &&
    changes.latestUrlCheck
  ) {
    chrome.tabs.query(
      {
        active: true,
        currentWindow: true
      },
      (tabs) => {
        showUrlResult(
          changes.latestUrlCheck.newValue,
          tabs[0]?.url
        );
      }
    );
  }
});

// NEWS / SCREENSHOT VERIFICATION
document.getElementById("verifyBtn")
  .addEventListener("click", async () => {
    const text =
      document.getElementById("newsText").value.trim();

    const fileInput =
      document.getElementById("newsImage");

    if (!text && fileInput.files.length === 0) {
      newsResultBox.style.display = "block";
      newsResultBox.innerText = t("newsEmpty");
      return;
    }

    newsResultBox.style.display = "block";
    newsResultBox.innerText = `⏳ ${t("verifyWait")}`;

    const formData = new FormData();

    formData.append("claim_text", text);
    formData.append("language", currentLanguage);

    if (fileInput.files.length > 0) {
      formData.append(
        "screenshot",
        fileInput.files[0]
      );
    }

    try {
      const response = await fetch(
        `${API_BASE}/verify-news`,
        {
          method: "POST",
          body: formData
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || `HTTP ${response.status}`
        );
      }

      newsResultBox.innerText =
        data.result || t("newsNoResult");

    } catch (error) {
      newsResultBox.innerText =
        `❌ ${t("newsFail")}: ${error.message}`;
    }
  });

// UPI / SMS FRAUD DETECTION
document.getElementById("upiBtn")
  .addEventListener("click", async () => {
    const message =
      document.getElementById("upiText").value.trim();

    if (!message) {
      upiResultBox.style.display = "block";
      upiResultBox.innerText = t("upiEmpty");
      return;
    }

    upiResultBox.style.display = "block";
    upiResultBox.innerText = `⏳ ${t("upiWait")}`;

    try {
      const response = await fetch(
        `${API_BASE}/check-upi`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            message,
            language: currentLanguage
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || `HTTP ${response.status}`
        );
      }

      upiResultBox.innerText =
        `${data.alert || (data.is_fraud ? t("fraud") : t("normal"))}\n${t("risk")}: ${data.risk_score}%`;

    } catch (error) {
      upiResultBox.innerText =
        `❌ ${t("upiFail")}: ${error.message}`;
    }
  });
