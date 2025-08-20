"use client";
import React from "react";
import { useTranslation } from "react-i18next";

const images = [
  "https://picsum.photos/id/1015/800/1000",
  "https://picsum.photos/id/1011/800/1000",
  "https://picsum.photos/id/1021/800/1000",
  "https://picsum.photos/id/1012/800/1000",
  "https://picsum.photos/id/1005/800/1000",
  "https://picsum.photos/id/1031/800/1000",
  "https://picsum.photos/id/1019/800/1000"
];

const classes = [
  "md:col-span-2 md:row-span-2 h-[500px]",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-2 md:row-span-1"
];

export default function CompanyShowcaseGrid() {
  const { t } = useTranslation("company");
  const data = t("data", { returnObjects: true });

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[200px] gap-2 w-[96%] m-auto p-2">
      {data.map((item, i) => (
        <div
          key={i}
          className={`relative group cursor-pointer overflow-hidden ${classes[i]}`}
        >
          <img
            src={images[i]}
            alt={item.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition" />
          <div className="relative z-10 p-6 text-white flex flex-col justify-end h-full">
            {item.category && (
              <span className="uppercase text-sm tracking-widest font-semibold">
                {item.category}
              </span>
            )}
            {item.title && (
              <h3 className="mt-2 text-xl md:text-2xl font-light leading-snug">
                {item.title}
              </h3>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
