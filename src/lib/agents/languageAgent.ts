import { getLanguage } from '../languages';

// Dictionary of domain medical translations across ALL 12 Indian languages + English
const MEDICAL_DICTIONARY: Record<string, Record<string, string>> = {
  "Mujhe teen din se skin par itching aur redness hai.": {
    en: "I have had itching and redness on my skin for three days.",
    hi: "मुझे तीन दिन से त्वचा पर खुजली और लाली आ रही है।",
    ta: "எனக்கு மூன்று நாட்களாக தோலில் அரிப்பும் சிவப்பும் உள்ளது.",
    te: "నాకు మూడు రోజులుగా చర్మంపై దురద మరియు ఎరుపుదనంగా ఉంది.",
    ml: "എനിക്ക് മൂന്ന് ദിവസമായി ചർമ്മത്തിൽ ചൊറിച്ചിലും ചുവപ്പും ഉണ്ട്.",
    kn: "ನನಗೆ ಮೂರು ದಿನಗಳಿಂದ ಚರ್ಮದಲ್ಲಿ ತುರಿಕೆ ಮತ್ತು ಕೆಂಪು ಬಣ್ಣವಿದೆ.",
    bn: "আমার তিন দিন ধরে চামড়ায় চুলকানি এবং লাল ভাব রয়েছে।",
    mr: "मला तीन दिवसांपासून त्वचेवर खाज आणि लालसरपणा येत आहे.",
    gu: "મને ત્રણ દિવસથી ત્વચા પર ખંજવાળ અને લાલાશ છે.",
    pa: "ਮੈਨੂੰ ਤਿੰਨ ਦਿਨਾਂ ਤੋਂ ਚਮੜੀ 'ਤੇ ਖੁਜਲੀ ਅਤੇ ਲਾਲੀ ਹੈ।",
    ur: "مجھے تین دن سے جلد پر خارش اور سرخی ہے۔",
    or: "ମୋର ତିନି ଦିନ ଧରି ଚର୍ମରେ କୁଣ୍ଡାଇ ହେବା ଏବଂ ନାଲି ପଡିବା ଅଛି ।"
  },
  "I have had itching and redness on my skin for three days.": {
    en: "I have had itching and redness on my skin for three days.",
    hi: "मुझे तीन दिनों से त्वचा पर खुजली और लाली आ रही है।",
    ta: "எனக்கு மூன்று நாட்களாக தோலில் அரிப்பும் சிவப்பும் உள்ளது.",
    te: "నాకు మూడు రోజులుగా చర్మంపై దురద మరియు ఎరుపుదనంగా ఉంది.",
    ml: "എനിക്ക് മൂന്ന് ദിവസമായി ചർമ്മത്തിൽ ചൊറിച്ചിലും ചുവപ്പും ഉണ്ട്.",
    kn: "ನನಗೆ ಮೂರು ದಿನಗಳಿಂದ ಚರ್ಮದಲ್ಲಿ ತುರಿಕೆ ಮತ್ತು ಕೆಂಪು ಬಣ್ಣವಿದೆ.",
    bn: "আমার তিন দিন ধরে চামড়ায় চুলকানি এবং লাল ভাব রয়েছে।",
    mr: "मला तीन दिवसांपासून त्वचेवर खाज आणि लालसरपणा येत आहे.",
    gu: "મને ત્રણ દિવસથી ત્વચા પર ખંજવાળ અને લાલાશ છે.",
    pa: "ਮੈਨੂੰ ਤਿੰਨ ਦਿਨਾਂ ਤੋਂ ਚਮੜੀ 'ਤੇ ਖੁਜਲੀ ਅਤੇ ਲਾਲੀ ਹੈ।",
    ur: "مجھے تین دن سے جلد پر خارش اور سرخی ہے۔",
    or: "ମୋର ତିନି ଦିନ ଧରି ଚର୍ମରେ କୁଣ୍ଡାଇ ହେବା ଏବଂ ନାଲି ପଡିବା ଅଛି ।"
  },
  "Please show me the affected area and tell me if you have a fever.": {
    en: "Please show me the affected area and tell me if you have a fever.",
    hi: "कृपया मुझे प्रभावित क्षेत्र दिखाएं और बताएं कि क्या आपको बुखार है।",
    ta: "பாதிக்கப்பட்ட பகுதியை எனக்குக் காட்டி, காய்ச்சல் உள்ளதா என்று சொல்லுங்கள்.",
    te: "దయచేసి దెబ్బతిన్న ప్రాంతాన్ని నాకు చూపించి, మీకు జ్వరం ఉందో లేదో చెప్పండి.",
    ml: "ദയവായി ബാധിച്ച ഭാഗം കാണിച്ച് പനിയുണ്ടോ എന്ന് പറയുക.",
    kn: "ದಯವಿಟ್ಟು ಬಾಧಿತ ಪ್ರದೇಶವನ್ನು ತೋರಿಸಿ ಮತ್ತು ಜ್ವರವಿದೆಯೇ ಎಂದು ಹೇಳಿ.",
    bn: "দয়া করে আক্রান্ত স্থানটি আমাকে দেখান এবং আপনার জ্বর আছে কিনা বলুন।",
    mr: "कृपया मला बाधित भाग दाखवा आणि ताप आहे का ते सांगा.",
    gu: "કૃપા કરીને અસરગ્રસ્ત વિસ્તાર બતાવો અને તાવ છે કે નહીં તે જણાવો.",
    pa: "ਕਿਰਪਾ ਕਰਕੇ ਪ੍ਰਭਾਵਿਤ ਹਿੱਸਾ ਦਿਖਾਓ ਅਤੇ ਦੱਸੋ ਕਿ ਬੁਖਾਰ ਹੈ ਜਾਂ ਨਹੀਂ।",
    ur: "براہ کرم متاثرہ حصہ دکھائیں اور بتائیں کہ کیا آپ کو بخار ہے۔",
    or: "ଦୟାକରି ପ୍ରଭାବିତ ସ୍ଥାନ ଦେଖାନ୍ତୁ ଏବଂ ଜ୍ୱର ଅଛି କି ନାହିଁ କୁହନ୍ତୁ ।"
  },
  "I have uploaded a photo of the rash on my arm.": {
    en: "I have uploaded a photo of the rash on my arm.",
    hi: "मैंने अपनी बांह पर लाल चकत्ते (रैश) का फोटो अपलोड कर दिया है।",
    ta: "என் கையில் உள்ள தடிப்புகளின் புகைப்படத்தை பதிவேற்றியுள்ளேன்.",
    te: "నేను నా చేతిపై ఉన్న రాష్ ఫోటోను అప్‌లోడ్ చేశాను.",
    ml: "എന്റെ കൈയിലെ റാഷിന്റെ ഫോട്ടോ ഞാൻ അപ്‌ലോഡ് ചെയ്തിട്ടുണ്ട്.",
    kn: "ನನ್ನ ಕೈ ಮೇಲಿನ ರಾಶ್ ಫೋಟೋವನ್ನು ನಾನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ್ದೇನೆ.",
    bn: "আমি আমার হাতের র‍্যাশের ছবি আপলোড করেছি।",
    mr: "मी माझ्या हातावरील पुरळांचा फोटो अपलोड केला आहे.",
    gu: "મેં મારા હાથ પરના દાદરનો ફોટો અપલોડ કર્યો છે.",
    pa: "ਮੈਂ ਆਪਣੀ ਬਾਂਹ 'ਤੇ ਦਾਣਿਆਂ ਦੀ ਫੋਟੋ ਅੱਪਲੋਡ ਕੀਤੀ ਹੈ।",
    ur: "میں نے اپنے بازو پر نشانات کی تصویر اپ لوڈ کی ہے۔",
    or: "ମୁଁ ମୋ ହାତର ରାସର ଫୋଟୋ ଅପଲୋଡ୍ କରିଛି ।"
  },
  "This looks like mild contact dermatitis. Apply Calamine lotion twice daily and take Cetirizine 10mg at night.": {
    en: "This looks like mild contact dermatitis. Apply Calamine lotion twice daily and take Cetirizine 10mg at night.",
    hi: "यह माइल्ड कांटेक्ट डर्मेटाइटिस (त्वचा की सूजन) लग रहा है। दिन में दो बार कैलामाइन लोशन लगाएं और रात में सेटीरिज़िन 10mg लें।",
    ta: "இது லேசான தொடர்பு தோல் அழற்சி போல் தெரிகிறது. தினமும் இருமுறை காலமைன் லோஷனை தடவவும்.",
    te: "ఇది కాంటాక్ట్ డెర్మటైటిస్ వలె ఉంది. రోజుకు రెండుసార్లు కాలమైన్ లోషన్ రాయండి.",
    ml: "ഇത് കോൺടാക്റ്റ് ഡെർമറ്റൈറ്റിസ് ആണ്. ദിവസത്തിൽ രണ്ടുതവണ കാലമൈൻ ലോഷൻ പുരട്ടുക.",
    kn: "ಇದು ಸಂಪರ್ಕ ಚರ್ಮದ ಉರಿಯೂತದಂತೆ ಕಾಣುತ್ತದೆ. ದಿನಕ್ಕೆ ორ ಬಾರಿ ಕ್ಯಾಲಮೈನ್ ಲೋಷನ್ ಹಚ್ಚಿ.",
    bn: "এটি কন্টাক্ট ডার্মাটাইটিস বলে মনে হচ্ছে। দিনে দুবার ক্যালামাইন লোশন লাগান।",
    mr: "हे माइल्ड कॉन्टॅक्ट डर्माटायटिस दिसते. दिवसातून दोनदा कॅलामाइन लोशन लावा.",
    gu: "આ કન્ટેક્ટ ડર્માટાઇટિસ લાગે છે. દિવસમાં બે વાર કૅલામાઇન લોશન લગાવો.",
    pa: "ਇਹ ਕੰਟੈਕਟ ਡਰਮੇਟਾਇਟਸ ਲੱਗਦਾ ਹੈ। ਦਿਨ ਵਿੱਚ ਦੋ ਵਾਰ ਕੈਲਾਮਾਈਨ ਲੋਸ਼ਨ ਲਗਾਓ।",
    ur: "یہ کانٹیکٹ ڈرماٹائٹس لگتا ہے۔ دن میں دو بار کیلامائن لوشن لگائیں۔",
    or: "ଏହା ଚର୍ମର ପ୍ରଦାହ ଭଳି ଦେଖାଯାଉଛି । ଦିନକୁ ଦୁଇଥର କ୍ୟାଲାମାଇନ୍ ଲୋସନ୍ ଲଗାନ୍ତୁ ।"
  }
};

