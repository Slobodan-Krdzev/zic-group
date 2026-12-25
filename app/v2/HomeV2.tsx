import type { Metadata } from "next";
import {
  CONTACT,
  FAQ,
  FIT,
  GUARANTEES,
  NOT_FIT,
  PACKAGES,
  PROCESS,
} from "../Components/VideoLanding/data";
import LogoMarquee from "../Components/VideoLanding/LogoMarquee";
import ApplyForm from "./ApplyForm";
import MainVideo from "./MainVideo";
import PackageLink from "./PackageLink";
import Shell from "./Shell";
import VideoReel from "./VideoReel";


export const metadata: Metadata = {
  title: "Zic Group, Видео продукција за бизниси",
  description:
    "Целосен видео систем од идеја до објава: стратегија, сценарија, снимање и монтажа. 4 видеа месечно за €899, брендинг видеа и партнерства.",
};

const TICKER = [
  "4 видеа месечно",
  "Сценарио",
  "Снимање на локација",
  "Монтажа",
  "Титлови и Motion Graphics",
  "Reels, TikTok и Shorts",
];

const NUMBERS = [
  { value: "4", label: "готови видеа секој месец" },
  { value: "2 часа", label: "од вашето време месечно" },
  { value: "7 дена", label: "работни, од снимање до испорака" },
  { value: "24 часа", label: "за секоја корекција" },
];

const Cta = () => (
  <a href="#contact" className="v2-btn">Испрати барање</a>
);

export default function HomeV2() {
  return (
    <Shell>

      <main id="top">
        <section className="v2-hero">
          <div className="v2-wrap v2-center">
            <h1>
              Претворете 2&nbsp;часа снимање месечно во <em>нови клиенти</em>
            </h1>
            <p className="v2-serif v2-hero-sub">без да мислите на сценарио, камера и монтажа</p>
            <p className="v2-lead">
              Ние ги водиме стратегијата, сценаријата, снимањето и монтажата. Вие добивате{" "}
              <strong>4 готови видеа секој месец</strong>.
            </p>
          </div>
          <MainVideo />
          <div className="v2-center v2-hero-cta">
            <Cta />
            <p className="v2-note">Одговараме во рок од 24 часа.</p>
          </div>
        </section>

        <div className="v2-ticker">
          <div className="v2-track">
            {[0, 1, 2, 3].map((copy) => (
              <ul key={copy} aria-hidden={copy > 0}>
                {TICKER.map((t) => <li key={t}>{t}</li>)}
              </ul>
            ))}
          </div>
        </div>

        <section className="v2-section v2-raised" id="partners">
          <div className="v2-wrap">
            <h2 className="v2-center">Еден ден снимање, <span className="v2-serif">цел месец содржина</span></h2>
            <dl className="v2-numbers">
              {NUMBERS.map((n) => (
                <div key={n.label}>
                  <dt>{n.label}</dt>
                  <dd>{n.value}</dd>
                </div>
              ))}
            </dl>
            <h3 className="v2-center v2-logos-title">Брендови со кои соработувавме</h3>
          </div>
          <LogoMarquee />
          <VideoReel />
        </section>

        <section className="v2-section" id="process">
          <div className="v2-wrap v2-process">
            <div className="v2-process-head">
              <h2>Од разговор до <span className="v2-serif">готово видео</span></h2>
              <p className="v2-lead">Вие го познавате вашиот бизнис. Сè друго во процесот е наша работа.</p>
              <Cta />
            </div>
            <ol>
              {PROCESS.map((p) => (
                <li key={p.step}>
                  <span className="v2-step" aria-hidden>{Number(p.step)}</span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="v2-section v2-raised" id="packages">
          <div className="v2-wrap">
            <h2 className="v2-center">Изберете <span className="v2-serif">пакет</span></h2>
            <div className="v2-packages">
              {PACKAGES.map((p) => (
                <article key={p.id} className={p.recommended ? "v2-package v2-package-main" : "v2-package"}>
                  <h3>{p.name}</h3>
                  <p className="v2-muted v2-tagline">{p.tagline}</p>
                  <p className="v2-price">
                    {p.price ?? "По договор"} {p.price && <small>{p.period}</small>}
                  </p>
                  <ul className="v2-checks">
                    {p.features.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                  <PackageLink id={p.id} text={p.cta} primary={p.recommended} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="v2-section v2-guarantee">
          <div className="v2-wrap v2-center">
            <h2>Снимаме денес, <span className="v2-serif">готово за 7 работни дена</span></h2>
            <div className="v2-guarantees">
              {GUARANTEES.map((g) => (
                <div key={g.title}>
                  <h3>{g.title}</h3>
                  <p>{g.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="v2-section" id="contact">
          <div className="v2-wrap v2-apply">
            <div>
              <h2>Испратете <span className="v2-serif">барање</span></h2>
              <p className="v2-lead">
                Закажуваме разговор од 20 минути за да видиме дали сме вистинскиот партнер за вас. Ако не сме, ќе ви
                кажеме.
              </p>
            </div>
            <ApplyForm />
            <div>
              <h3>Не сме за вас ако:</h3>
              <ul className="v2-crosses">
                {NOT_FIT.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <h3>Сме за вас ако:</h3>
              <ul className="v2-checks">
                {FIT.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section className="v2-section v2-raised" id="faq">
          <div className="v2-wrap v2-narrow">
            <h2 className="v2-center">Чести прашања</h2>
            <div className="v2-faq">
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
            <div className="v2-center v2-last">
              <p className="v2-lead">Имате друго прашање? Јавете се на <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>.</p>
              <Cta />
            </div>
          </div>
        </section>
      </main>

    </Shell>
  );
}
