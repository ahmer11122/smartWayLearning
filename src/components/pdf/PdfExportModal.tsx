"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, FileText, BookOpen, Sparkles, X, Check, Image as ImageIcon } from "lucide-react";
import Link from "next/link";

interface PdfExportModalProps {
    isOpen: boolean;
    onClose: () => void;
    currentChapterNumber?: number;
    currentChapterTitle?: string;
    currentChapterUrdu?: string;
}

export function PdfExportModal({
    isOpen,
    onClose,
    currentChapterNumber = 1,
    currentChapterTitle = "This Chapter",
    currentChapterUrdu = "یہ چیپٹر",
}: PdfExportModalProps) {
    const [selectedTarget, setSelectedTarget] = useState<"chapter" | "all">("chapter");
    const [includeImages, setIncludeImages] = useState<boolean>(true);

    if (!isOpen) return null;

    const downloadPath = selectedTarget === "all"
        ? "/downloads/smartway-forex-master-course.pdf"
        : `/downloads/smartway-forex-chapter-0${currentChapterNumber}.pdf`;

    const previewUrl = `/export-pdf?chapter=${selectedTarget === "all" ? "all" : currentChapterNumber}&images=${includeImages}`;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm transition-opacity"
                />

                {/* Modal Window */}
                <motion.div
                    initial={{ scale: 0.95, opacity: 0, y: 10 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 10 }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white border border-stone-200 shadow-2xl p-6 sm:p-8 text-stone-900 z-10"
                >
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
                        aria-label="Close dialog"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    {/* Modal Header */}
                    <div className="space-y-2 pb-6 border-b border-stone-100">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 text-stone-700 text-xs font-bold uppercase tracking-wider border border-stone-200 font-sans">
                            <Sparkles className="w-3.5 h-3.5 text-stone-600" />
                            <span>Academic PDF Edition</span>
                        </div>
                        <h3 className="text-2xl font-bold font-sans text-stone-900">
                            Download Course Manual
                        </h3>
                        <p className="font-urdu text-xl text-stone-800 font-semibold" dir="rtl" lang="ur">
                            پی ڈی ایف ڈاؤن لوڈ اور ایکسپورٹ
                        </p>
                        <p className="text-xs text-stone-500 font-sans leading-relaxed">
                            Pre-rendered high-fidelity textbook edition formatted for A4 printing with running headers, practice pack, and verification record.
                        </p>
                    </div>

                    {/* Scope Selector Options */}
                    <div className="py-6 space-y-3">
                        <div className="text-xs font-bold uppercase tracking-wider text-stone-400 font-sans">
                            Select Edition
                        </div>

                        {/* Option 1: Current Chapter */}
                        <div
                            onClick={() => setSelectedTarget("chapter")}
                            className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3.5 ${
                                selectedTarget === "chapter"
                                    ? "bg-stone-50 border-stone-900 shadow-xs"
                                    : "bg-white border-stone-200 hover:border-stone-300"
                            }`}
                        >
                            <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center border transition-colors ${
                                selectedTarget === "chapter" ? "border-stone-900 bg-stone-900 text-white" : "border-stone-300 bg-white"
                            }`}>
                                {selectedTarget === "chapter" && <Check className="w-3 h-3 stroke-[3]" />}
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                    <span className="font-bold font-sans text-sm text-stone-900">
                                        Chapter 0{currentChapterNumber}: {currentChapterTitle}
                                    </span>
                                    <span className="font-urdu text-base text-stone-800 font-medium" dir="rtl" lang="ur">
                                        {currentChapterUrdu}
                                    </span>
                                </div>
                                <p className="text-xs text-stone-500 mt-1">
                                    Download this single chapter study manual (includes practice pack &amp; certificate).
                                </p>
                            </div>
                        </div>

                        {/* Option 2: Full Course */}
                        <div
                            onClick={() => setSelectedTarget("all")}
                            className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3.5 ${
                                selectedTarget === "all"
                                    ? "bg-stone-50 border-stone-900 shadow-xs"
                                    : "bg-white border-stone-200 hover:border-stone-300"
                            }`}
                        >
                            <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center border transition-colors ${
                                selectedTarget === "all" ? "border-stone-900 bg-stone-900 text-white" : "border-stone-300 bg-white"
                            }`}>
                                {selectedTarget === "all" && <Check className="w-3 h-3 stroke-[3]" />}
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                    <span className="font-bold font-sans text-sm text-stone-900 flex items-center gap-1.5">
                                        <span>Full Master Course (All 3 Chapters)</span>
                                        <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-stone-200 text-stone-800">
                                            COMPLETE
                                        </span>
                                    </span>
                                    <span className="font-urdu text-base text-stone-800 font-medium" dir="rtl" lang="ur">
                                        مکمل کورس (تینوں ابواب)
                                    </span>
                                </div>
                                <p className="text-xs text-stone-500 mt-1">
                                    Complete 42-page textbook manual: Fundamentals, Forex Basics, MT5 Execution, Practice Pack &amp; Certificate.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <a
                            href={previewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={onClose}
                            className="text-xs font-semibold text-stone-500 hover:text-stone-900 font-sans underline"
                        >
                            Open Browser Print Preview
                        </a>

                        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                            <button
                                onClick={onClose}
                                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-stone-600 hover:bg-stone-100 transition-colors font-sans"
                            >
                                Close
                            </button>

                            <a
                                href={downloadPath}
                                download
                                onClick={onClose}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-semibold text-sm shadow-md active:scale-[0.98] transition-all font-sans"
                            >
                                <Download className="w-4 h-4" />
                                <span>Instant Download PDF</span>
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
