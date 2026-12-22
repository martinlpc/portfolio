import { createContext, useContext, useEffect, useState } from "react";
import en from "./en.js";
import es from "./es.js";

export const DICTIONARIES = { en, es };
const STORAGE_KEY = "mp_lang";

// 1. ?lang=es|en in the URL (links sent in a fixed language), 2. a choice
// saved on an earlier visit, 3. the first es/en in the browser's languages.
function detectLanguage() {
    try {
        const fromUrl = new URLSearchParams(location.search).get("lang");
        if (fromUrl in DICTIONARIES) {
            localStorage.setItem(STORAGE_KEY, fromUrl);
            return fromUrl;
        }
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved in DICTIONARIES) return saved;
    } catch {
        // storage blocked: fall through to the browser languages
    }
    const preferred = (navigator.languages ?? [navigator.language])
        .map((tag) => tag?.toLowerCase().slice(0, 2))
        .find((code) => code in DICTIONARIES);
    return preferred ?? "en";
}

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
    const [lang, setLangState] = useState(detectLanguage);
    const t = DICTIONARIES[lang];

    const setLang = (next) => {
        setLangState(next);
        try { localStorage.setItem(STORAGE_KEY, next); } catch { /* not saved, still switches */ }
    };

    useEffect(() => {
        document.documentElement.lang = lang;
        document.title = t.meta.title;
        document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description);
    }, [lang, t]);

    return (
        <LanguageContext.Provider value={{ lang, setLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    return useContext(LanguageContext);
}
