import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

type Language = 'en' | 'hi' | 'te' | 'ta' | 'bil';

interface Translations {
  [key: string]: {
    en: string;
    hi: string;
    te: string;
    ta: string;
    bil: string;
  };
}

const translations: Translations = {
  dashboard: { en: 'Dashboard', hi: 'डैशबोर्ड', te: 'డాష్‌బోర్డ్', ta: 'டாஷ்போர்டு', bil: 'Dashboard / डैशबोर्ड' },
  streak: { en: 'Day Streak', hi: 'दिन की स्ट्रीक', te: 'డే స్ట్రీక్', ta: 'நாள் ஸ்டிரீக்', bil: 'Day Streak / दिन की स्ट्रीक' },
  todaysFocus: { en: "Today's Focus", hi: 'आज का फोकस', te: 'నేటి ఫోకస్', ta: 'இன்றைய கவனம்', bil: "Today's Focus / आज का फोकस" },
  polityPractice: { en: 'Polity Practice', hi: 'राजव्यवस्था अभ्यास', te: 'రాజ్యాంగ అభ్యాసం', ta: 'அரசியல் பயிற்சி', bil: 'Polity Practice / राजव्यवस्था अभ्यास' },
  visualEngine: { en: 'Visual Engine', hi: 'दृश्य इंजन', te: 'విజువల్ ఇంజిన్', ta: 'விஷுவல் இன்ஜின்', bil: 'Visual Engine / दृश्य इंजन' },
  syllabusProgress: { en: 'Syllabus Progress', hi: 'पाठ्यक्रम प्रगति', te: 'సిలబస్ పురోగతి', ta: 'பாடத்திட்ட முன்னேற்றம்', bil: 'Syllabus Progress / पाठ्यक्रम प्रगति' },
  retakeDiagnostic: { en: 'Re-take Diagnostic', hi: 'डायग्नोस्टिक फिर से लें', te: 'డయాగ్నోస్టిక్ మళ్ళీ తీసుకోండి', ta: 'நோயறிதலை மீண்டும் எடுக்கவும்', bil: 'Re-take Diagnostic / डायग्नोस्टिक फिर से लें' },
  dailyBrief: { en: 'Daily Brief', hi: 'दैनिक संक्षिप्त', te: 'రోజువారీ సంక్షిప్త సమాచారం', ta: 'தினசரி சுருக்கம்', bil: 'Daily Brief / दैनिक संक्षिप्त' },
  today: { en: 'Today', hi: 'आज', te: 'ఈరోజు', ta: 'இன்று', bil: 'Today / आज' },
  readFullBrief: { en: 'Read Full Brief', hi: 'पूरा संक्षिप्त पढ़ें', te: 'పూర్తి సంక్షిప్త సమాచారాన్ని చదవండి', ta: 'முழு சுருக்கத்தைப் படிக்கவும்', bil: 'Read Full Brief / पूरा संक्षिप्त पढ़ें' },
  upForRevision: { en: 'Up for Revision', hi: 'संशोधन के लिए', te: 'పునర్విమర్శ కోసం', ta: 'திருத்தத்திற்கு', bil: 'Up for Revision / संशोधन के लिए' },
  viewAll: { en: 'View All', hi: 'सभी देखें', te: 'అన్నీ చూడండి', ta: 'அனைத்தையும் பார்க்கவும்', bil: 'View All / सभी देखें' },
  dueToday: { en: 'Due today', hi: 'आज देय', te: 'ఈరోజు గడువు', ta: 'இன்று முடிவடைகிறது', bil: 'Due today / आज देय' },
  tomorrow: { en: 'Tomorrow', hi: 'कल', te: 'రేపు', ta: 'நாளை', bil: 'Tomorrow / कल' },
  history: { en: 'History', hi: 'इतिहास', te: 'చరిత్ర', ta: 'வரலாறு', bil: 'History / इतिहास' },
  geography: { en: 'Geography', hi: 'भूगोल', te: 'భూగోళశాస్త్రం', ta: 'புவியியல்', bil: 'Geography / भूगोल' },
  polity: { en: 'Polity', hi: 'राजव्यवस्था', te: 'రాజ్యాంగం', ta: 'அரசியல்', bil: 'Polity / राजव्यवस्था' },
  economy: { en: 'Economy', hi: 'अर्थव्यवस्था', te: 'ఆర్థిక వ్యవస్థ', ta: 'பொருளாதாரம்', bil: 'Economy / अर्थव्यवस्था' },
  environment: { en: 'Environment', hi: 'पर्यावरण', te: 'పర్యావరణం', ta: 'சுற்றுச்சூழல்', bil: 'Environment / पर्यावरण' },
  scienceTech: { en: 'Science & Tech', hi: 'विज्ञान और प्रौद्योगिकी', te: 'సైన్స్ & టెక్నాలజీ', ta: 'அறிவியல் & தொழில்நுட்பம்', bil: 'Science & Tech / विज्ञान और प्रौद्योगिकी' },
};

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem('language') as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => {
      if (prev === 'en') return 'hi';
      if (prev === 'hi') return 'te';
      if (prev === 'te') return 'ta';
      if (prev === 'ta') return 'bil';
      return 'en';
    });
  };

  const t = (key: string) => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
