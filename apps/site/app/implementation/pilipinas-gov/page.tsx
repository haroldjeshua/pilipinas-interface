import type { Metadata } from "next";
import { PilipinasGovDossier } from "@/components/systems/pilipinas-gov-dossier";

export const metadata: Metadata = {
  title: "Pilipinas",
  description:
    "An independent, conceptual public information experience built from this registry. In design.",
};

export default function PilipinasGovPage() {
  return <PilipinasGovDossier />;
}
