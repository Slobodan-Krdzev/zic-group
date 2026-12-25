"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { links } from "../Components/Navbars/CentralLinksWrapper";
import { CONTACT } from "../Components/VideoLanding/data";

// Истите линкови како во старото мени; „Контакт“ на компјутер е копчето десно.
const Header = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="v2-header">
      <div className="v2-wrap">
        <Link href="/#top" className="v2-logo" aria-label="Zic Group, почеток" onClick={close}>
          <Image src="/ZicLogoCube.png" alt="" width={34} height={34} />
          <Image src="/ZicLogoText.png" alt="" width={150} height={32} />
        </Link>
        <button type="button" className="v2-burger" aria-label="Мени" aria-expanded={open} aria-controls="v2-nav" onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
            <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} />
          </svg>
        </button>
        <nav id="v2-nav" className="v2-nav" data-open={open} aria-label="Главно мени">
          <ul>
            {links.filter((l) => l.link !== "/#contact").map((l) => (
              <li key={l.link}>
                <Link href={l.link} onClick={close}>{l.text}</Link>
              </li>
            ))}
          </ul>
          <a href={CONTACT.phoneHref} className="v2-nav-phone">{CONTACT.phone}</a>
          <Link href="/#contact" className="v2-btn" onClick={close}>Испрати барање</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
