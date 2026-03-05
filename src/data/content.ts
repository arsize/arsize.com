import { Github, Globe, Mail, Twitter } from "lucide-react";
import type { Content } from "../types";

export const content: Content = {
  zh: {
    role: "",
    bio: "读一些无用的书，做一些无用的事，花一些无用的时间",
    status: ["TypeScript", "React", "Swift", "Node.js"],
    nav: {
      home: "首页",
      life: "生活",
      tech: "技术",
      works: "作品",
      about: "关于",
    },
    sections: {
      products: "精选产品",
      writing: "近期动态",
      social: "关注我",
      more: "更多",
    },
    products: [
      {
        id: 1,
        name: "FocusFlow",
        desc: "极简主义番茄钟",
        url: "#",
        color: "from-orange-400 to-red-500",
        icon: null as unknown as never,
        category: "效率工具",
      },
      {
        id: 2,
        name: "TypeCraft",
        desc: "沉浸式写作工具",
        url: "#",
        color: "from-blue-400 to-indigo-500",
        icon: null as unknown as never,
        category: "生产力",
      },
      {
        id: 3,
        name: "NomadList Lite",
        desc: "游民生活指南",
        url: "#",
        color: "from-emerald-400 to-teal-500",
        icon: null as unknown as never,
        category: "生活方式",
      },
    ],
    writing: [
      {
        id: 1,
        title: "独立开发的第 100 天：收入与自由",
        date: "3月15日",
        category: "life",
        readTime: "5 min",
        content:
          "这是关于独立开发旅程的第100天记录。在这段时间里，我学到了很多关于产品构建、市场营销以及如何保持心理健康的知识。\n\n## 收入情况\n\n目前的MRR已经达到了...",
      },
      {
        id: 2,
        title: "Next.js 14 服务端组件实践指南",
        date: "2月01日",
        category: "tech",
        readTime: "8 min",
        content:
          "Next.js 14 带来了革命性的服务端组件（RSC）。本文将深入探讨如何在实际项目中利用 RSC 提升性能。\n\n## 什么是 RSC？\n\nReact Server Components 允许我们在服务器端渲染组件...",
      },
      {
        id: 3,
        title: "武汉数字游民生存指南",
        date: "1月20日",
        category: "life",
        readTime: "6 min",
        content:
          "作为一名数字游民，武汉给了我很多惊喜。这里有充满活力的咖啡馆文化，低廉的生活成本，以及...",
      },
      {
        id: 4,
        title: "使用 Tailwind CSS 构建微交互",
        date: "1月10日",
        category: "tech",
        readTime: "4 min",
        content:
          "微交互是提升用户体验的关键。通过 Tailwind CSS，我们可以轻松实现复杂的动画效果...",
      },
    ],
    socials: [
      {
        name: "Twitter",
        handle: "@arsize_indie",
        url: "#",
        icon: Twitter,
        color: "bg-sky-500",
      },
      {
        name: "GitHub",
        handle: "@arsizecode",
        url: "#",
        icon: Github,
        color: "bg-gray-800",
      },
      {
        name: "Email",
        handle: "hi@arsize.com",
        url: "mailto:hi@arsize.com",
        icon: Mail,
        color: "bg-purple-500",
      },
      {
        name: "Blog",
        handle: "arsize.dev",
        url: "#",
        icon: Globe,
        color: "bg-orange-500",
      },
    ],
  },
  en: {
    role: "Indie Dev & Digital Nomad",
    bio: "Building small, beautiful web products. Currently living in Wuhan, exploring the balance of code & life.",
    status: ["TypeScript", "React", "Swift", "Node.js"],
    nav: {
      home: "Home",
      life: "Life",
      tech: "Tech",
      works: "Works",
      about: "About",
    },
    sections: {
      products: "Selected Work",
      writing: "Latest Updates",
      social: "Connect",
      more: "More",
    },
    products: [
      {
        id: 1,
        name: "FocusFlow",
        desc: "Minimalist Pomodoro",
        url: "#",
        color: "from-orange-400 to-red-500",
        icon: null as unknown as never,
        category: "Productivity",
      },
      {
        id: 2,
        name: "TypeCraft",
        desc: "Immersive Writing Tool",
        url: "#",
        color: "from-blue-400 to-indigo-500",
        icon: null as unknown as never,
        category: "Writing",
      },
      {
        id: 3,
        name: "NomadList Lite",
        desc: "Nomad City Guide",
        url: "#",
        color: "from-emerald-400 to-teal-500",
        icon: null as unknown as never,
        category: "Lifestyle",
      },
    ],
    writing: [
      {
        id: 1,
        title: "100 Days of Indie Hacking: Revenue & Freedom",
        date: "Mar 15",
        category: "life",
        readTime: "5 min",
        content:
          "This is a record of my 100th day of indie hacking. During this time, I've learned a lot about product building, marketing, and maintaining mental health...",
      },
      {
        id: 2,
        title: "Next.js 14 Server Components Guide",
        date: "Feb 01",
        category: "tech",
        readTime: "8 min",
        content:
          "Next.js 14 brings revolutionary Server Components (RSC). This article dives deep into using RSC in production...",
      },
      {
        id: 3,
        title: "Wuhan Survival Guide for Nomads",
        date: "Jan 20",
        category: "life",
        readTime: "6 min",
        content:
          "As a digital nomad, Wuhan has surprised me. The coffee culture here is vibrant...",
      },
      {
        id: 4,
        title: "Building Micro-interactions with Tailwind",
        date: "Jan 10",
        category: "tech",
        readTime: "4 min",
        content:
          "Micro-interactions are key to UX. With Tailwind CSS, we can easily build complex animations...",
      },
    ],
    socials: [
      {
        name: "Twitter",
        handle: "@arsize_indie",
        url: "#",
        icon: Twitter,
        color: "bg-sky-500",
      },
      {
        name: "GitHub",
        handle: "@arsizecode",
        url: "#",
        icon: Github,
        color: "bg-gray-800",
      },
      {
        name: "Email",
        handle: "hi@arsize.com",
        url: "mailto:hi@arsize.com",
        icon: Mail,
        color: "bg-purple-500",
      },
      {
        name: "Blog",
        handle: "arsize.dev",
        url: "#",
        icon: Globe,
        color: "bg-orange-500",
      },
    ],
  },
};
