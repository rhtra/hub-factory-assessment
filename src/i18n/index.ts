import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import enTranslations from "./lang/en.json";
import deTranslations from "./lang/de.json";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: enTranslations,
    },
    de: {
      translation: deTranslations,
    },
  },
  lng: navigator.language.includes("de") ? "de" : "en",
  fallbackLng: "en",

  interpolation: {
    escapeValue: false,
  },
});
