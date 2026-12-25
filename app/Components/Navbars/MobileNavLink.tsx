import Image from "next/image";
import Link from "next/link";
type MobileNavLinkPropsType = {
  item: { text: string; link: string };
  onNavigate: () => void;
};

const MobileNavLink = ({ item, onNavigate }: MobileNavLinkPropsType) => {

  return (
    <li
      key={item.link}
      className="transition-colors ease-in-out"
      style={{ borderBottom: "1px solid white", padding: "3rem 0" }}
    >
      <Link
        href={item.link}
        className="flex justify-between items-center text-white hover:text-textMain"
        onClick={onNavigate}
      >
        <span className="spany-10 font-sans">{item.text}</span>

        <Image src={"/whiteArrow.png"} alt="" width={20} height={20} />


      </Link>
    </li>
  );
};

export default MobileNavLink;
