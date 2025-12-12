import { Category } from "../types/categories";
import { playSound } from "@/lib/audio";
import type { MouseEvent } from "react";

interface CategoryCardProps {
  category: Category;
}

const CategoryCard = ({ category }: CategoryCardProps) => {
  const isActive = category.status === "active";

  const handleButtonClick = (e: MouseEvent) => {
    e.stopPropagation();
    if (!isActive) return;
    if (category.id === 1) {
      playSound("click", { volume: 1, interrupt: true });
    }
    if (category.link) {
      window.open(category.link, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div
      className={`
        relative max-w-[340px] h-[430px] w-full mx-auto
        overflow-hidden rounded-3xl
        transition-all duration-500 ease-out
        group
        ${
          isActive
            ? "hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-200/40"
            : ""
        }
      `}
      style={{
        background: "rgba(255, 255, 255, 0.7)",
        backdropFilter: "blur(10px)",
        border: "1.5px solid rgba(122, 95, 255, 0.3)",
        boxShadow: isActive
          ? "0 0 25px rgba(120, 0, 255, 0.25)"
          : "0 8px 32px rgba(122, 95, 255, 0.08)",
        opacity: isActive ? 1 : 0.55,
        filter: isActive ? "none" : "grayscale(0.7)",
        transform: isActive ? "scale(1.02)" : "scale(0.85)"
      }}
    >
      {/* Soft border glow on hover */}
      {isActive && (
        <div 
          className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: "radial-gradient(circle at center, rgba(122, 95, 255, 0.2) 0%, transparent 70%)",
          }}
        />
      )}

      {/* Image container */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={category.image}
          alt={category.titleAr}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "/placeholder.svg";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      {/* Bottom gradient overlay */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{
          background: "linear-gradient(to top, rgba(122, 95, 255, 0.08), transparent)"
        }}
      />

      {/* Content */}
      <div className="relative p-6 h-[166px] flex flex-col justify-between">
        {/* Title */}
        <div className="mb-4">
          <h3 className="font-cairo text-lg font-semibold text-right leading-relaxed" style={{ color: "#4a3f7a" }}>
            {category.titleAr}
          </h3>
        </div>

        {/* Action button */}
        <button
          className={`
            w-full py-2.5 px-4 rounded-full font-semibold text-sm
            transition-all duration-300 border
            transform min-h-[44px] font-cairo
            ${
              isActive
                ? "bg-gradient-to-r from-purple-500 to-blue-400 text-white border-purple-300 hover:shadow-lg hover:shadow-purple-300/40 hover:scale-105"
                : "bg-gradient-to-r from-gray-200 to-gray-100 text-gray-500 border-gray-300 cursor-not-allowed"
            }
          `}
          disabled={!isActive}
          onClick={handleButtonClick}
        >
          {category.actionTextAr}
        </button>
      </div>

      {/* Status badge for active cards */}
      {isActive && (
        <div className="absolute top-4 right-4 bg-gradient-to-r from-purple-400 to-blue-300 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
          متاح
        </div>
      )}

      {/* Coming soon badge for inactive cards */}
      {!isActive && (
        <div className="absolute top-4 right-4 bg-gradient-to-r from-gray-400 to-gray-300 text-gray-700 text-xs font-bold px-3 py-1 rounded-full shadow-md">
          قريباً
        </div>
      )}
    </div>
  );
};

export default CategoryCard;
