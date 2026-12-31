import type { Metadata } from "next";
import { CatalogClient } from "@/components/CatalogClient";

export const metadata: Metadata = {
  title: "Katalog Produk",
  description:
    "Katalog daging ayam segar & beku Alfar Butcher: Boneless Dada/Paha (BSB/BSL), Karkas, Ayam Potong, Middle Wing, Wingstick, Ceker, Giling, Marinasi, Seafood & Beef.",
};

export default function ProdukPage() {
  return <CatalogClient />;
}
