import { Languages, Moon, Sun } from "lucide-react";
import type { Tab, Lang, NavContent } from "../types";

interface NavbarProps {
  activeTab: Tab;
  isDark: boolean;
  lang: Lang;
  nav: NavContent;
  onTabChange: (tab: Tab) => void;
  onLangChange: () => void;
  onThemeToggle: () => void;
  show: boolean;
}

export function Navbar({
  activeTab,
  isDark,
  lang,
  nav,
  onTabChange,
  onLangChange,
  onThemeToggle,
  show,
}: NavbarProps) {
  if (!show) return null;

  const tabs: Tab[] = ["home", "life", "tech", "works", "about"];

  return (
    <nav className="sticky top-0 z-50 px-4 py-4 sm:px-6 lg:px-8 backdrop-blur-md bg-opacity-80 dark:bg-opacity-80">
      <div className="flex items-center justify-between">
        <div
          className={`flex items-center gap-1 p-1 rounded-full ${isDark ? "bg-white/10 border border-white/5" : "bg-white/60 border border-stone-200/50"} shadow-sm backdrop-blur-md overflow-x-auto scrollbar-hide`}
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                activeTab === tab
                  ? isDark
                    ? "bg-stone-700 text-white shadow-sm"
                    : "bg-white text-stone-900 shadow-sm"
                  : isDark
                    ? "text-stone-400 hover:text-stone-200"
                    : "text-stone-500 hover:text-stone-900"
              }`}
            >
              {nav[tab]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 ml-2">
          <button
            onClick={onLangChange}
            className={`p-2 rounded-full transition-all ${isDark ? "bg-white/10 hover:bg-white/20 text-stone-300" : "bg-white/60 hover:bg-white text-stone-600"} shadow-sm`}
            aria-label="Switch Language"
          >
            <Languages size={16} />
          </button>
          <button
            onClick={onThemeToggle}
            className={`p-2 rounded-full transition-all ${isDark ? "bg-white/10 hover:bg-white/20 text-yellow-300" : "bg-white/60 hover:bg-white text-stone-600"} shadow-sm`}
            aria-label="Toggle Theme"
          >
            {isDark ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
