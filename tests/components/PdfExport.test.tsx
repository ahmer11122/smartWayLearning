import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PdfCoverPage } from "@/components/pdf/PdfCoverPage";
import { PdfTableOfContents } from "@/components/pdf/PdfTableOfContents";
import { PdfQuestionItem } from "@/components/pdf/PdfQuestionItem";
import { PdfCourseDocument } from "@/components/pdf/PdfCourseDocument";
import { PdfExportModal } from "@/components/pdf/PdfExportModal";
import { CHAPTERS_META } from "@/lib/curriculum-data";

describe("PDF Export Components", () => {
    describe("PdfCoverPage", () => {
        it("should render full course cover page with master title and Urdu title", () => {
            render(
                <PdfCoverPage
                    isFullCourse={true}
                    stats={{ totalChapters: 3, totalSections: 32, totalQuestions: 140 }}
                />
            );

            expect(screen.getByText(/Complete Forex Trading Master Curriculum/i)).toBeInTheDocument();
            expect(screen.getByText(/اسمارٹ وے مکمل فاریکس ٹریڈنگ نصاب/i)).toBeInTheDocument();
            expect(screen.getAllByText(/Smart Way/i).length).toBeGreaterThan(0);
            expect(screen.getAllByText(/Learning Institute/i).length).toBeGreaterThan(0);
            expect(screen.getByText(/32 Topics/i)).toBeInTheDocument();
        });

        it("should render single chapter cover page with specific chapter info", () => {
            const ch1 = CHAPTERS_META[0];
            render(
                <PdfCoverPage
                    chapter={ch1}
                    isFullCourse={false}
                />
            );

            expect(screen.getByText(/Introduction to Markets/i)).toBeInTheDocument();
            expect(screen.getByText(/مارکیٹوں کا تعارف/i)).toBeInTheDocument();
            expect(screen.getByText(/5 Topics/i)).toBeInTheDocument();
        });
    });

    describe("PdfTableOfContents", () => {
        it("should render TOC for all 3 chapters", () => {
            render(<PdfTableOfContents chapters={CHAPTERS_META} isFullCourse={true} />);

            expect(screen.getByText(/Table of Contents/i)).toBeInTheDocument();
            expect(screen.getByText(/فہرستِ عنوانات/i)).toBeInTheDocument();
            expect(screen.getByRole("heading", { name: "Introduction to Markets" })).toBeInTheDocument();
            expect(screen.getByRole("heading", { name: "Basic Forex Course" })).toBeInTheDocument();
            expect(screen.getByRole("heading", { name: "New Basic Forex Course" })).toBeInTheDocument();
        });
    });

    describe("PdfQuestionItem", () => {
        const mockSection = {
            id: "test-sec",
            titleEn: "01. Introduction to Forex Market",
            titleUr: "۰۱ : فاریکس مارکیٹ کا تعارف",
            contentEn: ["1. What is Forex and how to Buy/Sell?"],
            contentUr: ["۱۔ فاریکس کیا ہے اور بائے یا سیل کیسے کریں؟"],
            answersUr: ["فاریکس مارکیٹ میں Buy یا Sell کے ذریعے منافع کمایا جاتا ہے۔"],
            visualsMap: {
                0: [{ src: "/assets/visuals/forex-real-mandi.webp", labelEn: "Global Forex Market", labelUr: "عالمی فاریکس مارکیٹ" }]
            }
        };

        it("should render English and Urdu question titles", () => {
            render(<PdfQuestionItem section={mockSection} sectionIndex={0} showImages={true} />);

            expect(screen.getByText(/01\. Introduction to Forex Market/i)).toBeInTheDocument();
            expect(screen.getByText(/۰۱ : فاریکس مارکیٹ کا تعارف/i)).toBeInTheDocument();
            expect(screen.getByText(/What is Forex and how to Buy\/Sell\?/i)).toBeInTheDocument();
        });

        it("should render Buy/Sell syntax colored tokens", () => {
            render(<PdfQuestionItem section={mockSection} sectionIndex={0} showImages={true} />);

            expect(screen.getByText("Buy")).toBeInTheDocument();
            expect(screen.getByText("Sell")).toBeInTheDocument();
        });

        it("should render visual illustration when showImages is true", () => {
            render(<PdfQuestionItem section={mockSection} sectionIndex={0} showImages={true} />);

            expect(screen.getByAltText("Global Forex Market")).toBeInTheDocument();
        });

        it("should not render visual illustration when showImages is false", () => {
            render(<PdfQuestionItem section={mockSection} sectionIndex={0} showImages={false} />);

            expect(screen.queryByAltText("Global Forex Market")).not.toBeInTheDocument();
        });

        it("should hide visual on image error without breaking the layout", () => {
            render(<PdfQuestionItem section={mockSection} sectionIndex={0} showImages={true} />);

            const img = screen.getByAltText("Global Forex Market");
            fireEvent.error(img);

            expect(screen.queryByAltText("Global Forex Market")).not.toBeInTheDocument();
        });
    });

    describe("PdfCourseDocument", () => {
        it("should render all 3 chapters in full course mode", () => {
            render(<PdfCourseDocument chapterTarget="all" showImages={true} />);

            expect(screen.getByText(/Complete Forex Trading Master Curriculum/i)).toBeInTheDocument();
            expect(screen.getByText(/Student Study & Completion Record/i)).toBeInTheDocument();
        }, 15000);

        it("should render only Chapter 1 when chapterTarget is 1", () => {
            render(<PdfCourseDocument chapterTarget={1} showImages={true} />);

            expect(screen.getAllByText(/Introduction to Markets/i).length).toBeGreaterThan(0);
            expect(screen.queryByText(/02\. Basic Forex Course/i)).not.toBeInTheDocument();
        });
    });

    describe("PdfExportModal", () => {
        it("should portal dialog to document.body and respect defaultTarget", () => {
            const onClose = vi.fn();
            const parentClick = vi.fn();

            const { container } = render(
                <div onClick={parentClick}>
                    <PdfExportModal
                        isOpen={true}
                        onClose={onClose}
                        currentChapterNumber={2}
                        currentChapterTitle="Basic Forex Course"
                        defaultTarget="all"
                    />
                </div>
            );

            // Should NOT be trapped inside parent container DOM
            expect(container.querySelector('[role="dialog"]')).toBeNull();

            // Should be portaled directly into document.body
            const dialog = screen.getByRole("dialog");
            expect(dialog).toBeInTheDocument();

            // Should default to full master course link when defaultTarget="all"
            const downloadLink = screen.getByRole("link", { name: /Instant Download PDF/i });
            expect(downloadLink).toHaveAttribute("href", "/downloads/smartway-forex-master-course.pdf");

            // Clicking inside modal should NOT propagate to parent card handlers
            fireEvent.click(dialog);
            expect(parentClick).not.toHaveBeenCalled();

            // Switching to chapter updates href dynamically
            const chapterBtn = screen.getByRole("button", { name: /Chapter 02: Basic Forex Course/i });
            fireEvent.click(chapterBtn);
            expect(downloadLink).toHaveAttribute("href", "/downloads/smartway-forex-chapter-02.pdf");
        });
    });
});
