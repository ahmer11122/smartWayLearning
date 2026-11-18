"use client";

import type { ChapterMeta } from "@/lib/curriculum-data";

interface PdfChapterHeaderProps {
    chapter: ChapterMeta;
    isMultiChapter?: boolean;
}

export function PdfChapterHeader({ chapter, isMultiChapter = false }: PdfChapterHeaderProps) {
    // Only show prominent chapter divider in multi-chapter mode; in single chapter mode keep it very compact
    if (!isMultiChapter) {
        return null;
    }

    return (
        <div
            className="pdf-page-break-before pdf-avoid-break-after mb-4 print:mb-3 pt-2 print:pt-0"
            style={{ breakBefore: "page", pageBreakBefore: "always", breakAfter: "avoid", pageBreakAfter: "avoid" }}
        >
            <div className="p-3.5 sm:p-4 rounded-xl bg-stone-50 border border-stone-200 text-stone-900 print:bg-white print:border-none print:p-0 print:border-b-2 print:border-stone-800 print:pb-2">
                <div className="flex items-center justify-between pb-1.5 border-b border-stone-200 print:border-none">
                    <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-stone-900 text-white text-[10px] font-bold uppercase tracking-wider font-sans">
                            Chapter 0{chapter.chapterNumber}
                        </span>
                        <span className="text-[11px] text-stone-500 font-sans font-medium">
                            {chapter.sections.length} Lessons • {chapter.duration}
                        </span>
                    </div>

                    <div className="font-urdu text-base font-bold text-stone-800" dir="rtl" lang="ur">
                        باب نمبر ۰{chapter.chapterNumber}
                    </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                    <h2 className="text-xl sm:text-2xl font-bold font-display text-stone-900 tracking-tight">
                        {chapter.titleEn}
                    </h2>

                    <h3 className="font-urdu text-xl font-bold text-stone-800 text-right" dir="rtl" lang="ur">
                        {chapter.titleUr}
                    </h3>
                </div>
            </div>
        </div>
    );
}
