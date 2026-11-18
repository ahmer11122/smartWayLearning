"use client";

import { Award, CheckCircle, BookOpen, ShieldCheck, Star } from "lucide-react";

interface ChapterSummaryProps {
    chapterNumber: number;
}

const CHAPTER_SUMMARIES: Record<
    number,
    {
        titleEn: string;
        titleUr: string;
        takeaways: { en: string; ur: string }[];
        checklist: { en: string; ur: string }[];
        pitfalls: { en: string; ur: string }[];
        practiceBlueprint?: { label: string; desc: string; ur: string }[];
        goldenRule: string;
    }
> = {
    1: {
        titleEn: "Chapter 01 Milestone & Key Takeaways",
        titleUr: "باب نمبر ۰۱ : اہم خلاصہ اور تصدیقی نکات",
        takeaways: [
            {
                en: "Market Evolution: Traditional markets require physical goods and fixed locations, whereas modern digital Forex operates globally with 24/5 liquidity (Monday–Friday).",
                ur: "روایتی اور ڈیجیٹل منڈیوں کا فرق: روایتی منڈی میں جسمانی مال اور دکان لازمی ہے جبکہ فاریکس میں گھر بیٹھے ۲۴/۵ عالمی منڈی تک رسائی ممکن ہے۔",
            },
            {
                en: "Zero Customer Friction: In Forex trading, you never search for buyers or sellers; you simply execute Buy or Sell orders instantly through your broker.",
                ur: "کسٹمر کی عدم ضرورت: فاریکس میں گاہک تلاش نہیں کرنا پڑتا، صرف ایک کلک پر بائے یا سیل کا فوری سودا ہو جاتا ہے۔",
            },
            {
                en: "Risk & Volatility: High market speed offers rapid opportunities but equally rapid drawdown. Risk awareness is the first foundation of trading.",
                ur: "رسک اور نفع و نقصان کی رفتار: ایک منٹ میں نفع اور نقصان کی صلاحیت کا مطلب ہے کہ رسک کو سنبھالنا اولین ترجیح ہے۔",
            },
        ],
        checklist: [
            { en: "1. Distinguish physical, stock, crypto and forex markets", ur: "تمام چاروں مارکیٹوں کے فرق اور خصوصیات کی واضح پہچان" },
            { en: "2. Understand why customer search is eliminated in forex", ur: "مارکیٹ مائعیت اور آرڈر ایگزیکیوشن کا بنیادی فہم" },
            { en: "3. Commit to never investing without prior training", ur: "بغیر تربیت اور ہنر کے سرمایہ کاری نہ کرنے کا پکا عہد" },
        ],
        pitfalls: [
            { en: "Pitfall: Treating Forex like a gamble or lottery", ur: "خطرناک غلطی: فاریکس کو قسمت کا کھیل یا جوا سمجھنا" },
            { en: "Pitfall: Trading without knowing market trading hours", ur: "خطرناک غلطی: مخصوص سیشنز اور مارکیٹ کے اوقات کا دھیان نہ رکھنا" },
        ],
        goldenRule: "مارکیٹ کے اصول سمجھے بغیر سرمایہ کاری جوئے کے مترادف ہے — پہلے سیکھیں، پھر کمائیں۔",
    },
    2: {
        titleEn: "Chapter 02 Milestone & Technical Blueprint",
        titleUr: "باب نمبر ۰۲ : تکنیکی خلاصہ اور اہم اصول",
        takeaways: [
            {
                en: "Broker & Accounts: Choose regulated, low-spread brokers. Always verify spreads, commission structures, and server latency before depositing.",
                ur: "بروکر کی اہمیت: ہمیشہ ریگولیٹڈ اور کم اسپریڈ والے بروکر کا انتخاب کریں تاکہ لین دین محفوظ اور لاگت کم ترین ہو۔",
            },
            {
                en: "Pips, Spreads & Lot Size: Calculate pip value accurately before entering any trade. Use 0.01 micro lots during early practice to keep risk near zero.",
                ur: "پپس، اسپریڈ اور لاٹ سائز: ٹریڈ لگانے سے پہلے پپ اور اسپریڈ کا حساب لگائیں اور ابتدائی مشق ہمیشہ 0.01 مائیکرو لاٹ سے کریں۔",
            },
            {
                en: "Market Sessions & Volatility: Overlapping London and New York sessions offer maximum movement and tighter spreads for disciplined execution.",
                ur: "ٹریڈنگ سیشنز کا انتخاب: لندن اور نیویارک کے مشترکہ اوقات میں سب سے زیادہ لچک اور کم ترین اسپریڈ ملتا ہے۔",
            },
        ],
        checklist: [
            { en: "1. Base and Quote currency hierarchy mastered", ur: "کرنسی پیئرز، بیس اور کوٹ کرنسی کی پہچان مکمل" },
            { en: "2. Pip value calculation and Spread mechanics verified", ur: "پپ، لاٹ سائز اور اسپریڈ لاگت کا درست حساب کتاب" },
            { en: "3. Major global trading session clocks memorized", ur: "لندن، نیویارک، ٹوکیو اور سڈنی سیشنز کے اوقات ذہن نشین" },
        ],
        pitfalls: [
            { en: "Pitfall: Over-leveraging account with high lot sizes", ur: "خطرناک غلطی: اکاؤنٹ کے بیلنس سے بڑا لاٹ سائز کھولنا" },
            { en: "Pitfall: Entering trades during spread widening hours", ur: "خطرناک غلطی: آدھی رات کے وقت ہائی اسپریڈ میں ٹریڈ لینا" },
        ],
        practiceBlueprint: [
            { label: "Max Risk Per Trade", desc: "1% to 2% of total equity", ur: "کل سرمائے کا زیادہ سے زیادہ ۱ سے ۲ فیصد رسک" },
            { label: "Recommended Pairs", desc: "EUR/USD, GBP/USD, USD/JPY", ur: "ابتدائی ٹریڈنگ کے لیے کم ترین اسپریڈ والے جوڑے" },
            { label: "Minimum Risk:Reward", desc: "1:2 Target Structure", ur: "کم از کم ۱:۲ کا نفع و نقصان تناسب" },
            { label: "Stop Loss Rule", desc: "Non-negotiable on all orders", ur: "ہر آرڈر کے ساتھ لازمی اسٹاپ لاس کا اندراج" },
        ],
        goldenRule: "چھوٹا لاٹ سائز اور محفوظ سرمایہ طویل مدتی کامیابی کا واحد راز ہے۔",
    },
    3: {
        titleEn: "Chapter 03 Milestone & MT5 Execution Mastery",
        titleUr: "باب نمبر ۰۳ : میٹا ٹریڈر ۵ عملی مہارت اور فائنل سمری",
        takeaways: [
            {
                en: "MetaTrader 5 Interface: Seamless navigation across Market Watch, Navigator, Toolbox, and multi-timeframe candlestick chart analysis.",
                ur: "ایم ٹی ۵ کا عملی استعمال: مارکیٹ واچ، ٹول باکس اور مختلف ٹائم فریمز (M15, H1, D1) پر چارٹ کے تجزیہ کی مکمل مشق۔",
            },
            {
                en: "Pending Orders Discipline: Utilize Buy Limit, Sell Limit, Buy Stop, and Sell Stop to enter the market at predefined, high-probability price levels.",
                ur: "پینڈنگ آرڈرز کی افادیت: مارکیٹ کے پیچھے بھاگنے کے بجائے پہلے سے طے شدہ قیمتوں پر لمٹ اور اسٹاپ آرڈرز لگائیں۔",
            },
            {
                en: "Strict Risk-to-Reward Ratio: Never initiate any trade without a confirmed Stop Loss and a minimum 1:2 risk-to-reward target structure.",
                ur: "لازمی رسک ٹو ریوارڈ تناسب: بغیر اسٹاپ لاس کے کوئی پوزیشن نہ کھولیں اور کم از کم 1:2 کا ہدف برقرار رکھیں۔",
            },
        ],
        checklist: [
            { en: "1. MT5 terminal setup and order placement practiced on Demo", ur: "ایم ٹی ۵ ڈیمو پر تمام اقسام کے آرڈرز کی عملی مشق مکمل" },
            { en: "2. All 4 pending order mechanisms clearly understood", ur: "بائے لمٹ، سیل لمٹ، بائے اسٹاپ، سیل اسٹاپ کی حکمت عملی تیار" },
            { en: "3. 100% adherence to Risk Management pledge committed", ur: "لازمی اسٹاپ لاس اور 1:2 رسک ٹو ریوارڈ کی مستقل پابندی" },
        ],
        pitfalls: [
            { en: "Pitfall: Moving Stop Loss further away when losing", ur: "خطرناک غلطی: نقصان میں جاتے ہوئے اسٹاپ لاس کو مزید پیچھے ہٹانا" },
            { en: "Pitfall: Revenge trading after a stopped-out loss", ur: "خطرناک غلطی: جذبات میں آ کر غصے میں فورا دوسری ٹریڈ لگانا" },
        ],
        practiceBlueprint: [
            { label: "Live MT5 Demo Protocol", desc: "Minimum 14 days active demo testing", ur: "حقیقی سرمایہ سے قبل کم از کم ۱۴ دن لائیو ڈیمو مشق" },
            { label: "4 Pending Order Types", desc: "Buy Limit, Sell Limit, Buy Stop, Sell Stop", ur: "تمام چاروں پینڈنگ آرڈرز کی عملی مہارت اور ترتیب" },
            { label: "Multi-Timeframe Sync", desc: "D1/H4 for trend, M15/H1 for entry", ur: "بڑے ٹائم فریم پر رجحان اور چھوٹے ٹائم فریم پر انٹری" },
            { label: "Capital Risk Ceiling", desc: "Strict 1:2 R:R, Max 2% drawdown", ur: "زیادہ سے زیادہ ۲ فیصد رسک اور ۱:۲ نفع کا ہدف" },
        ],
        goldenRule: "منصوبہ بندی + رسک مینجمنٹ + مستقل مزاجی = مستقل منافع بخش ٹریڈر۔",
    },
};

