import Link from "next/link";
import React from "react";

export const links: { text: string; link: string }[] = [
  { text: "Партнери", link: "/#partners" },
  { text: "Процес", link: "/#process" },
  { text: "Пакети", link: "/#packages" },
  { text: "Прашања", link: "/#faq" },
  { text: "Контакт", link: "/#contact" },
];

const CentralLinksWrapper = () => {
  return (
    <ul className="flex justify-center gap-8 w-1/3">
      {links.map((l) => (
        <li key={l.link} className={`${l.text === 'Контакт' ? 'hidden' : ''}`}>
          <Link href={l.link} className="font-sans text-xl hover:text-textMain transition-colors ease-in-out">{l.text}</Link>
        </li>
      ))}
    </ul>
  );
};

export default CentralLinksWrapper;
