import React from "react";
import { FaLinkedin, FaTiktok, FaYoutube, FaInstagram } from "react-icons/fa";
import { SiX } from "react-icons/si";
import { useTranslation } from "react-i18next";

const YoukuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="20" height="20" fill="currentColor">
    <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm147.9 504.6l-178 112.6c-27.5 17.4-63.9-1.9-63.9-34.6V377.4c0-32.7 36.4-52 63.9-34.6l178 112.6c24.2 15.3 24.2 53.9 0 69.2z"/>
  </svg>
);

function Footer() {
  const { t } = useTranslation("footer");

  return (
    <footer className="bg-[#f4e9e3] text-center py-10 px-4">
    
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-widest">KERING</h1>
        <p className="text-sm text-gray-600">{t("rights")}</p>
      </div>

      {/* Social Icons */}
      <div className="flex justify-center space-x-6 mb-6 text-xl">
        <a href="#"><FaLinkedin /></a>
        <a href="#"><FaTiktok /></a>
        <a href="#"><FaInstagram /></a>
        <a href="#"><SiX /></a>
        <a href="#"><FaYoutube /></a>
        <a href="#"><YoukuIcon /></a>
      </div>

      {/* Links */}
      <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-700 mb-6">
        <a href="#">{t("sitemap")}</a>
        <a href="#">{t("contact")}</a>
        <a href="#">{t("legal")}</a>
        <a href="#">{t("credits")}</a>
        <a href="#">{t("privacy")}</a>
        <a href="#">{t("cookies")}</a>
        <a href="#">{t("donotshare")}</a>
      </div>

      {/* CopyRight */}
      <p className="text-xs text-gray-500">{t("rights")} ahmed mustafa </p>
    </footer>
  );
}

export default Footer;