export function PdfChapterSummary({ chapterNumber }: ChapterSummaryProps) {
    const summary = CHAPTER_SUMMARIES[chapterNumber];
    if (!summary) return null;

    return (
        <div className="pdf-avoid-break mt-5 print:mt-3 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-stone-50 via-white to-sky-50/50 border border-stone-200 text-stone-900 shadow-2xs print:shadow-none print:p-3 print:bg-stone-50 space-y-2.5 print:space-y-2">
            {/* Header */}
            <div className="flex items-center justify-between pb-2 border-b border-stone-200">
                <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-emerald-600 text-white flex items-center justify-center font-bold text-xs font-sans">
                        ✓
                    </span>
                    <div>
                        <h4 className="text-xs sm:text-sm font-bold text-stone-900 font-sans">
                            {summary.titleEn}
                        </h4>
                        <span className="text-[9px] text-stone-400 font-sans uppercase tracking-wider">
                            Curriculum Milestone
                        </span>
                    </div>
                </div>

                <div className="font-urdu text-sm sm:text-base font-bold text-sky-700 text-right pr-1" dir="rtl">
                    {summary.titleUr}
                </div>
            </div>

            {/* Core Takeaways */}
            <div className="space-y-1.5">
                {summary.takeaways.map((item, idx) => (
                    <div
                        key={idx}
                        className="p-2 rounded-xl bg-white border border-stone-200/70 space-y-0.5 text-xs"
                    >
                        <div className="font-sans font-bold text-stone-800 text-[10.5px] leading-tight">
                            {item.en}
                        </div>
                        <div className="font-urdu text-xs text-stone-600 leading-[1.7] text-right" dir="rtl">
                            {item.ur}
                        </div>
                    </div>
                ))}
            </div>

            {/* Verification Checklist & Critical Pitfalls to Avoid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {/* Mastery Checklist */}
                <div className="p-2 rounded-xl bg-white/90 border border-emerald-200/60 space-y-1">
                    <div className="flex items-center gap-1.5 text-[9.5px] font-bold text-emerald-800 uppercase tracking-wider font-sans">
                        <CheckCircle className="w-3 h-3 text-emerald-600" />
                        <span>Mastery Checklist</span>
                    </div>
                    <div className="space-y-0.5 text-[10px] text-stone-700">
                        {summary.checklist.map((item, cIdx) => (
                            <div key={cIdx} className="space-y-0.5">
                                <div className="font-medium text-stone-800 font-sans">{item.en}</div>
                                <div className="font-urdu text-[11px] text-stone-500 text-right leading-tight" dir="rtl">{item.ur}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Common Beginner Pitfalls */}
                <div className="p-2 rounded-xl bg-white/90 border border-rose-200/60 space-y-1">
                    <div className="flex items-center gap-1.5 text-[9.5px] font-bold text-rose-800 uppercase tracking-wider font-sans">
                        <ShieldCheck className="w-3 h-3 text-rose-600" />
                        <span>Pitfalls To Avoid</span>
                    </div>
                    <div className="space-y-0.5 text-[10px] text-stone-700">
                        {summary.pitfalls.map((item, pIdx) => (
                            <div key={pIdx} className="space-y-0.5">
                                <div className="font-medium text-rose-900 font-sans">{item.en}</div>
                                <div className="font-urdu text-[11px] text-rose-700 text-right leading-tight" dir="rtl">{item.ur}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Optional Practice Blueprint (for Chapter 2) */}
            {summary.practiceBlueprint && (
                <div className="p-2 rounded-xl bg-sky-50/60 border border-sky-200/60 space-y-1">
                    <div className="text-[9.5px] font-bold text-sky-800 uppercase tracking-wider font-sans flex items-center justify-between">
                        <span>Risk Management Parameters • رہنما اصول</span>
                        <span className="font-urdu text-[11px] text-sky-800" dir="rtl">لازمی ضوابط</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[10px]" dir="rtl">
                        {summary.practiceBlueprint.map((bp, bIdx) => (
                            <div key={bIdx} className="p-1.5 bg-white/90 rounded border border-sky-100">
                                <span className="font-sans font-bold text-sky-900 block" dir="ltr">{bp.label}</span>
                                <span className="font-urdu text-stone-600 text-[10.5px] leading-tight block">{bp.ur}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Golden Rule Footer Banner */}
            <div className="pt-1.5 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-1 text-xs">
                <div className="flex items-center gap-1.5 text-[10px] text-stone-500 font-sans">
                    <Star className="w-3 h-3 text-amber-500 fill-amber-500 flex-shrink-0" />
                    <span>Proceed to Next Phase upon 100% Mastery</span>
                </div>

                <div className="font-urdu text-xs text-sky-800 font-bold" dir="rtl">
                    ★ {summary.goldenRule}
                </div>
            </div>
        </div>
    );
}
