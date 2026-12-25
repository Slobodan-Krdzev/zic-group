import type { Metadata } from "next";
import Link from "next/link";
import Shell from "./v2/Shell";

export const metadata: Metadata = { title: "Страницата не постои, Zic Group" };

export default function NotFound() {
  return (
    <Shell>
      <main className="v2-hero v2-404">
        <div className="v2-wrap v2-center">
          <h1>
            Упс, тука <em>нема ништо</em>
          </h1>
          <p className="v2-serif v2-hero-sub">оваа страница не постои</p>
          <p className="v2-lead">Можеби линкот е стар или погрешно напишан.</p>
          <div className="v2-404-links">
            <Link href="/#top" className="v2-btn">Кон почетна</Link>
            <Link href="/#contact" className="v2-btn v2-btn-ghost">Испрати барање</Link>
          </div>
        </div>
      </main>
    </Shell>
  );
}
