export interface Category {
  id: number;
  titleAr: string;
  titleEn: string;
  status: "active" | "coming-soon";
  image: string;
  actionTextAr: string;
  actionTextEn: string;
  link?: string;
}

export const categories: Category[] = [
  {
    id: 1,
    titleAr: "أجهزة الكمبيوتر والإكسسوارات",
    titleEn: "Computers & Accessories",
    status: "active",
    image:
      "https://cdn.builder.io/api/v1/assets/97b985acb5b541debf2808ced4384221/1-2a3ef5?format=webp&width=800",
    actionTextAr: "زيارة الموقع",
    actionTextEn: "Visit Website",
    link: "https://pc.neomart.space/",
  },
  {
    id: 2,
    titleAr: "ملابس",
    titleEn: "Clothing",
    status: "coming-soon",
    image:
      "https://cdn.builder.io/api/v1/assets/97b985acb5b541debf2808ced4384221/2-cc97fe?format=webp&width=800",
    actionTextAr: "قريباً",
    actionTextEn: "Coming Soon",
  },
  {
    id: 3,
    titleAr: "أحذية",
    titleEn: "Shoes",
    status: "coming-soon",
    image:
      "https://cdn.builder.io/api/v1/assets/97b985acb5b541debf2808ced4384221/3-aef686?format=webp&width=800",
    actionTextAr: "قريباً",
    actionTextEn: "Coming Soon",
  },
  {
    id: 5,
    titleAr: "ملابس مطبوعة حسب الطلب",
    titleEn: "Custom Printed Clothing",
    status: "coming-soon",
    image:
      "https://cdn.builder.io/api/v1/assets/97b985acb5b541debf2808ced4384221/5-7cab33?format=webp&width=800",
    actionTextAr: "قريباً",
    actionTextEn: "Coming Soon",
  },
  {
    id: 7,
    titleAr: "كتب",
    titleEn: "Books",
    status: "coming-soon",
    image:
      "https://cdn.builder.io/api/v1/assets/97b985acb5b541debf2808ced4384221/7-d26e9e?format=webp&width=800",
    actionTextAr: "قريباً",
    actionTextEn: "Coming Soon",
  },
  {
    id: 8,
    titleAr: "عطور",
    titleEn: "Perfumes",
    status: "coming-soon",
    image:
      "https://cdn.builder.io/api/v1/assets/97b985acb5b541debf2808ced4384221/8-1a21f1?format=webp&width=800",
    actionTextAr: "قريباً",
    actionTextEn: "Coming Soon",
  },
  {
    id: 9,
    titleAr: "كوزمتك",
    titleEn: "Cosmetics",
    status: "active",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F5a86e5af8eaf4e7b9b3e55ed882a4713%2Fde67fd759d284ad2b470e75b4e73965a?format=webp&width=800",
    actionTextAr: "زيارة الموقع",
    actionTextEn: "Visit Website",
    link: "https://beauty.neomart.space/",
  },
];
