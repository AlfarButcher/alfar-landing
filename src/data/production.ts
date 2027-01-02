import { ClipboardCheck, PackageCheck, Scale, Snowflake } from "lucide-react";

export const PRODUCTION_ZONES = [
  { icon: ClipboardCheck, title: "Penerimaan & QC Fresh", temp: "0°C – 4°C", description: "Penimbangan, uji kadar air, verifikasi kesegaran, dan Tally Supplier." },
  { icon: Scale, title: "Cutting & Gramasi", temp: "10°C – 12°C", description: "Boneless, parting, dan gramasi presisi ±5 gr dengan kartu media." },
  { icon: Snowflake, title: "Air Blast Freezer (ABF 1–3)", temp: "−35°C", description: "Pembekuan cepat untuk menjaga kualitas daging dan menekan drip loss." },
  { icon: PackageCheck, title: "Ruang Packing", temp: "10°C – 12°C", description: "Pengemasan retail dan curah B2B dengan label batch dan tanggal produksi." },
  { icon: Snowflake, title: "Cold Storage (CS 1 & CS 2)", temp: "−18°C", description: "Penyimpanan bahan baku dan produk jadi dengan pelacakan stok serta QC rutin." },
];
