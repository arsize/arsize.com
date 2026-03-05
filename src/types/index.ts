import { LucideIcon } from "lucide-react";

export type Tab = "home" | "life" | "tech" | "works" | "about";
export type Lang = "zh" | "en";
export type Category = "life" | "tech";

export interface Article {
  id: number;
  title: string;
  date: string;
  category: Category;
  readTime: string;
  content: string;
}

export interface Product {
  id: number;
  name: string;
  desc: string;
  url: string;
  color: string;
  icon: LucideIcon;
  category: string;
}

export interface Social {
  name: string;
  handle: string;
  url: string;
  icon: LucideIcon;
  color: string;
}

export interface NavContent {
  home: string;
  life: string;
  tech: string;
  works: string;
  about: string;
}

export interface SectionsContent {
  products: string;
  writing: string;
  social: string;
  more: string;
}

export interface LangContent {
  role: string;
  bio: string;
  status: string[];
  nav: NavContent;
  sections: SectionsContent;
  products: Product[];
  writing: Article[];
  socials: Social[];
}

export interface Content {
  zh: LangContent;
  en: LangContent;
}
