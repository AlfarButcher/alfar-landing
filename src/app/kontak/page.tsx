import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Hubungi Kami & RFQ B2B",
  description:
    "Hubungi tim Sales B2B Alfar Butcher di Soreang, Kabupaten Bandung untuk penawaran harga daging ayam segar & beku, custom cut, dan pengiriman sampel.",
};

export default function KontakPage() {
  return <ContactClient />;
}
