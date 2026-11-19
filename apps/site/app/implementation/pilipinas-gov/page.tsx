import type { Metadata } from "next";
import { PilipinasGovDossier } from "@/components/systems/pilipinas-gov-dossier";

export const metadata: Metadata = {
  title: "pilipinas.gov",
  description: "The national portal — the first implementation, in design.",
};

export default function PilipinasGovPage() {
  return <PilipinasGovDossier />;
}
