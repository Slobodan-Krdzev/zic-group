"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import GreenBeepLight from "../Reusables/GreenBeepLight";
import AllSystemsGoAnime from "../Reusables/AllSystemsGoAnime";
import { CONTACT, PACKAGES, type PackageId } from "./data";
import { SELECT_PACKAGE_EVENT } from "./PackageCta";

const inputClass = "bg-[#1a2235] p-3 rounded w-full outline-none";

const InquiryForm = () => {
  // Истата Formspree форма како на /contact — барањата стигнуваат на ист мејл.
  const [state, handleSubmit] = useForm("xjkwvnvb");
  const [paket, setPaket] = useState<PackageId | "">("");

  useEffect(() => {
    const onSelect = (e: Event) => setPaket((e as CustomEvent<PackageId>).detail);
    window.addEventListener(SELECT_PACKAGE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_PACKAGE_EVENT, onSelect);
  }, []);

  const selected = PACKAGES.find((p) => p.id === paket);

  return (
    <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-20 w-[90%] lg:w-[75%] m-auto">
      <div className="basis-full lg:basis-1/2">
        {state.succeeded ? (
          <div className="flex flex-col items-start">
            <AllSystemsGoAnime />
            <h3 className="text-3xl lg:text-5xl font-black tracking-tighter my-6">Благодариме!</h3>
            <p className="text-xl lg:text-2xl font-semibold tracking-tighter">
              Ќе ве контактираме во рок од 24 часа.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="text-white">
            <input type="hidden" name="izvor" value="Видео пакет (/video)" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input name="ime" className={inputClass} placeholder="Име и презиме" required />
              <input name="firma" className={inputClass} placeholder="Име на фирма" required />
              <input name="telefon" type="tel" className={inputClass} placeholder="Телефон" required />
              <input name="email" type="email" className={inputClass} placeholder="Е-пошта" required />
            </div>
            <input name="website" className={`${inputClass} mb-4`} placeholder="Веб-сајт или Instagram (опционално)" />
            <select
              name="paket"
              value={selected?.name ?? ""}
              onChange={(e) => setPaket(PACKAGES.find((p) => p.name === e.target.value)?.id ?? "")}
              className={`${inputClass} mb-4 ${selected ? "" : "text-gray-400"}`}
              required
            >
              <option value="" disabled>
                Кој пакет ве интересира?
              </option>
              {PACKAGES.map((p) => (
                <option key={p.id} value={p.name} className="text-white">
                  {p.name}
                  {p.price ? `, ${p.price} ${p.period}` : ", по договор"}
                </option>
              ))}
            </select>
            <textarea
              name="poraka"
              className={`${inputClass} h-28 resize-none mb-2`}
              placeholder={
                paket && paket !== "mesecen"
                  ? "Опишете што ви треба, ќе ви испратиме понуда по мерка."
                  : "Порака (опционално)"
              }
              required={paket === "branding" || paket === "partnerstvo"}
            />
            <ValidationError field="email" errors={state.errors} className="text-red-400 text-sm" />
            <button
              type="submit"
              disabled={state.submitting}
              className="bg-white text-textBlue text-xl font-bold px-6 py-4 mt-4 rounded-xl w-full hover:scale-[1.02] transition-transform ease-in-out disabled:opacity-60"
            >
              {state.submitting ? "Се испраќа..." : "Испрати барање"}
            </button>
          </form>
        )}
      </div>

      <div className="basis-full lg:basis-1/2 relative">
        <GreenBeepLight label="Достапни сме" />
        <h3 className="text-3xl lg:text-5xl font-black tracking-tighter my-6">Испратете барање</h3>
        <p className="text-xl lg:text-2xl font-semibold tracking-tighter mb-4">
          Одговараме во рок од 24 часа.
        </p>
        <a href={`mailto:${CONTACT.email}`} className="block">
          Е-пошта: <span className="text-textMain">{CONTACT.email}</span>
        </a>
        <a href={CONTACT.phoneHref} className="block">
          Телефон: <span className="text-textMain">{CONTACT.phone}</span>
        </a>
        <Image
          className="absolute hidden lg:block opacity-25 bottom-0 right-0 w-[300px] h-auto"
          src="/SVG/ZicTrademark.png"
          alt=""
          width={300}
          height={300}
        />
      </div>
    </div>
  );
};

export default InquiryForm;
