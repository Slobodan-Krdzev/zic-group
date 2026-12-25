"use client";
import { useState } from "react";
import { FAQ } from "./data";

const FaqList = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="w-11/12 lg:w-8/12 m-auto flex flex-col gap-4">
      {FAQ.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="whatWeDoCard rounded-lg">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="w-full flex justify-between items-center gap-6 p-6 text-left text-xl lg:text-2xl font-semibold tracking-tighter"
            >
              {item.q}
              <span className={`text-textMain text-3xl transition-transform ${isOpen ? "rotate-45" : ""}`}>+</span>
            </button>
            {isOpen && <p className="px-6 pb-6 text-lg text-gray-300">{item.a}</p>}
          </div>
        );
      })}
    </div>
  );
};

export default FaqList;
