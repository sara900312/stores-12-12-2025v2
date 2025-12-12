import AnimatedLogo from "../components/AnimatedLogo";
import CategoryCard from "../components/CategoryCard";
import { categories } from "../types/categories";
import { useEffect } from "react";
import { preloadSounds } from "@/lib/audio";

const Index = () => {
  useEffect(() => {
    preloadSounds(["click"]);
  }, []);

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Subtle cosmic background - hero section only */}
      <div className="absolute top-0 left-0 right-0 h-screen pointer-events-none opacity-40">
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 80% 80% at 50% 0%, rgba(122, 95, 255, 0.15) 0%, rgba(147, 112, 219, 0.05) 25%, transparent 70%)",
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen">
        {/* Header Section */}
        <header className="pt-16 pb-8">
          <div className="container mx-auto px-4">
            <AnimatedLogo />
          </div>
        </header>

        {/* Categories Section */}
        <main className="pb-20">
          <div className="container mx-auto px-4">
            {/* Section Title */}
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-cairo" style={{ color: "#4a3f7a" }}>
                اكتشف عالم التسوق الرقمي
              </h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed font-tajawal">
                انضم إلى رحلة استكشاف فضاء التجارة الإلكترونية مع NEOMART - حيث
                التكنولوجيا تلتقي بالأناقة
              </p>
            </div>

            {/* Categories Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8 mb-20">
              {categories.sort((a, b) => (b.status === "active" ? 1 : -1)).map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>

            {/* Stats Section */}
            <div className="mt-20 text-center">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                <div
                  className="rounded-3xl p-8 border transition-all duration-300 hover:shadow-lg"
                  style={{
                    background: "rgba(255, 255, 255, 0.5)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(122, 95, 255, 0.15)",
                    boxShadow: "0 8px 32px rgba(122, 95, 255, 0.06)"
                  }}
                >
                  <div className="text-4xl font-bold mb-3 font-cairo" style={{ color: "#7A5FFF" }}>
                    7
                  </div>
                  <div className="text-gray-600 font-tajawal">فئات المنتجات</div>
                </div>
                <div
                  className="rounded-3xl p-8 border transition-all duration-300 hover:shadow-lg"
                  style={{
                    background: "rgba(255, 255, 255, 0.5)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(122, 95, 255, 0.15)",
                    boxShadow: "0 8px 32px rgba(122, 95, 255, 0.06)"
                  }}
                >
                  <div className="text-4xl font-bold mb-3 font-cairo" style={{ color: "#7A5FFF" }}>1</div>
                  <div className="text-gray-600 font-tajawal">متجر متاح حالياً</div>
                </div>
                <div
                  className="rounded-3xl p-8 border transition-all duration-300 hover:shadow-lg"
                  style={{
                    background: "rgba(255, 255, 255, 0.5)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(122, 95, 255, 0.15)",
                    boxShadow: "0 8px 32px rgba(122, 95, 255, 0.06)"
                  }}
                >
                  <div className="text-4xl font-bold mb-3 font-cairo" style={{ color: "#7A5FFF" }}>5</div>
                  <div className="text-gray-600 font-tajawal">متاجر قادمة قريباً</div>
                </div>
              </div>
            </div>

            {/* Coming Soon Notice */}
            <div className="mt-20 text-center">
              <div
                className="rounded-3xl p-10 border max-w-2xl mx-auto transition-all duration-300 hover:shadow-lg"
                style={{
                  background: "linear-gradient(135deg, rgba(255, 255, 255, 0.6) 0%, rgba(230, 230, 250, 0.4) 100%)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(122, 95, 255, 0.2)",
                  boxShadow: "0 8px 32px rgba(122, 95, 255, 0.08)"
                }}
              >
                <div className="flex items-center justify-center mb-4">
                  <div className="animate-pulse text-4xl">✨</div>
                </div>
                <h3 className="text-2xl font-bold mb-4 font-cairo" style={{ color: "#4a3f7a" }}>
                  المزيد قادم قريباً
                </h3>
                <p className="text-gray-600 leading-relaxed font-tajawal">
                  نحن نعمل بجهد لإطلاق المزيد من المتاجر والفئات. ترقبوا إضافة
                  ملابس، أحذية، أجهزة منزلية، عطور، مستحضرات تجميل والمزيد!
                </p>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="py-10 border-t" style={{ borderColor: "rgba(122, 95, 255, 0.1)" }}>
          <div className="container mx-auto px-4 text-center">
            <p className="text-gray-500 font-tajawal">
              NEOMART 2025 © جميع الحقوق محفوظة.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