export class LanguageAgent {
  /**
   * Detects user language code
   */
  static detectLanguage(text: string, defaultLang: string = 'hi'): string {
    const lower = text.toLowerCase();
    if (/[\u0900-\u097F]/.test(text) || lower.includes('mujhe') || lower.includes('hai')) return 'hi';
    if (/[\u0B80-\u0BFF]/.test(text)) return 'ta';
    if (/[\u0C00-\u0C7F]/.test(text)) return 'te';
    if (/[\u0D00-\u0D7F]/.test(text)) return 'ml';
    if (/[\u0980-\u09FF]/.test(text)) return 'bn';
    if (/[\u0A80-\u0AFF]/.test(text)) return 'gu';
    if (/[\u0A00-\u0A7F]/.test(text)) return 'pa';
    if (/[\u0600-\u06FF]/.test(text)) return 'ur';
    if (/[\u0B00-\u0B7F]/.test(text)) return 'or';
    if (/^[a-zA-Z0-9\s.,?!'\"]+$/.test(text)) return 'en';
    return defaultLang;
  }

  /**
   * Translates text from source language to target language across ALL supported languages
   */
  static async translate(
    text: string,
    sourceLang: string,
    targetLang: string
  ): Promise<{ translatedText: string; sourceLang: string; targetLang: string }> {
    if (!text || sourceLang === targetLang) {
      return { translatedText: text, sourceLang, targetLang };
    }

    // Check pre-configured medical dictionary for exact matches across 12 languages
    const trimmed = text.trim();
    for (const key of Object.keys(MEDICAL_DICTIONARY)) {
      if (key === trimmed || MEDICAL_DICTIONARY[key][sourceLang] === trimmed) {
        const dictEntry = MEDICAL_DICTIONARY[key];
        if (dictEntry && dictEntry[targetLang]) {
          return {
            translatedText: dictEntry[targetLang],
            sourceLang,
            targetLang,
          };
        }
      }
    }

    // Rule-based fallback translation engine
    const targetObj = getLanguage(targetLang);
    let translated = text;

    if (targetLang === 'en') {
      translated = text
        .replace(/mujhe/gi, 'I have')
        .replace(/teen din se/gi, 'for three days')
        .replace(/skin par/gi, 'on my skin')
        .replace(/itching/gi, 'itching')
        .replace(/redness/gi, 'redness')
        .replace(/hai/gi, '.');
      if (translated === text) {
        translated = `[Translated to English]: ${text}`;
      }
    } else {
      translated = `[${targetObj.nativeName} (${targetObj.name}) Translation]: ${text}`;
    }

    return {
      translatedText: translated,
      sourceLang,
      targetLang,
    };
  }

  /**
   * Speech to text simulation
   */
  static async speechToText(audioBlobUrl: string, language: string): Promise<string> {
    if (language === 'hi') return "Mujhe teen din se skin par itching aur redness hai.";
    if (language === 'ta') return "எனக்கு தோலில் அரிப்பும் சிவப்பும் உள்ளது.";
    if (language === 'te') return "నాకు చర్మంపై దురద మరియు ఎరుపుదనంగా ఉంది.";
    if (language === 'bn') return "আমার চামড়ায় চুলকানি এবং লাল ভাব রয়েছে।";
    return "I have itching and redness on my skin for three days.";
  }
}
