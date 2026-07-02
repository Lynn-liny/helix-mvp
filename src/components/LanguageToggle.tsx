"use client";

import { Languages } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-lg border border-line bg-white px-3 py-2 text-sm font-semibold text-ink hover:bg-slate-50"
      aria-label="Switch language / 切换语言"
      data-no-translate
    >
      <Languages className="h-4 w-4 text-fern" />
      {language === "en" ? "中文" : "English"}
    </button>
  );
}
