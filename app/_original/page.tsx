import type { Metadata } from "next";
import BtnOrLink from "../Components/Reusables/BtnOrLink";
import H2SectionTitle from "../Components/Reusables/H2SectionTitle";
import MotionSection from "../Components/Reusables/MotionSection";
import MotionSlideInFromOpacity from "../Components/Reusables/MotionSlideInFromOpacity";
import MotionSlideOpacity from "../Components/Reusables/MotionSlideOpacity";
import FaqList from "../Components/VideoLanding/FaqList";
import InquiryForm from "../Components/VideoLanding/InquiryForm";
import PackageCta from "../Components/VideoLanding/PackageCta";
import VideoGallery from "../Components/VideoLanding/VideoGallery";
import LogoMarquee from "../Components/VideoLanding/LogoMarquee";
import CheckIcon from "../Components/VideoLanding/CheckIcon";
import WorkProcessCaro from "../Components/VideoLanding/WorkProcessCaro";
import {
  CONTACT,
  FIT,
  GUARANTEES,
  NOT_FIT,
  PACKAGES,
} from "../Components/VideoLanding/data";

export const metadata: Metadata = {
  title: "Zic Group, Видео продукција за бизниси",
  description:
    "Целосен видео систем од идеја до објава: стратегија, сценарија, снимање и монтажа. 4 видеа месечно за €899, брендинг видеа и партнерства.",
};

const CTA = "Испрати барање";

