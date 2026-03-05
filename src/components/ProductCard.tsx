import { ChevronRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    desc: string;
    url: string;
    color: string;
    icon: LucideIcon;
    category: string;
  };
  isDark: boolean;
}

export function ProductCard({ product, isDark }: ProductCardProps) {
  const Icon = product.icon;
  
  return (
    <a
      href={product.url}
      className={`group flex items-center gap-4 p-4 rounded-2xl border shadow-sm transition-all duration-300 hover:-translate-y-0.5 ${isDark ? "bg-[#1E1E20] border-white/5 hover:bg-white/5" : "bg-white border-stone-100 hover:shadow-md"}`}
    >
      <div
        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${product.color} flex items-center justify-center text-white shadow-sm shrink-0`}
      >
        {Icon ? <Icon size={24} strokeWidth={2} /> : null}
      </div>
      <div className="flex-1 min-w-0">
        <h3
          className={`font-semibold ${isDark ? "text-stone-200 group-hover:text-white" : "text-stone-900 group-hover:text-black"}`}
        >
          {product.name}
        </h3>
        <p
          className={`text-sm truncate ${isDark ? "text-stone-500" : "text-stone-500"}`}
        >
          {product.desc}
        </p>
      </div>
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isDark ? "bg-white/5 text-stone-500 group-hover:bg-white/10 group-hover:text-stone-300" : "bg-stone-50 text-stone-400 group-hover:bg-stone-100 group-hover:text-stone-600"}`}
      >
        <ChevronRight size={16} />
      </div>
    </a>
  );
}
