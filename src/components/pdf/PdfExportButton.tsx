"use client";

import { useState } from "react";
import { Download, FileDown } from "lucide-react";
import { PdfExportModal } from "./PdfExportModal";

interface PdfExportButtonProps {
    chapterNumber?: number;
    chapterTitle?: string;
    chapterUrdu?: string;
    variant?: "header" | "roadmap" | "compact";
    defaultTarget?: "chapter" | "all";
}

export function PdfExportButton({
    chapterNumber = 1,
    chapterTitle = "Current Chapter",
    chapterUrdu = "یہ چیپٹر",
    variant = "header",
    defaultTarget,
}: PdfExportButtonProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const resolvedDefaultTarget = defaultTarget ?? (variant === "roadmap" ? "all" : "chapter");

    const openModal = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsModalOpen(true);
    };

    if (variant === "roadmap") {
        return (
            <>
                <button
                    type="button"
                    onClick={openModal}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm shadow-md shadow-sky-500/20 hover:shadow-lg hover:shadow-sky-500/30 active:scale-[0.98] transition-all font-sans cursor-pointer group"
                    title="Download complete course PDF"
                >
                    <FileDown className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
                    <span>Download Course PDF</span>
                    <span className="hidden sm:inline-block font-urdu text-base border-l border-white/20 pl-2.5 ml-1" dir="rtl">
                        پی ڈی ایف ڈاؤن لوڈ
                    </span>
                </button>

                <PdfExportModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    currentChapterNumber={chapterNumber}
                    currentChapterTitle={chapterTitle}
                    currentChapterUrdu={chapterUrdu}
                    defaultTarget={resolvedDefaultTarget}
                />
            </>
        );
    }

    if (variant === "compact") {
        return (
            <>
                <button
                    type="button"
                    onClick={openModal}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 text-xs font-semibold text-stone-600 hover:text-sky-600 hover:border-sky-300 bg-white hover:bg-sky-50/50 transition-colors shadow-2xs cursor-pointer"
                    title="Export Chapter as PDF"
                >
                    <Download className="w-3.5 h-3.5" />
                    <span>PDF</span>
                </button>

                <PdfExportModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    currentChapterNumber={chapterNumber}
                    currentChapterTitle={chapterTitle}
                    currentChapterUrdu={chapterUrdu}
                    defaultTarget={resolvedDefaultTarget}
                />
            </>
        );
    }

    // Default: 'header' variant for lesson page headers
    return (
        <>
            <button
                type="button"
                onClick={openModal}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-stone-200 bg-white hover:bg-sky-50 hover:border-sky-300 text-stone-700 hover:text-sky-700 font-semibold text-xs transition-all shadow-2xs active:scale-[0.98] font-sans cursor-pointer group"
                title="Export this lesson or the entire course as PDF"
            >
                <FileDown className="w-4 h-4 text-sky-600 transition-transform group-hover:-translate-y-0.5" />
                <span>Export PDF</span>
            </button>

            <PdfExportModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                currentChapterNumber={chapterNumber}
                currentChapterTitle={chapterTitle}
                currentChapterUrdu={chapterUrdu}
                defaultTarget={resolvedDefaultTarget}
            />
        </>
    );
}
