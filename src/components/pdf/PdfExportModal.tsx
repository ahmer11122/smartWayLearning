"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Sparkles, X, Check } from "lucide-react";

interface PdfExportModalProps {
    isOpen: boolean;
    onClose: () => void;
    currentChapterNumber?: number;
    currentChapterTitle?: string;
    currentChapterUrdu?: string;
    defaultTarget?: "chapter" | "all";
}

export function PdfExportModal({
    isOpen,
    onClose,
    currentChapterNumber = 1,
    currentChapterTitle = "This Chapter",
    currentChapterUrdu = "یہ چیپٹر",
    defaultTarget = "chapter",
}: PdfExportModalProps) {
    const [selectedTarget, setSelectedTarget] = useState<"chapter" | "all">(defaultTarget);
    const [includeImages] = useState<boolean>(true);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (isOpen) {
            setSelectedTarget(defaultTarget);
        }
    }, [isOpen, defaultTarget]);

    // Lock body scroll and listen for Escape while modal is open
    useEffect(() => {
        if (!isOpen) return;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                onClose();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!mounted) return null;

    const downloadPath = selectedTarget === "all"
        ? "/downloads/smartway-forex-master-course.pdf"
        : `/downloads/smartway-forex-chapter-0${currentChapterNumber}.pdf`;

    const previewUrl = `/export-pdf?chapter=${selectedTarget === "all" ? "all" : currentChapterNumber}&images=${includeImages}`;

    const modalMarkup = (
        <AnimatePresence>
            {isOpen && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="pdf-export-modal-title"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        onClick={(e) => {
                            e.stopPropagation();
                            onClose();
                        }}
                        className="fixed inset-0 bg-stone-900/60"
                    />

                    {/* Modal Window */}
                    <motion.div
                        initial={{ scale: 0.96, opacity: 0, y: 8 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.96, opacity: 0, y: 8, transition: { duration: 0.14 } }}
                        transition={{ type: "spring", damping: 28, stiffness: 320 }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-xl overflow-hidden rounded-3xl bg-white border border-stone-200 shadow-2xl p-6 sm:p-8 text-stone-900 z-10"
                    >
                        {/* Close Button */}
                        <button
                            type="button"
                            onClick={onClose}
                            className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
                            aria-label="Close dialog"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* Modal Header */}
                        <div className="space-y-2 pb-5 border-b border-stone-100">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 text-stone-700 text-xs font-bold uppercase tracking-wider border border-stone-200 font-sans">
                                <Sparkles className="w-3.5 h-3.5 text-stone-600" />
                                <span>Academic PDF Edition</span>
                            </div>
                            <h3 id="pdf-export-modal-title" className="text-2xl font-bold font-sans text-stone-900">
                                Download Course Manual
                            </h3>
                            <p className="font-urdu text-xl text-stone-800 font-semibold leading-[2.1] pt-1" dir="rtl" lang="ur">
                                پی ڈی ایف ڈاؤن لوڈ اور ایکسپورٹ
                            </p>
                            <p className="text-xs text-stone-500 font-sans leading-relaxed">
                                Pre-rendered high-fidelity textbook edition formatted for A4 printing with running headers, practice pack, and verification record.
                            </p>
                        </div>

                        {/* Scope Selector Options */}
                        <div className="py-5 space-y-3">
                            <div className="text-xs font-bold uppercase tracking-wider text-stone-400 font-sans">
                                Select Edition
                            </div>

                            {/* Option 1: Current Chapter */}
                            <button
                                type="button"
                                onClick={() => setSelectedTarget("chapter")}
                                className={`w-full text-left p-4 rounded-2xl border cursor-pointer transition-colors flex items-start gap-3.5 ${
                                    selectedTarget === "chapter"
                                        ? "bg-stone-50 border-stone-900 shadow-xs"
                                        : "bg-white border-stone-200 hover:border-stone-300"
                                }`}
                            >
                                <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center border transition-colors flex-shrink-0 ${
                                    selectedTarget === "chapter" ? "border-stone-900 bg-stone-900 text-white" : "border-stone-300 bg-white"
                                }`}>
                                    {selectedTarget === "chapter" && <Check className="w-3 h-3 stroke-[3]" />}
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="font-bold font-sans text-sm text-stone-900">
                                            Chapter 0{currentChapterNumber}: {currentChapterTitle}
                                        </span>
                                        <span className="font-urdu text-base text-stone-800 font-medium leading-[1.9] flex-shrink-0" dir="rtl" lang="ur">
                                            {currentChapterUrdu}
                                        </span>
                                    </div>
                                    <p className="text-xs text-stone-500 mt-1">
                                        Download this single chapter study manual (includes practice pack &amp; certificate).
                                    </p>
                                </div>
                            </button>

                            {/* Option 2: Full Course */}
                            <button
                                type="button"
                                onClick={() => setSelectedTarget("all")}
                                className={`w-full text-left p-4 rounded-2xl border cursor-pointer transition-colors flex items-start gap-3.5 ${
                                    selectedTarget === "all"
                                        ? "bg-stone-50 border-stone-900 shadow-xs"
                                        : "bg-white border-stone-200 hover:border-stone-300"
                                }`}
                            >
                                <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center border transition-colors flex-shrink-0 ${
                                    selectedTarget === "all" ? "border-stone-900 bg-stone-900 text-white" : "border-stone-300 bg-white"
                                }`}>
                                    {selectedTarget === "all" && <Check className="w-3 h-3 stroke-[3]" />}
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="font-bold font-sans text-sm text-stone-900 flex items-center gap-1.5 flex-wrap">
                                            <span>Full Master Course (All 3 Chapters)</span>
                                            <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-stone-200 text-stone-800">
                                                COMPLETE
                                            </span>
                                        </span>
                                        <span className="font-urdu text-base text-stone-800 font-medium leading-[1.9] flex-shrink-0" dir="rtl" lang="ur">
                                            مکمل کورس (تینوں ابواب)
                                        </span>
                                    </div>
                                    <p className="text-xs text-stone-500 mt-1">
                                        Complete 3-chapter textbook manual: Fundamentals, Forex Basics, MT5 Execution, Practice Pack &amp; Certificate.
                                    </p>
                                </div>
                            </button>
                        </div>

                        {/* Action Buttons */}
                        <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                            <a
                                href={previewUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={onClose}
                                className="text-xs font-semibold text-stone-500 hover:text-stone-900 font-sans underline whitespace-nowrap"
                            >
                                Open Browser Print Preview
                            </a>

                            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="px-4 py-2.5 rounded-xl text-sm font-semibold text-stone-600 hover:bg-stone-100 transition-colors font-sans cursor-pointer whitespace-nowrap"
                                >
                                    Close
                                </button>

                                <a
                                    href={downloadPath}
                                    download
                                    onClick={onClose}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-semibold text-sm shadow-md active:scale-[0.98] transition-all font-sans whitespace-nowrap"
                                >
                                    <Download className="w-4 h-4 flex-shrink-0" />
                                    <span>Instant Download PDF</span>
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );

    return createPortal(modalMarkup, document.body);
}
