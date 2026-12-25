import type { Metadata } from "next";
import Footer from "./Components/Footer/Footer";
import "./globals.css";
import MobileNav from "./Components/Navbars/MobileNav";
import Navbar from "./Components/Navbars/Navbar";
import MotionSlideOpacity from "./Components/Reusables/MotionSlideOpacity";

export const metadata: Metadata = {
  title: "Zic Group, Видео продукција за бизниси",
  description:
    "Видео продукција за бизниси во Македонија: месечни видеа за социјални мрежи, брендинг видеа и партнерства.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mk">
      <body className="antialiased">
      <MotionSlideOpacity direction="y">
        <Navbar />

        <MobileNav />
      </MotionSlideOpacity>
        {/* <Navbar /> */}
        {children}
        <Footer />
      </body>
    </html>
  );
}
