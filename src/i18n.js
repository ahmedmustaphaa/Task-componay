import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";


import enNavbar from "./locales/en/navbar.json";
import arNavbar from "./locales/ar/navbar.json";
import frNavbar from "./locales/fr/navbar.json";
import itNavbar from "./locales/it/navbar.json";


import enHero from "./locales/en/hero.json";
import arHero from "./locales/ar/hero.json";
import frHero from "./locales/fr/hero.json";
import itHero from "./locales/it/hero.json";

// componany 
import enCompany from "./locales/en/company.json";
import arCompany from "./locales/ar/company.json";
import frCompany from "./locales/fr/company.json";
import itCompany from "./locales/it/company.json";
// section 
import enSections from "./locales/en/customSections.json";
import arSections from "./locales/ar/customSections.json";
import frSections from "./locales/fr/customSections.json";
import itSections from "./locales/it/customSections.json";

// footer
import enFooter from "./locales/en/footer.json";
import arFooter from "./locales/ar/footer.json";
import frFooter from "./locales/fr/footer.json";
import itFooter from "./locales/it/footer.json";


i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
  resources: {
      en: { navbar: enNavbar, hero: enHero, company: enCompany, sections: enSections, footer: enFooter },
      ar: { navbar: arNavbar, hero: arHero, company: arCompany, sections: arSections, footer: arFooter },
      fr: { navbar: frNavbar, hero: frHero, company: frCompany, sections: frSections, footer: frFooter },
      it: { navbar: itNavbar, hero: itHero, company: itCompany, sections: itSections, footer: itFooter },
    },
    fallbackLng: "en",
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },
    ns: ["navbar", "hero", "company"],
defaultNS: "navbar",

    interpolation: { escapeValue: false },
  });

export default i18n;
