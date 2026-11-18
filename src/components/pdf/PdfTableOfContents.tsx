"use client";

import type { ChapterMeta } from "@/lib/curriculum-data";
import { BookMarked, CheckSquare } from "lucide-react";

interface PdfTableOfContentsProps {
    chapters: ChapterMeta[];
    isFullCourse?: boolean;
}

export function PdfTableOfContents({ chapters, isFullCourse = false }: PdfTableOfContentsProps) {
    const isSingleChapter = !isFullCourse && chapters.length === 1;
    const currentChapter = isSingleChapter ? chapters[0] : null;

    return (
        <section className="sheet pdf-page-break-after p-6 sm:p-8 bg-white border border-stone-200 rounded-2xl text-stone-900 shadow-xs print:shadow-none print:border-none print:m-0 print:p-0 mb-6 print:mb-0 box-border overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b-2 border-stone-800 mb-3.5 print:mb-2.5 print:pb-2">
                <div>
                    <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-stone-500 mb-0.5 font-sans">
                        <BookMarked className="w-3 h-3 text-stone-700" />
                        <span>Curriculum Index</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold font-display text-stone-900 tracking-tight">
                        Table of Contents
                    </h2>
                </div>

                <div className="text-right" dir="rtl">
                    <h2 className="font-urdu text-xl font-bold text-stone-800 leading-tight" lang="ur">
                        فہرستِ عنوانات
                    </h2>
                    <span className="text-[9.5px] text-stone-400 font-sans uppercase tracking-wider">
                        {isFullCourse ? "Complete Course Overview" : `Chapter 0${currentChapter?.chapterNumber || 1} Syllabus`}
                    </span>
                </div>
            </div>

            {/* Chapters & Topic Listing */}
            <div className="space-y-4 print:space-y-2.5">
                {chapters.map((ch) => (
                    <div key={ch.chapterNumber} className="space-y-2.5 print:space-y-1.5">
                        {/* Chapter Banner */}
                        <div className="flex items-center justify-between p-2.5 print:p-2 rounded-xl bg-stone-50 border border-stone-200/80">
                            <div className="flex items-center gap-2.5">
                                <span className="w-6 h-6 rounded-md bg-sky-500 text-white font-bold text-xs flex items-center justify-center font-sans">
                                    0{ch.chapterNumber}
                                </span>
                                <div>
                                    <h3 className="text-sm font-bold text-stone-900 font-sans">
                                        {ch.titleEn}
                                    </h3>
                                    <span className="text-[10px] text-stone-500 font-sans">
                                        {ch.sections.length} Topics • {ch.duration}
                                    </span>
                                </div>
                            </div>

                            <div className="font-urdu text-sm sm:text-base font-bold text-sky-600 text-right pr-2" dir="rtl">
                                {ch.titleUr}
                            </div>
                        </div>

                        {/* 2-Column Grid of Topics with Dot Leaders */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-x-6 gap-y-1 print:gap-y-0.5 px-1">
                            {ch.sections.map((section, idx) => (
                                <div
                                    key={section.id || idx}
                                    className="flex items-baseline justify-between gap-1 py-0.5 border-b border-stone-100 last:border-none text-xs"
                                >
                                    <div className="flex items-baseline gap-1.5 min-w-0 pr-1 flex-shrink-0 max-w-[58%]">
                                        <span className="text-stone-400 font-mono text-[9.5px] flex-shrink-0 tabular-nums">
                                            {String(idx + 1).padStart(2, "0")}.
                                        </span>
                                        <span className="font-medium text-stone-800 font-sans truncate text-[10.5px]">
                                            {section.titleEn}
                                        </span>
                                    </div>

                                    {/* Dot Leader in print */}
                                    <div className="flex-1 border-b border-dotted border-stone-300 mx-1 mb-1 print:block hidden opacity-60" />

                                    <div className="font-urdu text-[11px] sm:text-xs text-stone-600 text-right flex-shrink-0 pl-1 leading-normal" dir="rtl" lang="ur">
                                        {section.titleUr}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Study Note & Directive Bar */}
            <div className="mt-3.5 print:mt-2.5 pt-2.5 print:pt-2 border-t border-stone-200 flex items-center justify-between text-[11px] text-stone-500">
                <div className="flex items-center gap-1.5">
                    <CheckSquare className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    <span>Structured syllabus designed for step-by-step retention.</span>
                </div>
                <div className="font-urdu text-xs text-stone-500" dir="rtl">
                    ہر سبق کو تسلسل اور تدبر کے ساتھ مکمل کریں۔
                </div>
            </div>

            {/* Single Chapter Enricher: Fills the page intentionally with educational value */}
            {isSingleChapter && (
                <div className="mt-3.5 print:mt-3 pt-3 print:pt-2.5 border-t border-stone-200 space-y-3 print:space-y-2">
                    {/* 3 Core Study Directives */}
                    <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-stone-400 font-sans">
                            <span>Study Directives &amp; Foundation Blueprint</span>
                            <span className="font-urdu text-xs text-sky-700" dir="rtl">مطالعہ کی بنیادی ہدایات</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200/80 space-y-0.5">
                                <div className="flex items-center gap-1.5">
                                    <span className="w-4 h-4 rounded bg-sky-500 text-white text-[9px] font-bold flex items-center justify-center font-sans">
                                        1
                                    </span>
                                    <span className="font-bold text-stone-900 text-[11px] font-sans">Progressive Order</span>
                                </div>
                                <p className="font-urdu text-xs text-stone-600 leading-[1.6]" dir="rtl">
                                    اسباق کو ترتیب سے پڑھیں تاکہ بنیادی تصورات ذہن نشین ہوں۔
                                </p>
                            </div>

                            <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200/80 space-y-0.5">
                                <div className="flex items-center gap-1.5">
                                    <span className="w-4 h-4 rounded bg-emerald-600 text-white text-[9px] font-bold flex items-center justify-center font-sans">
                                        2
                                    </span>
                                    <span className="font-bold text-stone-900 text-[11px] font-sans">Risk Protection</span>
                                </div>
                                <p className="font-urdu text-xs text-stone-600 leading-[1.6]" dir="rtl">
                                    بغیر اسٹاپ لاس اور لاٹ کیلکولیشن کے لائیو ٹریڈ نہ کریں۔
                                </p>
                            </div>

                            <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200/80 space-y-0.5">
                                <div className="flex items-center gap-1.5">
                                    <span className="w-4 h-4 rounded bg-indigo-600 text-white text-[9px] font-bold flex items-center justify-center font-sans">
                                        3
                                    </span>
                                    <span className="font-bold text-stone-900 text-[11px] font-sans">Demo Practice</span>
                                </div>
                                <p className="font-urdu text-xs text-stone-600 leading-[1.6]" dir="rtl">
                                    ہر طریقہ کار اور آرڈر کو پہلے MT5 ڈیمو اکاؤنٹ پر آزمائیں۔
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* 8-Term Key Terminology Glossary Matrix */}
                    <div className="p-2.5 print:p-2 rounded-xl bg-sky-50/60 border border-sky-200/60 space-y-1.5">
                        <div className="text-[10px] font-bold text-sky-800 uppercase tracking-wider font-sans flex items-center justify-between">
                            <span>Key Forex Terminology Quick-Index • اہم اصطلاحات کا خلاصہ</span>
                            <span className="font-urdu text-xs text-sky-800" dir="rtl">بنیادی تصورات</span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs" dir="rtl">
                            <div className="bg-white/90 p-2 rounded-lg border border-sky-100/80">
                                <span className="font-sans font-bold text-sky-900 text-[11px] block" dir="ltr">Spread</span>
                                <span className="font-urdu text-stone-600 text-xs">بائے اور سیل کا فرق</span>
                            </div>
                            <div className="bg-white/90 p-2 rounded-lg border border-sky-100/80">
                                <span className="font-sans font-bold text-sky-900 text-[11px] block" dir="ltr">Pip</span>
                                <span className="font-urdu text-stone-600 text-xs">قیمت کی چھوٹی پیمائش</span>
                            </div>
                            <div className="bg-white/90 p-2 rounded-lg border border-sky-100/80">
                                <span className="font-sans font-bold text-sky-900 text-[11px] block" dir="ltr">Lot Size</span>
                                <span className="font-urdu text-stone-600 text-xs">سودے کا حجم (0.01)</span>
                            </div>
                            <div className="bg-white/90 p-2 rounded-lg border border-sky-100/80">
                                <span className="font-sans font-bold text-sky-900 text-[11px] block" dir="ltr">Stop Loss</span>
                                <span className="font-urdu text-stone-600 text-xs">نقصان محدود کرنے کا نظام</span>
                            </div>
                            <div className="bg-white/90 p-2 rounded-lg border border-sky-100/80">
                                <span className="font-sans font-bold text-sky-900 text-[11px] block" dir="ltr">Leverage</span>
                                <span className="font-urdu text-stone-600 text-xs">بروکر کا فراہم کردہ سرمایہ</span>
                            </div>
                            <div className="bg-white/90 p-2 rounded-lg border border-sky-100/80">
                                <span className="font-sans font-bold text-sky-900 text-[11px] block" dir="ltr">Margin</span>
                                <span className="font-urdu text-stone-600 text-xs">درکار سکیورٹی ڈپازٹ</span>
                            </div>
                            <div className="bg-white/90 p-2 rounded-lg border border-sky-100/80">
                                <span className="font-sans font-bold text-sky-900 text-[11px] block" dir="ltr">Take Profit</span>
                                <span className="font-urdu text-stone-600 text-xs">خودکار منافع لاک کرنا</span>
                            </div>
                            <div className="bg-white/90 p-2 rounded-lg border border-sky-100/80">
                                <span className="font-sans font-bold text-sky-900 text-[11px] block" dir="ltr">Trend</span>
                                <span className="font-urdu text-stone-600 text-xs">مارکیٹ کے بہاؤ کی سمت</span>
                            </div>
                        </div>
                    </div>

                    {/* Chapter Learning Competencies */}
                    <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200/80 space-y-1">
                        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-stone-400 font-sans">
                            <span>Core Competencies To Master</span>
                            <span className="font-urdu text-xs text-sky-700" dir="rtl">حصولِ علم کے مقاصد</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                            <div className="p-1.5 bg-white rounded-lg border border-stone-200/60 font-urdu text-stone-700 text-right leading-[1.6]" dir="rtl">
                                • منڈیوں کا بنیادی موازنہ اور ۲۴/۵ عالمی مائعیت کا فہم۔
                            </div>
                            <div className="p-1.5 bg-white rounded-lg border border-stone-200/60 font-urdu text-stone-700 text-right leading-[1.6]" dir="rtl">
                                • بروکر کا کردار، کرنسی پےئرز کی اقسام اور اسپریڈ کا حساب۔
                            </div>
                            <div className="p-1.5 bg-white rounded-lg border border-stone-200/60 font-urdu text-stone-700 text-right leading-[1.6]" dir="rtl">
                                • بغیر رسک مینجمنٹ اور اسٹاپ لاس کے حقیقی ٹریڈنگ سے مکمل پرہیز۔
                            </div>
                        </div>
                    </div>

                    {/* Student Self-Verification Checklist */}
                    <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200/80 flex items-center justify-between text-xs text-stone-600 font-sans">
                        <div className="flex items-center gap-4 text-[11px]">
                            <span className="font-bold text-stone-800 uppercase tracking-wider text-[10px]">Study Milestones:</span>
                            <span className="inline-flex items-center gap-1.5">
                                <span className="w-3.5 h-3.5 rounded border border-stone-300 bg-white inline-block" />
                                <span>1. Read Q&amp;As</span>
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <span className="w-3.5 h-3.5 rounded border border-stone-300 bg-white inline-block" />
                                <span>2. Inspect Visuals</span>
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <span className="w-3.5 h-3.5 rounded border border-stone-300 bg-white inline-block" />
                                <span>3. Demo Practice</span>
                            </span>
                        </div>
                        <div className="font-urdu text-xs text-stone-500 hidden sm:block" dir="rtl">
                            ہر سبق کے تصورات کو ڈیمو چارٹ پر لازمی جانچیں۔
                        </div>
                    </div>

                    {/* Academic Study Standard & Motto */}
                    <div className="p-2.5 rounded-xl bg-sky-50/70 border border-sky-200/60 flex items-center justify-between text-xs text-stone-700">
                        <div className="flex items-center gap-2">
                            <span className="w-4 h-4 rounded-full bg-sky-500 text-white text-[10px] font-bold flex items-center justify-center font-sans">★</span>
                            <span className="text-[11px] font-sans">
                                <strong>Assessment Benchmark:</strong> 100% adherence to Risk Management principles before live capital.
                            </span>
                        </div>
                        <div className="font-urdu text-xs text-sky-900 font-bold" dir="rtl">
                            علم + نظم و ضبط + صبر = کامیابی
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
