export const siteConfig = {
  brandName: "Alfar Butcher",
  legalName: "PT Alfar Butcher Indonesia", // Placeholder — sesuaikan nama badan hukum resmi
  domain: "alfar.id",
  tagline: "Manufaktur Pengolahan & Pemotongan Daging Ayam Presisi",
  locationShort: "Soreang, Kabupaten Bandung",
  addressFull:
    "Kawasan Industri & Pengolahan Pangan Soreang, Kabupaten Bandung, Jawa Barat 40911", // Placeholder alamat jalan lengkap
  googleMapsUrl:
    "https://maps.google.com/?q=Soreang,Kabupaten+Bandung,Jawa+Barat",
  whatsappNumber: "6281200000000", // Placeholder — ganti dengan nomor WA Sales B2B resmi
  whatsappDisplay: "+62 812-0000-0000", // Placeholder
  email: "info@alfar.id",
  salesEmail: "b2b@alfar.id",
  operatingHours: "Senin – Sabtu · 06.00 – 17.00 WIB (Pengiriman Cold Chain 24 Jam)",
  plant3dUrl: "https://alfar-layout3-d.vercel.app/",
  foodmart: {
    name: "Alfar Foodmart",
    description:
      "Kanal ritel harian & frozen food resmi untuk kebutuhan rumah tangga dan belanja eceran sekitar Bandung Raya.",
    linktreeUrl: "https://linktr.ee/alfarfoodmart", // Placeholder — sesuaikan tautan Linktree resmi Alfar Foodmart
  },
  erpUrl: "https://erp.alfar.id",
  stats: {
    dailyCapacity: "12+ Ton", // Placeholder kapasitas olah harian
    activeSkus: "60+ SKU",
    gramasiTolerance: "±5 gr",
    coldStorageTemp: "-18°C",
    abfTemp: "-35°C",
  },
  certifications: [
    {
      code: "HALAL",
      title: "Sertifikasi Halal MUI / BPJPH",
      detail: "Proses penyembelihan & pemotongan terverifikasi halal (Placeholder No. Sertifikat).",
    },
    {
      code: "NKV",
      title: "Standar Higiene & Sanitasi (NKV)",
      detail: "Pengendalian suhu, air bersih, dan sanitasi ruang potong berkala.",
    },
    {
      code: "ERP",
      title: "Traceability Batch Real-Time",
      detail: "Setiap wadah & SPK terekam dari Tally Fresh, Gramasi, ABF, hingga Cold Storage.",
    },
  ],
};

export function buildWhatsappUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
