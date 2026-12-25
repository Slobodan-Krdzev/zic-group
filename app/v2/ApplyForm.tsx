"use client";
import { useEffect, useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { PACKAGES, type PackageId } from "../Components/VideoLanding/data";
import { SELECT_PACKAGE_EVENT } from "../Components/VideoLanding/PackageCta";

const ApplyForm = () => {
  // Истата Formspree форма како на главната страница, барањата стигнуваат на ист мејл.
  const [state, handleSubmit] = useForm("xjkwvnvb");
  const [paket, setPaket] = useState<PackageId | "">("");

  useEffect(() => {
    const onSelect = (e: Event) => setPaket((e as CustomEvent<PackageId>).detail);
    window.addEventListener(SELECT_PACKAGE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_PACKAGE_EVENT, onSelect);
  }, []);

  if (state.succeeded) {
    return (
      <div className="v2-form v2-thanks" role="status">
        <h3>Благодариме!</h3>
        <p>Барањето е испратено. Ќе ве контактираме во рок од 24 часа.</p>
      </div>
    );
  }

  const selected = PACKAGES.find((p) => p.id === paket);
  const needsMessage = paket === "branding" || paket === "partnerstvo";

  return (
    <form onSubmit={handleSubmit} className="v2-form">
      <input type="hidden" name="izvor" value="Главна страница" />
      <label>
        Име и презиме
        <input name="ime" autoComplete="name" required />
      </label>
      <label>
        Име на фирма
        <input name="firma" autoComplete="organization" required />
      </label>
      <label>
        Телефон
        <input name="telefon" type="tel" autoComplete="tel" required />
      </label>
      <label>
        Е-пошта
        <input name="email" type="email" autoComplete="email" required />
        <ValidationError field="email" errors={state.errors} className="v2-error" />
      </label>
      <label className="v2-wide">
        Веб-сајт или Instagram (опционално)
        <input name="website" />
      </label>
      <label className="v2-wide">
        Пакет
        <select
          name="paket"
          required
          value={selected?.name ?? ""}
          onChange={(e) => setPaket(PACKAGES.find((p) => p.name === e.target.value)?.id ?? "")}
        >
          <option value="" disabled>Кој пакет ве интересира?</option>
          {PACKAGES.map((p) => (
            <option key={p.id} value={p.name}>
              {p.name}{p.price ? `, ${p.price} ${p.period}` : ", по договор"}
            </option>
          ))}
        </select>
      </label>
      <label className="v2-wide">
        {needsMessage ? "Опишете што ви треба" : "Порака (опционално)"}
        <textarea name="poraka" rows={4} required={needsMessage} />
      </label>
      <div className="v2-wide">
        <ValidationError errors={state.errors} className="v2-error" />
        <button type="submit" className="v2-btn" disabled={state.submitting}>
          {state.submitting ? "Се испраќа..." : "Испрати барање"}
        </button>
      </div>
    </form>
  );
};

export default ApplyForm;
