import { Layout, Plane, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import type { Tab, Lang, Article } from "./types";
import { content } from "./data/content";
import {
  HomeView,
  WorksView,
  CategoryView,
  ArticleDetailView,
  AboutView,
  Navbar,
} from "./components";

export default function App() {
  const [lang, setLang] = useState<Lang>("zh");
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [isDark, setIsDark] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const t = content[lang];

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    setSelectedArticle(null);
  };

  const products = [
    {
      id: 1,
      name: "FocusFlow",
      desc: lang === "zh" ? "极简主义番茄钟" : "Minimalist Pomodoro",
      url: "#",
      color: "from-orange-400 to-red-500",
      icon: Zap,
      category: lang === "zh" ? "效率工具" : "Productivity",
    },
    {
      id: 2,
      name: "TypeCraft",
      desc: lang === "zh" ? "沉浸式写作工具" : "Immersive Writing Tool",
      url: "#",
      color: "from-blue-400 to-indigo-500",
      icon: Layout,
      category: lang === "zh" ? "生产力" : "Writing",
    },
    {
      id: 3,
      name: "NomadList Lite",
      desc: lang === "zh" ? "游民生活指南" : "Nomad City Guide",
      url: "#",
      color: "from-emerald-400 to-teal-500",
      icon: Plane,
      category: lang === "zh" ? "生活方式" : "Lifestyle",
    },
  ];

  const tWithProducts = {
    ...t,
    products,
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 page-grid ${isDark ? "bg-[#121212] text-stone-200" : "bg-[#F2F1EF] text-stone-800"} font-sans selection:bg-stone-200 dark:selection:bg-stone-800`}
    >
      <div className="max-w-[640px] mx-auto min-h-screen flex flex-col">
        <Navbar
          activeTab={activeTab}
          isDark={isDark}
          lang={lang}
          nav={t.nav}
          onTabChange={handleTabChange}
          onLangChange={() => setLang((l) => (l === "zh" ? "en" : "zh"))}
          onThemeToggle={() => setIsDark(!isDark)}
          show={!selectedArticle}
        />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 space-y-8">
          <AnimatePresence mode="wait">
            {selectedArticle ? (
              <ArticleDetailView
                article={selectedArticle}
                isDark={isDark}
                onBack={() => setSelectedArticle(null)}
              />
            ) : (
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {activeTab === "home" && (
                  <HomeView
                    t={tWithProducts}
                    isDark={isDark}
                    onNavigate={handleTabChange}
                    onArticleClick={setSelectedArticle}
                  />
                )}
                {activeTab === "works" && (
                  <WorksView t={tWithProducts} isDark={isDark} />
                )}
                {activeTab === "life" && (
                  <CategoryView
                    t={t}
                    category="life"
                    isDark={isDark}
                    onArticleClick={setSelectedArticle}
                  />
                )}
                {activeTab === "tech" && (
                  <CategoryView
                    t={t}
                    category="tech"
                    isDark={isDark}
                    onArticleClick={setSelectedArticle}
                  />
                )}
                {activeTab === "about" && (
                  <AboutView t={t} isDark={isDark} />
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {!selectedArticle && (
          <footer className="py-8 text-center">
            <p
              className={`text-xs ${isDark ? "text-stone-600" : "text-stone-400"} font-medium`}
            >
              © 2026 Arsize.
            </p>
          </footer>
        )}
      </div>
    </div>
  );
}
