import type { Category, Article, LangContent } from "../types";
import { ArticleListItem } from "./ArticleListItem";

interface CategoryViewProps {
  t: LangContent;
  category: Category;
  isDark: boolean;
  onArticleClick: (a: Article) => void;
}

export function CategoryView({ t, category, isDark, onArticleClick }: CategoryViewProps) {
  const articles = t.writing.filter((a) => a.category === category);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 mb-8">
        <h1
          className={`text-2xl font-bold ${isDark ? "text-white" : "text-stone-900"}`}
        >
          {category === "life" ? t.nav.life : t.nav.tech}
        </h1>
        <p
          className={`text-sm ${isDark ? "text-stone-400" : "text-stone-500"}`}
        >
          {category === "life"
            ? "Thoughts on digital nomad lifestyle and balance."
            : "Coding, architecture, and developer tools."}
        </p>
      </div>

      <div
        className={`rounded-3xl border overflow-hidden ${isDark ? "bg-[#1E1E20] border-white/5" : "bg-white border-stone-100"} shadow-sm`}
      >
        {articles.length > 0 ? (
          articles.map((article) => (
            <ArticleListItem
              key={article.id}
              article={article}
              isDark={isDark}
              onClick={() => onArticleClick(article)}
            />
          ))
        ) : (
          <div className="p-8 text-center text-stone-400 text-sm">
            No articles yet.
          </div>
        )}
      </div>
    </div>
  );
}
