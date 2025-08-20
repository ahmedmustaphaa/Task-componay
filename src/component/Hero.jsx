"use client";

import React, { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade } from "swiper/modules";
import { useTranslation } from "react-i18next";

import "swiper/css";
import "swiper/css/effect-fade";

export default function Hero() {
  const { t } = useTranslation("hero"); 
  const mainSwiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const slides = [
    {
      title: t("slides.0.title"),
      img: "https://picsum.photos/id/1011/1920/1080",
      thumb: "https://picsum.photos/id/1011/200/120",
    },
    {
      title: t("slides.1.title"),
      img: "https://picsum.photos/id/1005/1920/1080",
      thumb: "https://picsum.photos/id/1005/200/120",
    },
    {
      title: t("slides.2.title"),
      img: "https://picsum.photos/id/1012/1920/1080",
      thumb: "https://picsum.photos/id/1012/200/120",
    },
    {
      title: t("slides.3.title"),
      img: "https://picsum.photos/id/1018/1920/1080",
      thumb: "https://picsum.photos/id/1018/200/120",
    },
  ];

  const buttonText = t("button"); 

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          mainSwiperRef.current?.slideNext();
          return 0;
        }
        return prev + 1;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-[94%] m-auto h-screen flex flex-col">
      <Swiper
        onSwiper={(swiper) => (mainSwiperRef.current = swiper)}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex);
          setProgress(0);
        }}
        modules={[EffectFade]}
        effect="fade"
        loop
        className="w-full h-[85%]"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div className="relative w-full h-full">
              <img
                src={slide.img}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40" />

              {activeIndex === i && (
                <div className="absolute bottom-0 left-0 w-full h-[6px] bg-gray-500/50">
                  <div
                    className="h-full bg-white transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}

              <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center">
                <h1 className="text-6xl font-bold mb-6">{slide.title}</h1>
                <button className="px-8 py-3 border border-white">{buttonText}</button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="flex justify-center gap-4 bg-[#f5ede7] py-4 overflow-x-auto px-4">
        {slides.map((slide, i) => (
          <div
            key={i}
            className="flex flex-col items-center cursor-pointer w-[200px]"
            onClick={() => {
              mainSwiperRef.current?.slideToLoop(i);
              setProgress(0);
            }}
          >
            <div className="w-[200px] h-[120px] relative overflow-hidden rounded-lg border border-gray-300">
              <img
                src={slide.thumb}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 w-full h-[4px] bg-gray-300">
                <div
                  className="h-full bg-black transition-all duration-100"
                  style={{ width: activeIndex === i ? `${progress}%` : "0%" }}
                />
              </div>
            </div>
            <p className="text-xs mt-2 font-medium">{slide.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
