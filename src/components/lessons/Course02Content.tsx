"use client";

import { useState, useRef } from "react";
import { QuestionCard } from "@/components/content/QuestionCard";
import { Play, Square } from "lucide-react";
import { COURSE_02_SECTIONS, type CourseSection } from "@/lib/curriculum-data";

export { COURSE_02_SECTIONS };

export function Course02Content() {
    const [playingIndex, setPlayingIndex] = useState<number | null>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const toggleAudio = (src: string, index: number) => {
        if (playingIndex === index) {
            audioRef.current?.pause();
            if (audioRef.current) audioRef.current.currentTime = 0;
            setPlayingIndex(null);
        } else {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.src = src;
                audioRef.current.play();
                setPlayingIndex(index);
                audioRef.current.onended = () => setPlayingIndex(null);
            } else {
                const audio = new Audio(src);
                audioRef.current = audio;
                audio.play();
                setPlayingIndex(index);
                audio.onended = () => setPlayingIndex(null);
            }
        }
    };
    const sections: CourseSection[] = COURSE_02_SECTIONS;

    return (
        <div className="w-full px-4 py-8 lg:px-12 lg:py-16 space-y-6">
            {sections.map((section) => (
                <QuestionCard
                    key={section.id}
                    id={section.id}
                    question={
                        <span className="flex flex-col gap-3 py-1">
                            <span className="text-xl lg:text-2xl font-bold text-text-PRIMARY tracking-tight">
                                {section.titleEn}
                            </span>
                            <span
                                className="text-2xl lg:text-3xl font-urdu text-brand-primary leading-[1.6] text-right"
                                dir="rtl"
                            >
                                {section.titleUr}
                            </span>
                        </span>
                    }
                >
                    <div className="space-y-8 pt-2">
                        {/* Summary of Questions */}
                        <div className="bg-brand-primary/5 rounded-2xl p-5 md:p-6 border border-brand-primary/10 mb-8">
                            <div className="flex flex-col gap-2 mb-6 pb-4 border-b border-brand-primary/10">
                                <h3 className="text-lg lg:text-xl font-bold text-text-PRIMARY tracking-wide">
                                    Section Overview
                                </h3>
                                <h3 className="text-xl lg:text-2xl font-urdu font-bold text-text-PRIMARY text-right" dir="rtl">
                                    اس حصے کا جائزہ
                                </h3>
                            </div>
                            <div className="space-y-4">
                                {section.contentEn.map((itemEn, i) => (
                                    <div
                                        key={`summary-${i}`}
                                        className="flex flex-col md:flex-row justify-between gap-3 md:gap-6 items-start md:items-center bg-bg-SURFACE/50 p-4 rounded-xl border border-border/10 hover:border-brand-primary/20 transition-colors"
                                    >
                                        <div className="text-text-SECONDARY text-base lg:text-lg font-medium flex-1">
                                            {itemEn}
                                        </div>
                                        <div className="text-text-SECONDARY text-lg lg:text-2xl font-urdu flex-1 text-right w-full" dir="rtl">
                                            {section.contentUr[i]}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <ul className="flex flex-col">
                            {section.contentEn.map((itemEn, i) => {
                                const itemUr = section.contentUr[i];
                                const audioSrc = section.audioMap?.[i];
                                const answer = section.answersUr?.[i];
                                const visuals = section.visualsMap?.[i];

                                return (
                                    <li
                                        key={i}
                                        className="flex flex-col gap-4 group py-6 border-b border-border last:border-0 first:pt-2"
                                    >
                                        <div className="flex items-center justify-between gap-4">
                                            <div className="text-text-PRIMARY text-lg lg:text-xl font-medium leading-relaxed pl-3 border-l-2 border-transparent group-hover:border-brand-primary/30 transition-colors">
                                                {itemEn}
                                            </div>
                                            {audioSrc && (
                                                <button
                                                    onClick={() => toggleAudio(audioSrc, i)}
                                                    className="p-2 rounded-full bg-brand-primary/10 hover:bg-brand-primary/20 transition-all active:scale-95 text-brand-primary"
                                                    title="Listen to Question"
                                                >
                                                    {playingIndex === i ? (
                                                        <Square className="w-5 h-5 fill-current" />
                                                    ) : (
                                                        <Play className="w-5 h-5 fill-current" />
                                                    )}
                                                </button>
                                            )}
                                        </div>

                                        <div
                                            className="text-text-SECONDARY text-xl lg:text-3xl leading-[2] font-urdu text-right pr-2 mt-1"
                                            dir="rtl"
                                        >
                                            {itemUr}
                                        </div>

                                        {answer && (
                                            <div
                                                className="mt-6 pt-6 border-t border-border/20"
                                                dir="rtl"
                                            >
                                                {typeof answer === 'object' && 'isTable' in answer && answer.isTable ? (
                                                    <div className="w-full space-y-6">
                                                        {answer.preText && (
                                                            <div className="text-text-SECONDARY/70 text-xl lg:text-3xl leading-[2.4] font-urdu tracking-wide mb-6">
                                                                {answer.preText.split('\n').map((line, idx) => (
                                                                    <div key={idx}>{line}</div>
                                                                ))}
                                                            </div>
                                                        )}
                                                        {/* Desktop View: Maintained exactly as requested */}
                                                        <div className="hidden lg:block overflow-x-auto rounded-xl border border-border/30 bg-bg-SURFACE/50">
                                                            <table className="w-full text-right border-collapse min-w-[800px]">
                                                                <thead>
                                                                    <tr className="bg-brand-primary/10 border-b border-border/30">
                                                                        <th className="px-6 py-6 text-text-PRIMARY font-urdu text-xl lg:text-2xl font-bold border-l border-border/20">#</th>
                                                                        {answer.headers.map((header: string, hIdx: number) => (
                                                                            <th key={hIdx} className="px-8 py-6 text-text-PRIMARY font-urdu text-2xl lg:text-4xl font-bold border-l border-border/20 last:border-0">
                                                                                {header}
                                                                            </th>
                                                                        ))}
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {answer.rows.map((row: string[], rIdx: number) => (
                                                                        <tr key={rIdx} className="border-b border-border/10 last:border-0 hover:bg-brand-primary/5 transition-colors">
                                                                            <td className="px-6 py-6 text-text-SECONDARY/60 font-medium text-lg border-l border-border/20">{rIdx + 1}</td>
                                                                            {row.map((cell, cIdx) => (
                                                                                <td key={cIdx} className="px-8 py-6 text-text-SECONDARY/80 font-urdu text-2xl lg:text-3xl leading-[2.4] tracking-[0.05em] border-l border-border/20 last:border-0">
                                                                                    {cell.split(/(\s+)/).map((part: string, pIdx: number) => {
                                                                                        if (part.toLowerCase() === "buy") return <span key={pIdx} className="text-green-500 font-bold font-sans mx-1">{part}</span>;
                                                                                        if (part.toLowerCase() === "sell") return <span key={pIdx} className="text-red-500 font-bold font-sans mx-1">{part}</span>;
                                                                                        return part;
                                                                                    })}
                                                                                </td>
                                                                            ))}
                                                                        </tr>
                                                                    ))}
                                                                </tbody>
                                                            </table>
                                                        </div>

                                                        {/* Mobile View: Premium No-Scroll Comparison Experience */}
                                                        <div className="lg:hidden space-y-4" dir="rtl">
                                                            {answer.rows.map((row: string[], rIdx: number) => (
                                                                <div
                                                                    key={rIdx}
                                                                    className="bg-bg-SURFACE/60 rounded-2xl border border-border/20 p-5 shadow-sm hover:border-brand-primary/20 transition-all duration-300"
                                                                >
                                                                    {/* Comparison Point Index Header */}
                                                                    <div className="flex items-center gap-3 mb-5">
                                                                        <span className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold text-sm font-sans ring-4 ring-brand-primary/5">
                                                                            {rIdx + 1}
                                                                        </span>
                                                                        <div className="h-px flex-1 bg-gradient-to-r from-border/20 to-transparent" />
                                                                    </div>

                                                                    <div className="space-y-8">
                                                                        {/* Section A: Traditional Business */}
                                                                        <div className="space-y-3 group">
                                                                            <div className="flex items-center gap-3">
                                                                                <span className="text-base lg:text-lg font-urdu font-bold text-text-TERTIARY bg-text-TERTIARY/10 px-3 py-1 rounded-lg">
                                                                                    {answer.headers[0]}
                                                                                </span>
                                                                                <div className="h-px flex-1 bg-border/20" />
                                                                            </div>
                                                                            <p className="text-xl font-urdu leading-[2.2] text-text-SECONDARY/90 pr-4 border-r-2 border-border/20">
                                                                                {row[0]}
                                                                            </p>
                                                                        </div>

                                                                        {/* Section B: Forex (Focal Point) */}
                                                                        <div className="relative p-5 rounded-2xl bg-brand-primary/[0.03] border border-brand-primary/10 group">
                                                                            <div className="relative z-10 space-y-4">
                                                                                <div className="flex items-center gap-3">
                                                                                    <span className="text-base lg:text-lg font-urdu font-bold text-brand-primary bg-brand-primary/10 px-3 py-1 rounded-lg ring-1 ring-brand-primary/20">
                                                                                        {answer.headers[1]}
                                                                                    </span>
                                                                                    <div className="h-px flex-1 bg-brand-primary/20" />
                                                                                </div>
                                                                                <p className="text-2xl font-urdu leading-[2.2] text-brand-primary font-medium pr-4 border-r-2 border-brand-primary/30">
                                                                                    {row[1].split(/(\s+)/).map((part: string, pIdx: number) => {
                                                                                        if (part.toLowerCase() === "buy") return <span key={pIdx} className="text-green-500 font-bold font-sans mx-1 text-2xl lg:text-3xl">{part}</span>;
                                                                                        if (part.toLowerCase() === "sell") return <span key={pIdx} className="text-red-500 font-bold font-sans mx-1 text-2xl lg:text-3xl">{part}</span>;
                                                                                        return part;
                                                                                    })}
                                                                                </p>
                                                                            </div>
                                                                            {/* Background Glow */}
                                                                            <div className="absolute top-0 left-0 w-32 h-32 bg-brand-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl group-hover:bg-brand-primary/10 transition-colors" />
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                        {answer.postText && (
                                                            <div className="text-text-SECONDARY/70 text-xl lg:text-3xl leading-[2.4] font-urdu tracking-wide mt-8 border-t border-border/10 pt-6">
                                                                {answer.postText.split('\n').map((line, idx) => (
                                                                    <div key={idx}>{line}</div>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                ) : (
                                                    <div className="text-text-SECONDARY/70 text-xl lg:text-3xl leading-[2.4] font-urdu tracking-wide space-y-4">
                                                        {(answer as string).split('\n').map((line, idx) => (
                                                            <div key={idx}>{line}</div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {visuals && (
                                            <div className="flex flex-wrap justify-center gap-6 mt-6 pt-6 border-t border-border/10">
                                                {visuals.map((visual: any, idx: number) => (
                                                    <div key={idx} className={`flex flex-col gap-3 group/visual cursor-pointer w-full ${visual.wide ? 'md:w-[65%]' : 'md:w-[45%]'}`}>
                                                        <div className={`relative ${visual.wide ? 'aspect-[16/9]' : 'aspect-video'} w-full overflow-hidden rounded-2xl bg-bg-SURFACE border border-border/40 transition-all duration-500 group-hover/visual:shadow-2xl group-hover/visual:border-brand-primary/30 group-hover/visual:scale-[1.02]`}>
                                                            <img
                                                                src={visual.src}
                                                                alt={visual.labelEn}
                                                                className="w-full h-full object-contain transition-transform duration-700 group-hover/visual:scale-110 p-4"
                                                                loading="lazy"
                                                            />
                                                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover/visual:opacity-100 transition-opacity" />
                                                        </div>
                                                        <div className="flex flex-col items-center text-center gap-3 mt-2">
                                                            <span className="text-sm font-semibold text-text-PRIMARY/80 tracking-wide uppercase leading-relaxed">{visual.labelEn}</span>
                                                            <span className="text-xl lg:text-2xl font-urdu text-text-SECONDARY leading-relaxed" dir="rtl">{visual.labelUr}</span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </QuestionCard>
            ))}
        </div>
    );
}
