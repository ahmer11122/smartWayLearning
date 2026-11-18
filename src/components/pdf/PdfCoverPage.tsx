"use client";

import { GraduationCap, Award, Sparkles } from "lucide-react";
import type { ChapterMeta } from "@/lib/curriculum-data";

interface PdfCoverPageProps {
    chapter?: ChapterMeta;
    isFullCourse?: boolean;
    stats?: {
        totalChapters: number;
        totalSections: number;
        totalQuestions: number;
    };
}

export function PdfCoverPage({ chapter, isFullCourse = false, stats }: PdfCoverPageProps) {
    const titleEn = isFullCourse
        ? "Complete Forex Trading Master Curriculum"
        : `Chapter 0${chapter?.chapterNumber}: ${chapter?.titleEn || "Forex Course"}`;

    const titleUr = isFullCourse
        ? "اسمارٹ وے مکمل فاریکس ٹریڈنگ نصاب"
        : chapter?.titleUr || "فاریکس ٹریڈنگ کورس";

    const subtitleEn = isFullCourse
        ? "Comprehensive 3-Chapter Bilingual Foundation: From Market Fundamentals to Live MT5 Execution"
        : chapter?.descriptionEn || "Official Educational Study Course";

    const subtitleUr = isFullCourse
        ? "مارکیٹوں کے بنیادی تعارف سے لے کر میٹا ٹریڈر ۵ کے لائیو استعمال تک مکمل ۳ چیپٹرز کا تصدیق شدہ نصاب"
        : chapter?.descriptionUr || "سرکاری تعلیمی و تدریسی نصاب";

    return (
        <section className="cover sheet pdf-page-break-after relative flex flex-col justify-between bg-white text-stone-900 border border-stone-200 rounded-2xl p-6 sm:p-8 mb-8 print:mb-0 print:border-none print:p-0 print:shadow-none shadow-xs">
            {/* Top Academic Dual-Rule Ribbon */}
            <div className="w-full flex flex-col gap-0.5 mb-4 print:mb-3 flex-shrink-0">
                <div className="w-full h-1.5 bg-stone-900 rounded-full" />
                <div className="w-full h-0.5 bg-sky-500 rounded-full" />
            </div>

            {/* Header: Institute Brand & Academic Seal */}
            <div className="flex items-center justify-between pb-4 print:pb-3 border-b border-stone-200 flex-shrink-0">
                <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-stone-50 border border-stone-300 flex items-center justify-center text-stone-800 shadow-2xs">
                        <GraduationCap className="w-6 h-6 stroke-[1.75]" />
                    </div>
                    <div>
                        <div className="text-base sm:text-lg font-bold tracking-tight font-display text-stone-900 leading-tight">
                            Smart Way
                        </div>
                        <div className="text-[10px] font-semibold text-stone-500 tracking-widest uppercase font-sans">
                            Learning Institute
                        </div>
                    </div>
                </div>

                <div className="text-right" dir="rtl">
                    <div className="font-urdu text-xl font-bold text-stone-900 leading-tight">
                        اسمارٹ وے لرننگ انسٹی ٹیوٹ
                    </div>
                    <div className="text-[9.5px] text-stone-400 font-sans tracking-wider uppercase mt-0.5">
                        Official Academic Manual • 2026 Edition
                    </div>
                </div>
            </div>

            {/* Main Center Content Area: Titles, Descriptions, Metrics, Pillars */}
            <div className="py-4 print:py-2.5 space-y-4 print:space-y-3 flex-1 flex flex-col justify-center">
                {/* Academic Tag */}
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded border border-stone-300 text-stone-700 text-[10px] font-bold tracking-widest uppercase font-sans w-fit bg-stone-50">
                    <Sparkles className="w-3 h-3 text-sky-600 flex-shrink-0" />
                    <span>{isFullCourse ? "Master Curriculum Edition" : `Chapter 0${chapter?.chapterNumber} Study Manual`}</span>
                </div>

                {/* Primary Bilingual Titles with Serif Display */}
                <div className="space-y-2">
                    <h1 className="text-2xl sm:text-3xl print:text-3xl font-display font-bold tracking-tight text-stone-900 leading-tight">
                        {titleEn}
                    </h1>

                    <div className="w-16 h-0.5 bg-sky-500" />

                    <h2
                        className="font-urdu text-2xl sm:text-3xl print:text-2xl text-stone-800 leading-[1.6] font-bold text-right pt-0.5"
                        dir="rtl"
                    >
                        {titleUr}
                    </h2>
                </div>

                {/* Dual Descriptions */}
                <div className="space-y-1.5 max-w-2xl">
                    <p className="text-xs sm:text-sm print:text-xs text-stone-600 leading-relaxed font-sans">
                        {subtitleEn}
                    </p>
                    <p
                        className="font-urdu text-sm sm:text-base print:text-sm text-stone-600 leading-[1.8] text-right"
                        dir="rtl"
                    >
                        {subtitleUr}
                    </p>
                </div>

                {/* Key Metrics Grid - Explicit print:grid-cols-4 */}
                <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-2.5 print:gap-2 pt-1">
                    <div className="p-2.5 print:p-2 rounded-lg bg-stone-50 border border-stone-200">
                        <div className="text-[9.5px] uppercase font-bold text-stone-400 tracking-wider font-sans mb-0.5">
                            Curriculum Level
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-stone-900 font-sans">
                            {isFullCourse ? "Full Foundation" : `Chapter 0${chapter?.chapterNumber}`}
                        </div>
                    </div>

                    <div className="p-2.5 print:p-2 rounded-lg bg-stone-50 border border-stone-200">
                        <div className="text-[9.5px] uppercase font-bold text-stone-400 tracking-wider font-sans mb-0.5">
                            Lessons / Topics
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-stone-900 font-sans tabular-nums">
                            {isFullCourse ? `${stats?.totalSections || 32} Topics` : `${chapter?.sections.length || 0} Topics`}
                        </div>
                    </div>

                    <div className="p-2.5 print:p-2 rounded-lg bg-stone-50 border border-stone-200">
                        <div className="text-[9.5px] uppercase font-bold text-stone-400 tracking-wider font-sans mb-0.5">
                            Medium
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-stone-900 font-sans">
                            English &amp; اردو
                        </div>
                    </div>

                    <div className="p-2.5 print:p-2 rounded-lg bg-stone-50 border border-stone-200">
                        <div className="text-[9.5px] uppercase font-bold text-stone-400 tracking-wider font-sans mb-0.5">
                            Study Duration
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-stone-900 font-sans">
                            {isFullCourse ? "65+ Mins Total" : chapter?.duration || "Self-Paced"}
                        </div>
                    </div>
                </div>

                {/* 3 Core Curriculum Pillars - Explicit print:grid-cols-3 */}
                <div className="pt-1 space-y-1.5">
                    <div className="text-[9.5px] font-bold uppercase tracking-widest text-stone-400 font-sans flex items-center justify-between">
                        <span>Core Academic Pillars</span>
                        <span className="font-urdu text-xs text-stone-600" dir="rtl">بنیادی تدریسی ستون</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 print:grid-cols-3 gap-2 text-xs">
                        <div className="p-2 rounded-lg bg-stone-50 border border-stone-200/80 space-y-0.5">
                            <div className="font-bold text-stone-800 text-[10.5px] font-sans">1. Risk Management First</div>
                            <div className="font-urdu text-xs text-stone-600 leading-[1.6]" dir="rtl">
                                کیپٹل پروٹیکشن اور لازمی اسٹاپ لاس کا نظم
                            </div>
                        </div>

                        <div className="p-2 rounded-lg bg-stone-50 border border-stone-200/80 space-y-0.5">
                            <div className="font-bold text-stone-800 text-[10.5px] font-sans">2. MT5 Execution Skills</div>
                            <div className="font-urdu text-xs text-stone-600 leading-[1.6]" dir="rtl">
                                مارکیٹ، پینڈنگ آرڈرز اور اسپریڈ کا درست تجزیہ
                            </div>
                        </div>

                        <div className="p-2 rounded-lg bg-stone-50 border border-stone-200/80 space-y-0.5">
                            <div className="font-bold text-stone-800 text-[10.5px] font-sans">3. Disciplined Consistency</div>
                            <div className="font-urdu text-xs text-stone-600 leading-[1.6]" dir="rtl">
                                جذباتی فیصلوں سے اجتناب اور تحریری پلان کی پابندی
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Footer: Golden Rule & Mandatory Risk Disclosure */}
            <div className="pt-2.5 border-t border-stone-200 space-y-1.5 flex-shrink-0">
                <div className="p-2 rounded-lg bg-stone-50 border border-stone-200 flex items-center justify-between text-right" dir="rtl">
                    <div className="font-urdu text-xs sm:text-sm text-stone-800 font-bold leading-relaxed">
                        ★ سنہری اصول: منصوبہ بندی + رسک مینجمنٹ + مستقل مزاجی = کامیابی
                    </div>
                    <Award className="w-3.5 h-3.5 text-stone-600 flex-shrink-0 mr-2" />
                </div>

                <div className="flex items-center justify-between text-[9px] text-stone-400 font-sans">
                    <div>
                        © 2026 Smart Way Learning Institute. Archival Print Manual.
                    </div>
                    <div className="flex items-center gap-2">
                        <span>Authorized Educational Edition</span>
                        <span>•</span>
                        <span>Verifiable Curriculum</span>
                    </div>
                </div>

                {/* Real Risk Disclosure */}
                <div className="text-[8.5px] text-stone-500 font-sans border-t border-stone-100 pt-1 flex items-center justify-between">
                    <span><strong>Risk Disclosure:</strong> Leveraged trading carries high risk. For academic &amp; educational purposes only.</span>
                    <span className="font-urdu text-[9.5px] text-stone-400" dir="rtl">قانونی و تدریسی انتباہ: یہ مواد صرف تعلیمی و تدریسی آگاہی کے لیے ہے۔</span>
                </div>
            </div>
        </section>
    );
}
