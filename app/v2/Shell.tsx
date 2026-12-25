import Image from "next/image";
import { Fira_Sans, Fira_Sans_Extra_Condensed, Playfair_Display } from "next/font/google";
import { socialIcons } from "../Components/Footer/Footer";
import { CONTACT } from "../Components/VideoLanding/data";
import Header from "./Header";
import "./v2.css";

// Fira има македонски (не бугарски) форми на кирилицата.
const display = Fira_Sans_Extra_Condensed({ subsets: ["cyrillic", "latin"], weight: "900", variable: "--v2-display" });
const body = Fira_Sans({ subsets: ["cyrillic", "latin"], weight: ["400", "600", "700"], variable: "--v2-body" });
const serif = Playfair_Display({ subsets: ["cyrillic", "latin"], style: "italic", variable: "--v2-serif" });

// Заедничка рамка (фонтови, мени, футер) за сите страници во новиот дизајн.
const Shell = ({ children }: { children: React.ReactNode }) => (
    <div className={`v2 ${display.variable} ${body.variable} ${serif.variable}`}>
      <Header />
      {children}
      <footer className="v2-footer">
        <div className="v2-wrap">
          <div>
            <p>Zic Group, видео продукција за бизниси</p>
            <p>Белградска 16, Гевгелија, Македонија</p>
          </div>
          <div>
            <p><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
            <p><a href={CONTACT.phoneHref}>{CONTACT.phone}</a></p>
          </div>
          <div className="v2-social">
            {socialIcons.map((s) => (
              <a key={s.link} href={s.link} target="_blank" rel="noopener noreferrer" aria-label={new URL(s.link).hostname.split(".")[1]}>
                <Image src={s.icon} alt="" width={26} height={26} />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
);

export default Shell;
