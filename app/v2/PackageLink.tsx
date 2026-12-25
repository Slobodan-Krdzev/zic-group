"use client";
import type { PackageId } from "../Components/VideoLanding/data";
import { SELECT_PACKAGE_EVENT } from "../Components/VideoLanding/PackageCta";

// Скролува до формата и го однапред избира пакетот.
const PackageLink = ({ id, text, primary }: { id: PackageId; text: string; primary: boolean }) => (
  <a
    href="#contact"
    className={primary ? "v2-btn" : "v2-btn v2-btn-ghost"}
    onClick={() => window.dispatchEvent(new CustomEvent<PackageId>(SELECT_PACKAGE_EVENT, { detail: id }))}
  >
    {text}
  </a>
);

export default PackageLink;
