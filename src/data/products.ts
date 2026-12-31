export type ProductCategory =
  | "Semua"
  | "Boneless"
  | "Karkas & Potong"
  | "Parting"
  | "Giling & Marinasi"
  | "Seafood & Beef";

export interface CatalogProduct {
  id: string;
  sku: string;
  name: string;
  shortName: string;
  category: Exclude<ProductCategory, "Semua">;
  gramasi: string;
  unit: "Pack" | "Kg";
  storage: "Fresh / Frozen" | "Frozen (-18°C)" | "Chilled (0–4°C)";
  image: string | null;
  highlight?: boolean;
  description: string;
  recommendedFor: string[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Semua",
  "Boneless",
  "Karkas & Potong",
  "Parting",
  "Giling & Marinasi",
  "Seafood & Beef",
];

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: "bsb-500",
    sku: "BSB-500",
    name: "Boneless Dada Ayam (BSB)",
    shortName: "BSB 250 / 500 / 1000",
    category: "Boneless",
    gramasi: "250 gr · 450–550 gr · 1.000 gr",
    unit: "Pack",
    storage: "Fresh / Frozen",
    image: "/images/products/dada-boneless.jpg",
    highlight: true,
    description:
      "Fillet dada ayam tanpa tulang dan tanpa kulit, trimming rapi dengan konsistensi gramasi ±5 gr.",
    recommendedFor: ["Modern Trade", "Restoran", "Katering Diet / MBG"],
  },
  {
    id: "bsl-500",
    sku: "BSL-500",
    name: "Boneless Paha Ayam (BSL)",
    shortName: "BSL 250 / 500 / 1000",
    category: "Boneless",
    gramasi: "250 gr · 450–550 gr · 1.000 gr",
    unit: "Pack",
    storage: "Fresh / Frozen",
    image: "/images/products/paha-boneless.jpg",
    highlight: true,
    description:
      "Daging paha tanpa tulang bertekstur juicy untuk katsu, karaage, sate, dan olahan panggangan.",
    recommendedFor: ["HoReCa", "Q-Commerce", "Central Kitchen"],
  },
  {
    id: "karkas-utuh",
    sku: "KRK-09",
    name: "Ayam Broiler Utuh (Karkas 08–10)",
    shortName: "Karkas 08-09 / 09-10",
    category: "Karkas & Potong",
    gramasi: "800–900 gr · 900–1.000 gr",
    unit: "Pack",
    storage: "Fresh / Frozen",
    image: "/images/products/ayam-utuh.jpg",
    highlight: true,
    description:
      "Karkas ayam broiler bersih tanpa kepala dan ceker, grading bobot ketat untuk kebutuhan roasting & rumah makan.",
    recommendedFor: ["Restoran", "Katering", "Distributor"],
  },
  {
    id: "ayam-potong",
    sku: "APT-08",
    name: "Ayam Broiler Potong 8 & Potong 10",
    shortName: "Potong 8 / Potong 10",
    category: "Karkas & Potong",
    gramasi: "450–550 gr · 900–1.000 gr",
    unit: "Pack",
    storage: "Fresh / Frozen",
    image: "/images/products/ayam-potong.jpg",
    highlight: true,
    description:
      "Potongan presisi 8 atau 10 bagian seragam untuk operasional dapur cepat tanpa proses pemotongan ulang.",
    recommendedFor: ["Ayam Goreng", "Katering Industri", "Retail"],
  },
  {
    id: "middle-wing",
    sku: "MDW-500",
    name: "Sayap Tengah (Middle Wing)",
    shortName: "Middle Wing",
    category: "Parting",
    gramasi: "450–550 gr",
    unit: "Pack",
    storage: "Frozen (-18°C)",
    image: "/images/products/middle-wing.jpg",
    highlight: true,
    description:
      "Bagian tengah sayap pilihan berpotongan rapi, siap marinasi dan goreng untuk menu chicken wings.",
    recommendedFor: ["Cafe & Resto", "Franchise F&B", "Modern Trade"],
  },
  {
    id: "wingstick",
    sku: "WST-500",
    name: "Wingstick & Tulip Ayam",
    shortName: "Wingstick / Tulip",
    category: "Parting",
    gramasi: "450–550 gr",
    unit: "Pack",
    storage: "Frozen (-18°C)",
    image: "/images/products/wingstick.jpg",
    description:
      "Pangkal sayap bersih berkualitas premium, tersedia juga potongan tulip siap olah untuk banquet & hotel.",
    recommendedFor: ["Hotel", "Cafe", "Retail"],
  },
  {
    id: "sayap-utuh",
    sku: "SYP-500",
    name: "Sayap Ayam Utuh",
    shortName: "Sayap Utuh",
    category: "Parting",
    gramasi: "450–550 gr",
    unit: "Pack",
    storage: "Fresh / Frozen",
    image: "/images/products/sayap-utuh.jpg",
    description:
      "Sayap ayam utuh higienis hasil sortasi ukuran seragam dengan pembekuan cepat ABF.",
    recommendedFor: ["Rumah Makan", "Retail", "Grosir"],
  },
  {
    id: "paha-utuh",
    sku: "PHU-500",
    name: "Paha Ayam Utuh & Paha Atas",
    shortName: "Paha Utuh / Paha Atas",
    category: "Parting",
    gramasi: "450–550 gr",
    unit: "Pack",
    storage: "Fresh / Frozen",
    image: "/images/products/paha-utuh.jpg",
    description:
      "Potongan paha utuh dan paha atas segar/beku dengan standar potongan bersih dan kadar air terkontrol.",
    recommendedFor: ["HoReCa", "Katering", "Retail"],
  },
  {
    id: "ceker-tatul",
    sku: "CKR-250",
    name: "Ceker Tanpa Tulang",
    shortName: "Ceker Tatul",
    category: "Parting",
    gramasi: "240–250 gr",
    unit: "Pack",
    storage: "Frozen (-18°C)",
    image: "/images/products/ceker-tanpa-tulang.jpg",
    description:
      "Ceker ayam kupas bersih tanpa tulang, higienis dan siap olah untuk seblak, dimsum, dan hidangan Asia.",
    recommendedFor: ["Resto Nusantara", "Dimsum", "Modern Trade"],
  },
  {
    id: "kulit-tulang",
    sku: "KLT-500",
    name: "Kulit Ayam & Tulang Punggung",
    shortName: "Kulit / Tulang Punggung",
    category: "Parting",
    gramasi: "500 gr · 1.000 gr",
    unit: "Pack",
    storage: "Frozen (-18°C)",
    image: "/images/products/kulit-ayam.jpg",
    description:
      "Kulit ayam bersih untuk crispy skin/yakitori serta tulang punggung potong 8 untuk kaldu restoran.",
    recommendedFor: ["Kedai Ramen", "UMKM Kuliner", "Central Kitchen"],
  },
  {
    id: "daging-giling",
    sku: "DGL-500",
    name: "Daging & Paha Ayam Giling",
    shortName: "Giling 250 / 500 / 1000",
    category: "Giling & Marinasi",
    gramasi: "250 gr · 500 gr · 1.000 gr",
    unit: "Pack",
    storage: "Frozen (-18°C)",
    image: "/images/products/daging-giling.png",
    highlight: true,
    description:
      "Daging dada atau paha giling dingin tanpa bahan tambahan, ideal untuk bakso, nugget, dimsum, dan isian.",
    recommendedFor: ["Pabrik Olahan", "Dimsum", "Retail"],
  },
  {
    id: "saikoro-slice",
    sku: "SKR-500",
    name: "Chicken Saikoro & Dada Slice",
    shortName: "Saikoro / Dada Slice",
    category: "Giling & Marinasi",
    gramasi: "250 gr · 450–550 gr",
    unit: "Pack",
    storage: "Frozen (-18°C)",
    image: "/images/products/chicken-saikoro.jpg",
    description:
      "Potongan dadu saikoro dan irisan tipis dada slice seragam untuk rice bowl, grill, dan shabu-shabu.",
    recommendedFor: ["Japanese Resto", "Cloud Kitchen", "Modern Trade"],
  },
  {
    id: "teriyaki-sate",
    sku: "TRY-250",
    name: "Chicken Teriyaki & Potongan Sate",
    shortName: "Teriyaki / Sate Ayam",
    category: "Giling & Marinasi",
    gramasi: "250 gr · 450–550 gr",
    unit: "Pack",
    storage: "Frozen (-18°C)",
    image: "/images/products/chicken-teriyaki.png",
    description:
      "Potongan siap masak dan olahan marinasi teriyaki yang mempercepat persiapan dapur bervolume tinggi.",
    recommendedFor: ["Katering", "Rice Bowl", "Alfar Foodmart"],
  },
  {
    id: "seafood-beef",
    sku: "SFD-500",
    name: "Lini Pendukung Seafood & Beef",
    shortName: "Cumi · Udang · Dori · Beef Slice",
    category: "Seafood & Beef",
    gramasi: "500 gr · 1.000 gr",
    unit: "Pack",
    storage: "Frozen (-18°C)",
    image: null,
    description:
      "Melengkapi suplai protein klien B2B: Cumi Tube/Ring/Flower, Udang Vaname, Dori Fillet, Beef Slice, Shortplate, dan Rendang.",
    recommendedFor: ["Hotel & Resto", "Katering", "Modern Trade"],
  },
];
