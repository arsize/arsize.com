import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { motion } from "motion/react";
import type { Article } from "../types";

interface ArticleDetailViewProps {
  article: Article;
  isDark: boolean;
  onBack: () => void;
}

export function ArticleDetailView({ article, isDark, onBack }: ArticleDetailViewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="space-y-8"
    >
      <button
        onClick={onBack}
        className={`flex items-center gap-2 text-sm font-medium transition-colors ${isDark ? "text-stone-400 hover:text-white" : "text-stone-500 hover:text-stone-900"}`}
      >
        <ArrowLeft size={16} />
        Back
      </button>

      <article
        className={`rounded-3xl p-6 sm:p-10 border ${isDark ? "bg-[#1E1E20] border-white/5" : "bg-white border-stone-100"} shadow-sm`}
      >
        <header className="mb-8 space-y-4">
          <div className="flex items-center gap-3 text-xs font-medium">
            <span
              className={`px-2 py-1 rounded-md uppercase tracking-wider ${
                article.category === "tech"
                  ? isDark
                    ? "bg-blue-900/30 text-blue-300"
                    : "bg-blue-50 text-blue-600"
                  : isDark
                    ? "bg-green-900/30 text-green-300"
                    : "bg-green-50 text-green-600"
              }`}
            >
              {article.category}
            </span>
            <span
              className={`flex items-center gap-1 ${isDark ? "text-stone-500" : "text-stone-400"}`}
            >
              <Calendar size={12} /> {article.date}
            </span>
            <span
              className={`flex items-center gap-1 ${isDark ? "text-stone-500" : "text-stone-400"}`}
            >
              <Clock size={12} /> {article.readTime}
            </span>
          </div>
          <h1
            className={`text-2xl sm:text-3xl font-bold leading-tight ${isDark ? "text-white" : "text-stone-900"}`}
          >
            {article.title}
          </h1>
        </header>

        <div
          className={`prose prose-stone ${isDark ? "prose-invert" : ""} max-w-none`}
        >
          {article.content.split("\n").map((paragraph, i) => (
            <p
              key={i}
              className={`mb-4 leading-relaxed ${isDark ? "text-stone-300" : "text-stone-600"}`}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </motion.div>
  );
}
