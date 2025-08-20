"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function CustomSections() {
  const [search, setSearch] = useState("");
  const { t } = useTranslation("sections");  

  const sectionsData = [
    {
      id: 1,
      type: "hero",
      background: "https://picsum.photos/1600/600?random=1",
      placeholder: t("hero.placeholder"),  
    },
    {
      id: 2,
      type: "share",
      background: "https://picsum.photos/1600/600?random=2",
      leftBox: {
        title: t("share.leftBox.title"),
        desc: t("share.leftBox.desc"),
      },
      price: t("share.price"),
      rightBox: {
        title: t("share.rightBox.title"),
        desc: t("share.rightBox.desc"),
      },
    },
    {
      id: 3,
      type: "video",
      videoUrl: "https://www.youtube.com/embed/tgbNymZ7vqY",
    },
  ];

  return (
    <div className="w-[96%] m-auto flex flex-col">
      {sectionsData.map((section) => (
        <section
          key={section.id}
          className="relative w-full flex flex-col items-center justify-center overflow-hidden"
        >
    
          {section.type === "hero" && (
            <div className="relative w-full h-[500px] my-10">
              <img
                src={section.background}
                alt="Hero Background"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40" />
              <div className="relative z-10 flex items-center justify-center h-full">
                <div className="flex w-[500px] max-w-full bg-white shadow-lg">
                  <input
                    type="text"
                    placeholder={section.placeholder}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="flex-1 px-4 py-3 outline-none text-gray-800 placeholder-gray-500"
                  />
                  <button className="bg-[#f5e5dc] px-6 font-medium text-gray-800 hover:bg-[#e3d1c8] transition">
                    {t("hero.button")}
                  </button>
                </div>
              </div>
            </div>
          )}

       
          {section.type === "share" && (
            <div className="relative w-full my-10 h-[500px] flex items-center justify-center">
              <img
                src={section.background}
                alt="Finance Background"
                className="absolute inset-0 w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-gray-200/60 to-gray-400/60"></div>

              <h2 className="absolute top-6 text-lg uppercase tracking-widest text-gray-800 z-10">
                {t("share.title")}
              </h2>

              <div className="relative flex items-center justify-center w-full max-w-6xl z-10">
             
                <div className="absolute left-0 bg-[#f5e5dc] px-6 py-4 shadow-md w-48">
                  <p className="uppercase text-xs tracking-widest text-gray-800">
                    {section.leftBox.title}
                  </p>
                  <span className="text-sm text-gray-600">
                    {section.leftBox.desc}
                  </span>
                </div>

               
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  className="relative w-64 h-64 rounded-full border-[6px] border-yellow-400 flex items-center justify-center bg-white/30 backdrop-blur-md shadow-xl"
                >
                  <div className="text-center">
                    <h3 className="text-3xl font-bold text-gray-900">
                      {section.price}
                    </h3>
                    <p className="uppercase text-sm text-gray-600 mt-2">
                      {t("share.circleLabel")}
                    </p>
                  </div>
                </motion.div>

                {/* right box */}
                <div className="absolute right-0 bg-[#f5e5dc] px-6 py-4 shadow-md w-48 text-right">
                  <p className="uppercase text-xs tracking-widest text-gray-800">
                    {section.rightBox.title}
                  </p>
                  <span className="text-sm text-gray-600">
                    {section.rightBox.desc}
                  </span>
                </div>
              </div>
            </div>
          )}

       
          {section.type === "video" && (
            <div className="relative w-full h-[500px] my-10">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`${section.videoUrl}?autoplay=1&mute=1&loop=1&playlist=${section.videoUrl.split("embed/")[1]}`}
                title="YouTube video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
