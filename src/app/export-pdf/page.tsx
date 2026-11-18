"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Printer, Download, Eye, EyeOff, Sparkles, BookOpen, Layers } from "lucide-react";
import { PdfCourseDocument } from "@/components/pdf/PdfCourseDocument";
import { getAllChapters } from "@/lib/curriculum-data";

function ExportPdfContent() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const initialChapter = searchParams.get("chapter") || "all";
    const initialImages = searchParams.get("images") !== "false";
    const autoPrint = searchParams.get("autoPrint") === "true";

    const [activeChapter, setActiveChapter] = useState<number | "all">(
        initialChapter === "all" ? "all" : (Number(initialChapter) || "all")
    );
    const [showImages, setShowImages] = useState<boolean>(initialImages);
    const [hasAutoPrinted, setHasAutoPrinted] = useState<boolean>(false);

    const chapters = getAllChapters();

    // Auto-trigger print dialog after fonts and images are ready
    useEffect(() => {
        if (autoPrint && !hasAutoPrinted) {
            const timer = setTimeout(async () => {
                if (typeof window !== "undefined") {
                    if (document.fonts) {
                        await document.fonts.ready;
                    }
                    // Wait for any pending images
                    const imgs = Array.from(document.querySelectorAll("img"));
                    await Promise.all(
                        imgs.map((img) => {
                            if (img.complete) return Promise.resolve();
                            return new Promise((res) => {
                                img.onload = res;
                                img.onerror = res;
                            });
                        })
                    );
                    window.print();
                    setHasAutoPrinted(true);
                }
            }, 800);

            return () => clearTimeout(timer);
        }
    }, [autoPrint, hasAutoPrinted]);

    const handleChapterChange = (ch: number | "all") => {
        setActiveChapter(ch);
        if (typeof window !== "undefined") {
            const url = new URL(window.location.href);
            url.searchParams.set("chapter", String(ch));
            window.history.replaceState({}, "", url.toString());
        }
    };

    const handleToggleImages = () => {
        const next = !showImages;
        setShowImages(next);
        if (typeof window !== "undefined") {
            const url = new URL(window.location.href);
            url.searchParams.set("images", String(next));
            window.history.replaceState({}, "", url.toString());
        }
    };

    // Handle Print
    const handlePrint = () => {
        if (typeof window !== "undefined") {
            window.print();
        }
    };

    return (
        <main className="min-h-screen bg-stone-100/70 text-stone-900 pb-20 print:bg-white print:p-0 print:m-0">
            {/* Screen-Only Control Toolbar */}
            <div className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-xs px-4 py-3 sm:px-8">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    {/* Left: Back Link & Title */}
                    <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-start">
                        <Link
                            href="/roadmap"
                            className="inline-flex items-center gap-2 text-stone-600 hover:text-sky-600 font-sans text-sm font-medium transition-colors group"
                        >
                            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                            <span>Roadmap</span>
                        </Link>

                        <div className="h-4 w-px bg-stone-200 hidden md:block" />

                        <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-stone-900 font-sans">
                                PDF Export Studio
                            </span>
                            <span className="text-xs text-stone-400 hidden sm:inline">
                                • A4 Print Preview
                            </span>
                        </div>
                    </div>

                    {/* Center: Chapter Tabs Selector */}
                    <div className="flex items-center gap-1.5 p-1 bg-stone-100 rounded-2xl border border-stone-200/60 overflow-x-auto max-w-full">
                        <button
                            onClick={() => handleChapterChange("all")}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold font-sans transition-all whitespace-nowrap ${
                                activeChapter === "all"
                                    ? "bg-white text-sky-600 shadow-xs border border-stone-200/60"
                                    : "text-stone-600 hover:text-stone-900"
                            }`}
                        >
                            Full Course (Ch 1–3)
                        </button>

                        {chapters.map((ch) => (
                            <button
                                key={ch.chapterNumber}
                                onClick={() => handleChapterChange(ch.chapterNumber)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold font-sans transition-all whitespace-nowrap ${
                                    activeChapter === ch.chapterNumber
                                        ? "bg-white text-sky-600 shadow-xs border border-stone-200/60"
                                        : "text-stone-600 hover:text-stone-900"
                                }`}
                            >
                                Ch {ch.chapterNumber}
                            </button>
                        ))}
                    </div>

                    {/* Right: Toggle Images & Print Action */}
                    <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                        {/* Toggle Images */}
                        <button
                            onClick={handleToggleImages}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-200 text-xs font-semibold text-stone-700 bg-white hover:bg-stone-50 transition-colors"
                            title={showImages ? "Hide visuals to save ink" : "Show embedded visuals"}
                        >
                            {showImages ? (
                                <>
                                    <Eye className="w-3.5 h-3.5 text-sky-600" />
                                    <span>Visuals: On</span>
                                </>
                            ) : (
                                <>
                                    <EyeOff className="w-3.5 h-3.5 text-stone-400" />
                                    <span>Visuals: Off</span>
                                </>
                            )}
                        </button>

                        {/* Print / Save PDF Button */}
                        <button
                            onClick={handlePrint}
                            className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs shadow-sm shadow-sky-500/20 active:scale-[0.98] transition-all font-sans"
                        >
                            <Printer className="w-4 h-4" />
                            <span>Save as PDF / Print</span>
                        </button>
                    </div>
                </div>

                {/* Helpful Print Tip Bar */}
                <div className="max-w-6xl mx-auto mt-2 pt-2 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-500 gap-1">
                    <div className="flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-sky-500 flex-shrink-0" />
                        <span>
                            <strong>Tip:</strong> In the browser print dialog, set <strong>Destination</strong> to &quot;Save as PDF&quot; and check <strong>&quot;Background graphics&quot;</strong> for full color beauty.
                        </span>
                    </div>
                    <div className="font-urdu text-xs text-sky-700" dir="rtl">
                        پرنٹ ونڈو میں &quot;Save as PDF&quot; منتخب کر کے محفوظ کریں۔
                    </div>
                </div>
            </div>

            {/* Document Preview Canvas */}
            <div className="px-4 py-8 sm:py-12 print:p-0 print:m-0">
                <PdfCourseDocument
                    chapterTarget={activeChapter}
                    showImages={showImages}
                />
            </div>
        </main>
    );
}

export default function ExportPdfPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen flex items-center justify-center bg-stone-50 text-stone-500 font-sans">
                    <div className="flex flex-col items-center gap-3">
                        <div className="w-8 h-8 rounded-full border-2 border-sky-500 border-t-transparent animate-spin" />
                        <span className="text-sm font-medium">Preparing High-Fidelity PDF...</span>
                    </div>
                </div>
            }
        >
            <ExportPdfContent />
        </Suspense>
    );
}
