import { describe, it, expect } from "vitest";
import {
    getAllChapters,
    getChapterByNumber,
    getChapterBySlug,
    getFullCourseStats,
    COURSE_01_SECTIONS,
    COURSE_02_SECTIONS,
    COURSE_03_SECTIONS,
} from "../../src/lib/curriculum-data";

describe("Curriculum Data Layer", () => {
    it("should provide exactly 3 chapters", () => {
        const chapters = getAllChapters();
        expect(chapters).toHaveLength(3);
        expect(chapters[0].chapterNumber).toBe(1);
        expect(chapters[1].chapterNumber).toBe(2);
        expect(chapters[2].chapterNumber).toBe(3);
    });

    it("Chapter 1 (Introduction to Markets) should have 5 sections and bilingual titles", () => {
        const ch1 = getChapterByNumber(1);
        expect(ch1).toBeDefined();
        expect(ch1?.slug).toBe("intro");
        expect(ch1?.titleEn).toBe("Introduction to Markets");
        expect(ch1?.titleUr).toBe("مارکیٹوں کا تعارف");
        expect(ch1?.sections).toHaveLength(5);
        expect(COURSE_01_SECTIONS).toHaveLength(5);

        ch1?.sections.forEach(sec => {
            expect(sec.titleEn.length).toBeGreaterThan(3);
            expect(sec.titleUr.length).toBeGreaterThan(3);
            expect(sec.contentEn.length).toBeGreaterThan(0);
            expect(sec.contentUr.length).toBeGreaterThan(0);
        });
    });

    it("Chapter 2 (Basic Forex Course) should have 13 sections with answers and tables", () => {
        const ch2 = getChapterByNumber(2);
        expect(ch2).toBeDefined();
        expect(ch2?.slug).toBe("lesson-01-intro-forex");
        expect(ch2?.sections).toHaveLength(13);
        expect(COURSE_02_SECTIONS).toHaveLength(13);

        const tableSections = ch2?.sections.filter(s =>
            s.answersUr?.some(a => typeof a === "object" && "isTable" in a && a.isTable)
        );
        expect(tableSections?.length).toBeGreaterThan(1);
    });

    it("Chapter 3 (New Basic Forex Course) should have 14 sections with 70 questions", () => {
        const ch3 = getChapterByNumber(3);
        expect(ch3).toBeDefined();
        expect(ch3?.slug).toBe("new-basic-course");
        expect(ch3?.sections).toHaveLength(14);
        expect(COURSE_03_SECTIONS).toHaveLength(14);

        let qCount = 0;
        ch3?.sections.forEach(sec => {
            expect(sec.contentEn).toHaveLength(5);
            expect(sec.contentUr).toHaveLength(5);
            qCount += sec.contentEn.length;
        });
        expect(qCount).toBe(70);
    });

    it("should fetch chapters by slug correctly", () => {
        expect(getChapterBySlug("intro")?.chapterNumber).toBe(1);
        expect(getChapterBySlug("lesson-01-intro-forex")?.chapterNumber).toBe(2);
        expect(getChapterBySlug("new-basic-course")?.chapterNumber).toBe(3);
        expect(getChapterBySlug("technical-analysis")?.chapterNumber).toBe(3);
        expect(getChapterBySlug("non-existent")).toBeUndefined();
    });

    it("should compute full course stats correctly", () => {
        const stats = getFullCourseStats();
        expect(stats.totalChapters).toBe(3);
        expect(stats.totalSections).toBe(5 + 13 + 14);
        expect(stats.totalQuestions).toBeGreaterThan(100);
    });
});
