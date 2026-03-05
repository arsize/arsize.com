import { ChevronRight } from "lucide-react";
import type { Tab, Article, LangContent } from "../types";
import { Section } from "./Section";
import { ProductCard } from "./ProductCard";
import { ArticleListItem } from "./ArticleListItem";

interface HomeViewProps {
  t: LangContent;
  isDark: boolean;
  onNavigate: (tab: Tab) => void;
  onArticleClick: (a: Article) => void;
}

export function HomeView({ t, isDark, onNavigate, onArticleClick }: HomeViewProps) {
  const lifeArticles = t.writing
    .filter((a) => a.category === "life")
    .slice(0, 2);
  const techArticles = t.writing
    .filter((a) => a.category === "tech")
    .slice(0, 2);

  return (
    <div className="space-y-6">
      <div
        className={`rounded-3xl p-8 border ${isDark ? "bg-[#1E1E20] border-white/5" : "bg-white border-stone-100"} shadow-sm transition-colors`}
      >
        <div className="flex items-start justify-between mb-6">
          <div
            className={`w-20 h-20 rounded-2xl overflow-hidden border-4 ${isDark ? "border-[#2A2A2D]" : "border-white"} shadow-sm`}
          >
            <img
              src="/avatar.jpeg"
              alt="Avatar"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-wrap gap-2 max-w-[60%] justify-end">
            {t.status.map((tech) => (
              <span
                key={tech}
                className={`px-2 py-1 rounded-md text-[10px] font-medium border ${isDark ? "bg-white/5 border-white/10 text-stone-400" : "bg-stone-100 border-stone-200 text-stone-600"}`}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <h1
          className={`text-3xl font-bold tracking-tight mb-2 ${isDark ? "text-white" : "text-stone-900"}`}
        >
          Arsize.
        </h1>
        <p
          className={`font-medium mb-4 ${isDark ? "text-stone-400" : "text-stone-500"}`}
        >
          {t.role}
        </p>
        <p
          className={`leading-relaxed text-sm max-w-md ${isDark ? "text-stone-400" : "text-stone-600"}`}
        >
          {t.bio}
        </p>
      </div>

      <Section
        title={t.sections.products}
        isDark={isDark}
        action={
          <button
            onClick={() => onNavigate("works")}
            className={`flex items-center gap-1 text-xs font-medium transition-colors ${isDark ? "text-stone-500 hover:text-stone-300" : "text-stone-400 hover:text-stone-600"}`}
          >
            {t.sections.more} <ChevronRight size={12} />
          </button>
        }
      >
        <div className="grid gap-3">
          {t.products.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} isDark={isDark} />
          ))}
        </div>
      </Section>

      <Section
        title={t.nav.life}
        isDark={isDark}
        action={
          <button
            onClick={() => onNavigate("life")}
            className={`flex items-center gap-1 text-xs font-medium transition-colors ${isDark ? "text-stone-500 hover:text-stone-300" : "text-stone-400 hover:text-stone-600"}`}
          >
            {t.sections.more} <ChevronRight size={12} />
          </button>
        }
      >
        <div
          className={`rounded-3xl border overflow-hidden ${isDark ? "bg-[#1E1E20] border-white/5" : "bg-white border-stone-100"} shadow-sm`}
        >
          {lifeArticles.map((article) => (
            <ArticleListItem
              key={article.id}
              article={article}
              isDark={isDark}
              onClick={() => onArticleClick(article)}
            />
          ))}
        </div>
      </Section>

      <Section
        title={t.nav.tech}
        isDark={isDark}
        action={
          <button
            onClick={() => onNavigate("tech")}
            className={`flex items-center gap-1 text-xs font-medium transition-colors ${isDark ? "text-stone-500 hover:text-stone-300" : "text-stone-400 hover:text-stone-600"}`}
          >
            {t.sections.more} <ChevronRight size={12} />
          </button>
        }
      >
        <div
          className={`rounded-3xl border overflow-hidden ${isDark ? "bg-[#1E1E20] border-white/5" : "bg-white border-stone-100"} shadow-sm`}
        >
          {techArticles.map((article) => (
            <ArticleListItem
              key={article.id}
              article={article}
              isDark={isDark}
              onClick={() => onArticleClick(article)}
            />
          ))}
        </div>
      </Section>

      <Section title={t.sections.social} isDark={isDark}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {t.socials.map((social, i) => {
            const Icon = social.icon;
            return (
              <a
                key={i}
                href={social.url}
                className={`flex flex-col items-center justify-center gap-3 p-4 rounded-2xl border shadow-sm transition-all duration-300 group hover:-translate-y-0.5 ${isDark ? "bg-[#1E1E20] border-white/5 hover:bg-white/5" : "bg-white border-stone-100 hover:shadow-md"}`}
              >
                <div
                  className={`w-10 h-10 rounded-full ${social.color} flex items-center justify-center text-white shadow-sm group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon size={20} strokeWidth={2} />
                </div>
                <span
                  className={`text-xs font-medium ${isDark ? "text-stone-400 group-hover:text-stone-200" : "text-stone-600 group-hover:text-stone-900"}`}
                >
                  {social.name}
                </span>
              </a>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
