"use client";

import { useState } from "react";
import type { CourseSection, TableAnswer, ProcessAnswer, ProcessStep, VisualItem } from "@/lib/curriculum-data";
import { Award } from "lucide-react";

interface PdfQuestionItemProps {
    section: CourseSection;
    sectionIndex: number;
    showImages?: boolean;
}

/**
 * Renders Urdu text with Latin runs isolated to prevent bidirectional distortion
 * and enhances Buy/Sell terms with geometric shapes for monochrome resilience.
 */
function renderBilingualText(text: string) {
    return text.split(/(\s+)/).map((part, pIdx) => {
        const lower = part.toLowerCase().replace(/[,.:;]/g, "");
        if (lower === "buy" || part === "بائے") {
            return (
                <span key={pIdx} className="latin text-emerald-700 font-bold font-sans mx-0.5">
                    ▲ <span>{part}</span>
                </span>
            );
        }
        if (lower === "sell" || part === "سیل") {
            return (
                <span key={pIdx} className="latin text-rose-700 font-bold font-sans mx-0.5">
                    ▽ <span>{part}</span>
                </span>
            );
        }
        // Detect Latin words, currency pairs (EUR/USD), ratios (1:2), numbers, or tickers
        if (/^[A-Za-z0-9/.:\-+%$#()]+$/.test(part)) {
            return (
                <span key={pIdx} className="latin font-sans font-medium text-stone-900 mx-0.5">
                    {part}
                </span>
            );
        }
        return part;
    });
}

export function PdfQuestionItem({ section, sectionIndex, showImages = true }: PdfQuestionItemProps) {
    const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});
    const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

    const handleImageLoad = (key: string) => {
        setLoadedImages((prev) => ({ ...prev, [key]: true }));
    };

    const handleImageError = (key: string) => {
        setFailedImages((prev) => ({ ...prev, [key]: true }));
    };

    return (
        <div className="topic-block mb-6 print:mb-3 bg-white border border-stone-200 rounded-2xl p-4 sm:p-5 print:p-0 print:border-none print:shadow-none shadow-2xs">
            {/* Topic Header - Strictly kept with following content */}
            <div
                className="pdf-avoid-break-after pb-2.5 mb-2.5 border-b border-stone-200 flex flex-col gap-1 print:border-b print:border-stone-300"
                style={{ breakAfter: "avoid", pageBreakAfter: "avoid" }}
            >
                <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-stone-100 text-stone-700 text-[10px] font-bold uppercase tracking-wider border border-stone-200 font-sans">
                        Topic {String(sectionIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[10px] text-stone-400 font-sans">
                        {section.contentEn.length} Questions
                    </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className="text-base sm:text-lg font-bold font-display text-stone-900 tracking-tight">
                        {section.titleEn}
                    </h3>
                    <h4
                        className="font-urdu text-lg sm:text-xl text-stone-800 font-bold text-right"
                        dir="rtl"
                        lang="ur"
                    >
                        {section.titleUr}
                    </h4>
                </div>
            </div>

            {/* Questions & Answers List */}
            <div className="space-y-4 print:space-y-2.5">
                {section.contentEn.map((questionEn, qIdx) => {
                    const questionUr = section.contentUr[qIdx];
                    const answer = section.answersUr?.[qIdx];
                    const visuals = section.visualsMap?.[qIdx];

                    // 25% Rule chunking: small blocks avoid breaking; large blocks paginate naturally
                    const isSmallBlock = typeof answer === "string"
                        ? answer.length < 400
                        : typeof answer === "object" && "isTable" in answer
                            ? answer.rows.length <= 6
                            : true;

                    return (
                        <div
                            key={qIdx}
                            className={`pt-3 first:pt-0 space-y-2 border-t border-stone-100 first:border-none ${
                                isSmallBlock ? "pdf-avoid-break" : ""
                            }`}
                        >
                            {/* Question Title Header - Kept with Answer */}
                            <div
                                className="pdf-avoid-break-after space-y-0.5"
                                style={{ breakAfter: "avoid", pageBreakAfter: "avoid" }}
                            >
                                <div className="text-stone-900 text-xs sm:text-sm font-bold font-sans flex items-baseline gap-2">
                                    <span className="w-4 h-4 rounded bg-stone-100 text-stone-700 border border-stone-300 flex-shrink-0 flex items-center justify-center text-[9.5px] font-bold font-sans tabular-nums">
                                        {qIdx + 1}
                                    </span>
                                    <span>{questionEn}</span>
                                </div>

                                {questionUr && (
                                    <div
                                        className="font-urdu text-sm sm:text-base text-stone-800 text-right font-medium leading-[1.8] pr-2"
                                        dir="rtl"
                                        lang="ur"
                                    >
                                        {questionUr}
                                    </div>
                                )}
                            </div>

                            {/* Detailed Urdu Answer - Flattened in print */}
                            {answer && (
                                <div
                                    className="p-3 print:p-2 rounded-xl bg-stone-50/70 border border-stone-200/80 border-r-3 border-r-sky-500 print:bg-stone-50/40 print:border-r-2 print:border-r-stone-500"
                                    dir="rtl"
                                    lang="ur"
                                >
                                    {/* Table Answer */}
                                    {typeof answer === "object" && "isTable" in answer && answer.isTable ? (
                                        <div className="space-y-1.5 w-full text-xs">
                                            {answer.preText && (
                                                <div className="font-urdu text-stone-700 text-xs sm:text-sm leading-[1.8] mb-1">
                                                    {renderBilingualText(answer.preText)}
                                                </div>
                                            )}

                                            <div className="overflow-x-auto rounded border border-stone-300 bg-white">
                                                <table className="w-full text-right border-collapse text-xs">
                                                    <thead>
                                                        <tr className="bg-stone-100 border-b border-stone-300 text-stone-900">
                                                            <th className="px-2 py-1 font-sans font-bold text-[9.5px] w-7 text-center border-l border-stone-200">
                                                                #
                                                            </th>
                                                            {answer.headers.map((header: string, hIdx: number) => (
                                                                <th
                                                                    key={hIdx}
                                                                    className="px-2.5 py-1 font-urdu text-stone-900 font-bold text-xs sm:text-sm border-l border-stone-200 last:border-none align-baseline"
                                                                >
                                                                    {header}
                                                                </th>
                                                            ))}
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-stone-200">
                                                        {answer.rows.map((row: string[], rIdx: number) => (
                                                            <tr key={rIdx} className="hover:bg-stone-50/50">
                                                                <td className="px-2 py-1 font-sans text-[9.5px] text-stone-400 text-center border-l border-stone-200 font-medium tabular-nums align-baseline">
                                                                    {rIdx + 1}
                                                                </td>
                                                                {row.map((cell, cIdx) => (
                                                                    <td
                                                                        key={cIdx}
                                                                        className="px-2.5 py-1 font-urdu text-stone-800 text-xs sm:text-sm leading-[1.8] border-l border-stone-200 last:border-none align-baseline"
                                                                    >
                                                                        {renderBilingualText(cell)}
                                                                    </td>
                                                                ))}
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>

                                            {answer.postText && (
                                                <div className="font-urdu text-stone-600 text-xs sm:text-sm leading-[1.8] mt-1 pt-1 border-t border-stone-200/60">
                                                    {renderBilingualText(answer.postText)}
                                                </div>
                                            )}
                                        </div>
                                    ) : typeof answer === "object" && "isProcess" in answer && answer.isProcess ? (
                                        /* Process Steps Answer */
                                        <div className="space-y-1.5">
                                            {answer.intro && (
                                                <div className="font-urdu text-stone-800 text-xs sm:text-sm font-semibold leading-[1.8] mb-0.5">
                                                    {renderBilingualText(answer.intro)}
                                                </div>
                                            )}

                                            <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 print:gap-1.5">
                                                {answer.steps.map((step: ProcessStep, sIdx: number) => (
                                                    <div
                                                        key={sIdx}
                                                        className="pdf-avoid-break p-2 rounded bg-white border border-stone-200 space-y-0.5"
                                                    >
                                                        <div className="flex items-center gap-1.5">
                                                            <span className="w-4 h-4 rounded-full bg-stone-100 text-stone-700 text-[9.5px] font-bold font-sans flex items-center justify-center flex-shrink-0 tabular-nums">
                                                                {step.num}
                                                            </span>
                                                            <span className="font-urdu text-xs sm:text-sm font-bold text-stone-900 leading-tight">
                                                                {step.titleUr}
                                                            </span>
                                                        </div>
                                                        {step.descUr && (
                                                            <p className="font-urdu text-[11px] sm:text-xs text-stone-600 leading-[1.6] pr-5">
                                                                {renderBilingualText(step.descUr)}
                                                            </p>
                                                        )}
                                                        {step.titleEn && (
                                                            <div className="text-[9.5px] text-stone-400 font-sans tracking-wide text-left" dir="ltr">
                                                                {step.titleEn}
                                                            </div>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>

                                            {answer.outro && (
                                                <div className="font-urdu text-stone-700 text-xs leading-[1.8] mt-1 p-1.5 rounded bg-stone-100/70 border border-stone-200">
                                                    {renderBilingualText(answer.outro)}
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        /* Standard Text Answer */
                                        <div className="space-y-1 font-urdu text-stone-700 text-xs sm:text-sm leading-[1.95]">
                                            {(answer as string).split("\n").map((line, lIdx) => {
                                                const trimmed = line.trim();
                                                if (!trimmed) return null;

                                                if (trimmed.includes("سنہری اصول") || trimmed.includes("★")) {
                                                    return (
                                                        <div
                                                            key={lIdx}
                                                            className="pdf-avoid-break my-1.5 p-2 rounded-lg bg-stone-100 border border-stone-300 text-stone-900 font-bold text-xs sm:text-sm flex items-center gap-2"
                                                        >
                                                            <Award className="w-3.5 h-3.5 text-stone-700 flex-shrink-0" />
                                                            <span>{trimmed}</span>
                                                        </div>
                                                    );
                                                }

                                                return (
                                                    <div key={lIdx} className="pr-1">
                                                        {renderBilingualText(trimmed)}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Embedded Visuals: Render ONLY if showImages is true AND image loaded successfully */}
                            {showImages && visuals && visuals.length > 0 && (
                                <div className="mt-1.5 flex flex-wrap gap-2 justify-start">
                                    {visuals.map((visual: VisualItem, vIdx: number) => {
                                        const imgKey = `${section.id}-${qIdx}-${vIdx}`;
                                        if (failedImages[imgKey]) return null;

                                        return (
                                            <div
                                                key={vIdx}
                                                className={`pdf-avoid-break items-center gap-2 p-1.5 rounded bg-stone-50 border border-stone-200 ${
                                                    loadedImages[imgKey] ? "flex" : "hidden"
                                                }`}
                                            >
                                                <img
                                                    src={visual.src}
                                                    alt={visual.labelEn}
                                                    className="h-12 sm:h-14 w-auto max-w-[110px] object-contain rounded bg-white border border-stone-200"
                                                    loading="eager"
                                                    decoding="sync"
                                                    onLoad={() => handleImageLoad(imgKey)}
                                                    onError={() => handleImageError(imgKey)}
                                                />
                                                <div className="text-left space-y-0.5 pr-1.5">
                                                    <div className="text-[9.5px] font-bold text-stone-800 font-sans leading-tight">
                                                        {visual.labelEn}
                                                    </div>
                                                    <div className="font-urdu text-[11px] text-stone-500 leading-tight" dir="rtl" lang="ur">
                                                        {visual.labelUr}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