export default function Home() {
  return (
    <main>
      {/* ХИРО */}
      <section id="top" className="glowing-background !h-auto min-h-[100dvh] flex flex-col justify-center pt-28 pb-20">
        <div className="hero-content px-4 w-full lg:w-9/12 m-auto flex flex-col lg:flex-row items-center lg:justify-between gap-12 text-center lg:text-left">
          <div className="w-full lg:w-3/5">
            <MotionSlideInFromOpacity originVertical="bottom">
              <p className="text-textMain font-semibold tracking-widest uppercase mb-4">Видео продукција за бизниси</p>
              <h1 className="text-4xl lg:text-5xl 2xl:text-7xl font-extrabold tracking-tighter mb-8">
                Претворете <span className="text-textMain">2 часа снимање</span> месечно во постојан прилив на{" "}
                <span className="text-textMain">нови клиенти</span>.
              </h1>
            </MotionSlideInFromOpacity>
          </div>
          <MotionSlideOpacity delay={0.5} direction="x" verticalPosition={75} className="w-full lg:w-2/5">
            <p className="tracking-tighter text-lg 2xl:text-xl mb-10">
              Целосен видео систем од идеја до објава. Ние ги водиме стратегијата, сценаријата, снимањето и монтажата,
              вие добивате <strong>4 готови видеа секој месец</strong>.
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <BtnOrLink isLink link="#contact" text={CTA} />
              <BtnOrLink isLink link="#packages" text="Пакети" bgColor="#18293C" textColor="white" />
            </div>
          </MotionSlideOpacity>
        </div>
      </section>

      {/* НАШИТЕ ПАРТНЕРИ — видеа */}
      <section id="partners" className="defPadding scroll-mt-28">
        <H2SectionTitle text="Нашите партнери" />
        <p className="text-center text-xl -mt-12 mb-16 w-11/12 m-auto">
          Дел од видеата што ги снимивме за нашите партнери.
        </p>
        <LogoMarquee />
        <VideoGallery />
      </section>

      {/* ПРОЦЕС */}
      <MotionSection className="defPadding scroll-mt-28">
        <div id="process">
          <H2SectionTitle text="Процес" />
          <WorkProcessCaro />
        </div>
      </MotionSection>

      {/* ПАКЕТИ */}
      <section id="packages" className="defPadding scroll-mt-28">
        <H2SectionTitle text="Пакети" />
        <p className="text-center text-xl -mt-12 mb-16 w-11/12 m-auto">
          Изберете го пакетот што одговара на вашите цели.
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-11/12 lg:w-9/12 m-auto">
          {PACKAGES.map((p) => (
            <div
              key={p.id}
              className={`rounded-lg p-8 flex flex-col ${p.recommended ? "border-2 border-textMain shadow-[0_0_20px_rgba(0,116,228,0.5)]" : "border border-[#bcbcbc6e]"}`}
              style={p.recommended ? { background: "linear-gradient(135deg, #04142c, #003366)" } : undefined}
            >
              <div className="flex justify-between items-center gap-4 mb-2">
                <h3 className="text-3xl font-bold tracking-tighter">{p.name}</h3>
                {p.recommended && (
                  <span className="rounded-md bg-white px-3 py-1 text-sm text-textBlue font-bold whitespace-nowrap">Најпопуларно</span>
                )}
              </div>
              <p className="text-gray-300 mb-6">{p.tagline}</p>
              <p className="text-4xl font-extrabold tracking-tighter text-textMain mb-6">
                {p.price ?? "По договор"}
                {p.price && <span className="text-lg text-white font-normal tracking-normal"> {p.period}</span>}
              </p>
              <ul className="flex flex-col gap-3 mb-6 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 text-lg">
                    <CheckIcon />
                    {f}
                  </li>
                ))}
              </ul>
              {!p.price && (
                <p className="text-gray-300 mb-6">Контактирајте не, кажете ни што ви треба и ќе ви испратиме понуда.</p>
              )}
              <div className="flex">
                <PackageCta id={p.id} text={p.cta} />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-11/12 lg:w-8/12 m-auto mt-12">
          {GUARANTEES.map((g) => (
            <div key={g.title} className="bg-gray7 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-2">🛡 {g.title}</h3>
              <p className="text-gray-300">{g.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ДАЛИ СМЕ ВИСТИНСКИОТ ИЗБОР */}
      <section className="defPadding">
        <H2SectionTitle text="Дали сме вистинскиот избор за вас?" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-11/12 lg:w-8/12 m-auto">
          <div className="border border-[#bcbcbc6e] rounded-lg p-8">
            <h3 className="text-2xl font-semibold tracking-tighter mb-6">Не сме за вас ако:</h3>
            <ul className="flex flex-col gap-3 text-lg">
              {NOT_FIT.map((t) => (
                <li key={t} className="flex gap-3"><span className="text-red-400">✕</span>{t}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg p-8 border-2 border-textMain">
            <h3 className="text-2xl font-semibold tracking-tighter mb-6">Сме за вас ако:</h3>
            <ul className="flex flex-col gap-3 text-lg">
              {FIT.map((t) => (
                <li key={t} className="flex gap-3"><CheckIcon />{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ПРАШАЊА */}
      <section id="faq" className="defPadding scroll-mt-28">
        <H2SectionTitle text="Чести прашања" />
        <FaqList />
      </section>

      {/* СЛЕДЕН ЧЕКОР */}
      <section className="py-16">
        <div
          className="w-10/12 lg:w-8/12 m-auto py-16 px-6 lg:py-24 lg:px-16 rounded-md relative flex flex-col justify-center items-center text-center"
          style={{ background: "linear-gradient(0.25turn, #00418C, #000D1D)" }}
        >
          <p className="text-lg lg:text-xl font-semibold">Следен чекор</p>
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tighter mb-6 text-textMain">Закажете разговор</h2>
          <p className="text-lg lg:text-xl max-w-2xl mb-10">
            За 20 минути ќе видиме дали сме вистинскиот партнер за вас. Искрена проценка, а ако не сме, ќе ви кажеме.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <BtnOrLink isLink link="#contact" text={CTA} />
            <a href={CONTACT.phoneHref} className="px-6 py-4 rounded-xl text-xl font-bold border-2 border-white hover:scale-105 transition-transform">
              {CONTACT.phone}
            </a>
          </div>
        </div>
      </section>

      {/* КОНТАКТ */}
      <section id="contact" className="defPadding scroll-mt-28">
        <InquiryForm />
      </section>
    </main>
  );
}
