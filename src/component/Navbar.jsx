"use client";
import { useState } from "react";
import { FiChevronRight, FiMenu, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { menuData } from "./menuData";

export default function Navbar() {
  const { t, i18n } = useTranslation("navbar");
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const menuItems = ["group", "houses", "talent", "sustainability", "finance", "press"];
  const languages = ["en", "fr", "it", "ar"];

  return (
    <nav className="w-full bg-white fixed top-0 left-0 z-50 shadow">
      <div className="w-full px-6 md:px-10 mx-auto flex justify-between items-center h-16">
        {/* Left side */}
        <div className="flex items-center gap-6">
          {/* Share Price */}
          <div className="font-bold text-xl tracking-widest hidden sm:block">
            <h3 className="text-[14px]">{t("sharePrice")}</h3>
            <p className="text-[12px]">216,35$</p>
          </div>

          {/* Language Switcher */}
          <div
            className="relative cursor-pointer font-medium"
            onClick={() => toggleMenu("lang")}
          >
            <span className="flex items-center gap-1">
              {t(`languages.${i18n.language.toLowerCase()}`)}{" "}
              <motion.span
                animate={{ rotate: openMenu === "lang" ? 180 : 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <FiChevronRight size={14} />
              </motion.span>
            </span>

            <AnimatePresence>
              {openMenu === "lang" && (
                <motion.div
                  initial={{ scaleY: 0, opacity: 0 }}
                  animate={{ scaleY: 1, opacity: 1 }}
                  exit={{ scaleY: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute left-0 top-full origin-top flex bg-[#f5ede7] shadow-lg px-4 py-2 rounded-md gap-4 z-50"
                >
                  {languages.map((lng) => (
                    <p
                      key={lng}
                      className="hover:underline cursor-pointer"
                      onClick={() => changeLanguage(lng)}
                    >
                      {t(`languages.${lng}`)}
                    </p>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Desktop Middle Links */}
        <ul className="hidden md:flex gap-6 px-20">
          {menuItems.map((item) => (
            <li
              key={item}
              className="hover:bg-[#F1E4DB] py-6 px-4 cursor-pointer font-medium"
              onMouseEnter={() => toggleMenu(item)}
              onMouseLeave={() => toggleMenu(null)}
            >
              <span className="flex items-center gap-1">
                {t(`menu.${item}`)}{" "}
                <motion.span
                  animate={{ rotate: openMenu === item ? 90 : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <FiChevronRight size={14} />
                </motion.span>
              </span>

              <AnimatePresence>
                {openMenu === item && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="absolute top-16 left-0 w-full bg-[#F1E4DB] shadow-lg"
                  >
                    <div className="mx-auto px-50 py-8 grid grid-cols-3 gap-6">
                      {(() => {
                        const currentMenu = menuData.find(
                          (menu) => menu.title === item
                        );
                        if (!currentMenu) return null;
                        return (
                          <div key={currentMenu.title}>
                            <img
                              src={currentMenu.image}
                              alt={currentMenu.title}
                              className="rounded-lg mb-4"
                            />
                            <p className="text-sm text-gray-700 mb-3">
                              {currentMenu.desc}
                            </p>
                            <div className="flex flex-col gap-2">
                              {currentMenu.links.map((link, i) => (
                                <a
                                  key={i}
                                  href={link.url}
                                  className="text-base text-gray-900 hover:underline"
                                >
                                  {link.label}
                                </a>
                              ))}
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>

      
        <div className="flex items-center gap-4">
          <p className="font-semibold cursor-pointer hidden sm:block text-[#B0A38A]">{t("joinUs")}</p>
    
          <button
            className="md:hidden text-xl"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

 
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed top-16 right-0 w-3/4 h-screen bg-white shadow-lg p-6 z-40 overflow-y-auto"
          >
            <ul className="flex flex-col gap-4">
              {menuItems.map((item) => (
                <li key={item} className="font-medium border-b pb-2">
                  {t(`menu.${item}`)}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <p className="mb-2 font-semibold">{t("languages.title")}</p>
              <div className="flex gap-3 flex-wrap">
                {languages.map((lng) => (
                  <button
                    key={lng}
                    onClick={() => changeLanguage(lng)}
                    className="px-3 py-1 rounded bg-[#F1E4DB] hover:bg-[#e0d2c8]"
                  >
                    {t(`languages.${lng}`)}
                  </button>
                ))}
              </div>
              <p className="mt-6 font-semibold cursor-pointer text-[#B0A38A]">{t("joinUs")}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
