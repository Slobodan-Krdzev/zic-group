import Image from "next/image";
import { PARTNER_LOGOS } from "./data";

// Стаклена лента со логоа што бескрајно се лизгаат (застанува кога ќе се постави глувчето).
const LogoMarquee = () => {
  // Листата се повторува двапати за лизгањето да изгледа бесконечно.
  const loop = [...PARTNER_LOGOS, ...PARTNER_LOGOS];

  return (
    <div className="logoStrip w-11/12 lg:w-9/12 m-auto mb-6" aria-label="Брендови со кои соработувавме">
      <div className="logoViewport">
      <div className="logoTrack">
        {loop.map((l, i) => (
          <Image
            key={`${l.name}-${i}`}
            src={l.logo}
            alt={i < PARTNER_LOGOS.length ? l.name : ""}
            aria-hidden={i >= PARTNER_LOGOS.length}
            width={l.width}
            height={l.height}
            className="logoItem"
            style={{ height: `calc(${l.size ?? 40}px * var(--logo-scale))`, width: "auto" }}
          />
        ))}
      </div>
      </div>
    </div>
  );
};

export default LogoMarquee;
