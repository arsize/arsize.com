import { ArrowUpRight } from "lucide-react";
import type { LangContent, Product } from "../types";

interface WorksViewProps {
  t: LangContent;
  isDark: boolean;
}

export function WorksView({ t, isDark }: WorksViewProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 mb-8">
        <h1
          className={`text-2xl font-bold ${isDark ? "text-white" : "text-stone-900"}`}
        >
          {t.nav.works}
        </h1>
        <p
          className={`text-sm ${isDark ? "text-stone-400" : "text-stone-500"}`}
        >
          A collection of products and experiments.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {t.products.map((product) => {
          const Icon = product.icon;
          return (
            <div
              key={product.id}
              className={`group flex flex-col p-5 rounded-3xl border transition-all duration-300 hover:-translate-y-1 ${isDark ? "bg-[#1E1E20] border-white/5 hover:border-white/10" : "bg-white border-stone-100 hover:shadow-lg"}`}
            >
              <div className="flex justify-between items-start mb-4">
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${product.color} flex items-center justify-center text-white shadow-sm`}
                >
                  {Icon ? <Icon size={24} strokeWidth={2} /> : null}
                </div>
                <a
                  href={product.url}
                  className={`p-2 rounded-full transition-colors ${isDark ? "bg-white/5 hover:bg-white/10 text-stone-400" : "bg-stone-50 hover:bg-stone-100 text-stone-400"}`}
                >
                  <ArrowUpRight size={16} />
                </a>
              </div>

              <h3
                className={`font-bold text-lg mb-1 ${isDark ? "text-stone-200" : "text-stone-900"}`}
              >
                {product.name}
              </h3>
              <p
                className={`text-sm mb-4 flex-1 ${isDark ? "text-stone-500" : "text-stone-500"}`}
              >
                {product.desc}
              </p>

              <div className="flex items-center gap-2 mt-auto">
                <span
                  className={`text-[10px] uppercase tracking-wider font-medium px-2 py-1 rounded-md ${isDark ? "bg-white/5 text-stone-400" : "bg-stone-100 text-stone-500"}`}
                >
                  {product.category}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
