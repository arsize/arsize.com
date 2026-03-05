import type { LangContent } from "../types";

interface AboutViewProps {
  t: LangContent;
  isDark: boolean;
}

export function AboutView({ t, isDark }: AboutViewProps) {
  return (
    <div
      className={`rounded-3xl p-8 border ${isDark ? "bg-[#1E1E20] border-white/5" : "bg-white border-stone-100"} shadow-sm`}
    >
      <h1
        className={`text-2xl font-bold mb-6 ${isDark ? "text-white" : "text-stone-900"}`}
      >
        {t.nav.about}
      </h1>
      <div
        className={`space-y-4 leading-relaxed ${isDark ? "text-stone-400" : "text-stone-600"}`}
      >
        <p>
          Hello! I&apos;m Arsize, a passionate developer and digital nomad. I love
          building tools that help people be more productive and creative.
        </p>
        <p>
          My journey started 5 years ago when I wrote my first line of code.
          Since then, I&apos;ve worked with startups, big tech companies, and now I&apos;m
          building my own products.
        </p>
        <p>
          I believe in the power of simplicity and thoughtful design. When I&apos;m
          not coding, you can find me exploring new coffee shops in Chiang Mai
          or hiking in the mountains.
        </p>
      </div>
    </div>
  );
}
