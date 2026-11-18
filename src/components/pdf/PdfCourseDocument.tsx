"use client";

import { useMemo } from "react";
import {
    getAllChapters,
    getChapterByNumber,
    getFullCourseStats,
    type ChapterMeta,
} from "@/lib/curriculum-data";
import { PdfCoverPage } from "./PdfCoverPage";
import { PdfTableOfContents } from "./PdfTableOfContents";
import { PdfChapterHeader } from "./PdfChapterHeader";
import { PdfChapterSummary } from "./PdfChapterSummary";
import { PdfQuestionItem } from "./PdfQuestionItem";
import { PdfPracticePack } from "./PdfPracticePack";
import { PdfCertificate } from "./PdfCertificate";

interface PdfCourseDocumentProps {
    chapterTarget?: number | "all";
    showImages?: boolean;
}

export function PdfCourseDocument({ chapterTarget = "all", showImages = true }: PdfCourseDocumentProps) {
    const isFullCourse = chapterTarget === "all";

    const chaptersToRender: ChapterMeta[] = useMemo(() => {
        if (isFullCourse) {
            return getAllChapters();
        }
        const single = getChapterByNumber(Number(chapterTarget));
        return single ? [single] : [];
    }, [isFullCourse, chapterTarget]);

    const stats = useMemo(() => getFullCourseStats(), []);
    const singleChapter = !isFullCourse ? chaptersToRender[0] : undefined;

    return (
        <div className="pdf-document w-full max-w-[900px] mx-auto bg-white font-sans text-stone-900 print:max-w-none print:w-full">
            {/* 1. Cover Page (Bare page, no running header) */}
            <PdfCoverPage
                chapter={singleChapter}
                isFullCourse={isFullCourse}
                stats={stats}
            />

            {/* 2. Table of Contents & Syllabus Blueprint */}
            <PdfTableOfContents
                chapters={chaptersToRender}
                isFullCourse={isFullCourse}
            />

            {/* 3. Chapters & Question Items (Hooks into named page headers: ch-1, ch-2, ch-3) */}
            <div className="space-y-6 print:space-y-0">
                {chaptersToRender.map((ch, chIdx) => (
                    <section key={ch.chapterNumber} className={`chapter-container ch-${ch.chapterNumber}`}>
                        {/* Chapter Banner */}
                        <PdfChapterHeader
                            chapter={ch}
                            isMultiChapter={isFullCourse && chIdx > 0}
                        />

                        {/* Chapter Sections */}
                        <div className="space-y-4 print:space-y-2">
                            {ch.sections.map((section, sIdx) => (
                                <PdfQuestionItem
                                    key={section.id || sIdx}
                                    section={section}
                                    sectionIndex={sIdx}
                                    showImages={showImages}
                                />
                            ))}
                        </div>

                        {/* Chapter Key Takeaways Milestone */}
                        <PdfChapterSummary chapterNumber={ch.chapterNumber} />
                    </section>
                ))}
            </div>

            {/* 4. Actionable Practice Pack (Position Sizing Formula, 2x2 Order Matrix & 12-Row Trade Log) */}
            <PdfPracticePack />

            {/* 5. Official Certificate of Completion with Real Verification QR Code */}
            <PdfCertificate
                certificateId={
                    isFullCourse
                        ? "SWLI-2026-FX-ALL"
                        : `SWLI-2026-FX-CH0${singleChapter?.chapterNumber || 1}`
                }
            />
        </div>
    );
}
