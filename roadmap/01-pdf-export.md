# 📍 Task: PDF Export System for All Three Chapters & Full Master Course

## 🎯 Objective
Provide high-fidelity, modern PDF export for Chapter 1, Chapter 2, Chapter 3, and the Full Master Course with perfect bilingual typography (Plus Jakarta Sans & Gulzar), pacing, graceful image handling, and intuitive export buttons.

## 🧠 Context
- Rule: Use Gulzar for Urdu (`font-urdu`, `leading-[2.2]`, RTL).
- Rule: Use Plus Jakarta Sans for English (`font-sans`).
- Rule: Clean study mode palette (White, Stone 50/100/200/900, Sky 500 accent).
- Rule: Pacing with `break-inside: avoid` on question units to avoid awkward page breaks.
- Rule: Graceful degradation for images (`onError` skipping, plus optional toggle).
- Rule: Full course master PDF combining all three chapters with cover page and TOC.
- Rule: Strictly type-safe, no `any`.
- Rule: Test with Vitest (unit & component tests).

## 🧪 Verification Plan
- [x] Test 1: Curriculum data layer provides Chapter 1, Chapter 2, Chapter 3 and Full Course data
- [x] Test 2: Unit tests for section counts, questions, and bilingual titles across all 3 chapters
- [x] Test 3: PDF Document component rendering tests with pacing and print classes
- [x] Test 4: Visuals graceful fallback handling (no broken image cards)
- [x] Test 5: Next.js build passes cleanly without type errors
