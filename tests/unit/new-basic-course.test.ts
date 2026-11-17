import { describe, it, expect } from "vitest";
import { NEW_BASIC_COURSE_SECTIONS } from "../../src/components/lessons/NewBasicCourseContent";

describe("New Basic Forex Course (14 Topics Curriculum)", () => {
    it("should contain exactly 14 topics corresponding to the 14 PDF pages", () => {
        expect(NEW_BASIC_COURSE_SECTIONS).toHaveLength(14);
    });

    it("should have valid titles for all 14 topics", () => {
        NEW_BASIC_COURSE_SECTIONS.forEach((section) => {
            expect(section.id).toBeDefined();
            expect(section.titleUr.length).toBeGreaterThan(3);
            expect(section.titleEn.length).toBeGreaterThan(3);
        });
    });

    it("should have exactly 5 questions for every topic (total 70 questions)", () => {
        let totalQuestions = 0;
        NEW_BASIC_COURSE_SECTIONS.forEach((section) => {
            expect(section.contentEn).toHaveLength(5);
            expect(section.contentUr).toHaveLength(5);
            expect(section.answersUr).toHaveLength(5);
            totalQuestions += section.contentEn.length;

            section.contentEn.forEach((qEn) => {
                expect(qEn.trim().length).toBeGreaterThan(5);
            });
            section.contentUr.forEach((qUr) => {
                expect(qUr.trim().length).toBeGreaterThan(5);
            });
            section.answersUr?.forEach((ans) => {
                if (typeof ans === "string") {
                    expect(ans.trim().length).toBeGreaterThan(20);
                } else if ("isTable" in ans && ans.isTable) {
                    expect(ans.isTable).toBe(true);
                    expect(ans.headers.length).toBeGreaterThan(1);
                    expect(ans.rows.length).toBeGreaterThan(1);
                } else if ("isProcess" in ans && ans.isProcess) {
                    expect(ans.isProcess).toBe(true);
                    expect(ans.steps.length).toBeGreaterThan(1);
                }
            });
        });

        expect(totalQuestions).toBe(70);
    });

    it("should have visuals mapped to key sections", () => {
        const sectionsWithVisuals = NEW_BASIC_COURSE_SECTIONS.filter(s => !!s.visualsMap);
        expect(sectionsWithVisuals.length).toBeGreaterThan(5);
    });
});
