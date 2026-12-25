"use client";
import type { PackageId } from "./data";

export const SELECT_PACKAGE_EVENT = "zic:select-package";

// Скролува до формата и го однапред избира пакетот.
const PackageCta = ({ id, text }: { id: PackageId; text: string }) => (
  <a
    href="#contact"
    onClick={() => window.dispatchEvent(new CustomEvent<PackageId>(SELECT_PACKAGE_EVENT, { detail: id }))}
    className="px-6 py-4 rounded-xl bg-white text-textBlue text-xl font-bold"
  >
    {text}
  </a>
);

export default PackageCta;
