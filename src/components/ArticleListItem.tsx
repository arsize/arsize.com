import type { Article } from "../types";

interface ArticleListItemProps {
  article: Article;
  isDark: boolean;
  onClick: () => void;
}

export function ArticleListItem({ article, isDark, onClick }: ArticleListItemProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between p-5 transition-colors border-b last:border-0 group text-left ${isDark ? "border-white/5 hover:bg-white/5" : "border-stone-50 hover:bg-stone-50"}`}
    >
      <div className="flex items-center gap-3 min-w-0 pr-4">
        <span
          className={`flex-shrink-0 w-1.5 h-1.5 rounded-full ${
            article.category === "tech" ? "bg-blue-400" : "bg-green-400"
          }`}
        />
        <span
          className={`text-sm font-medium truncate ${isDark ? "text-stone-300 group-hover:text-white" : "text-stone-700 group-hover:text-stone-900"}`}
        >
          {article.title}
        </span>
      </div>
      <span
        className={`text-xs font-mono shrink-0 ${isDark ? "text-stone-600" : "text-stone-400"}`}
      >
        {article.date}
      </span>
    </button>
  );
}
