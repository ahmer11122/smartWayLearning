"use client";

import { CheckSquare, Calculator, FileSpreadsheet, ShieldAlert, BookOpen, Compass } from "lucide-react";

export function PdfPracticePack() {
    return (
        <div className="practice-pack-container space-y-6 print:space-y-0">
            {/* ======================================================== */}
            {/* PRACTICE PACK PAGE 1: Position Sizing & 2x2 Order Matrix */}
            {/* ======================================================== */}
            <section className="sheet practice-pack pdf-page-break-before pdf-avoid-break bg-white text-stone-900 p-6 sm:p-7 print:p-0 flex flex-col justify-between box-border overflow-hidden">
                {/* Header */}
                <div className="pb-2.5 border-b-2 border-stone-800 flex items-center justify-between flex-shrink-0">
                    <div>
                        <div className="text-[9.5px] font-bold text-stone-500 uppercase tracking-widest font-sans flex items-center gap-1.5">
                            <Compass className="w-3.5 h-3.5 text-stone-700" />
                            <span>Academic Appendix · Section A</span>
                        </div>
                        <h2 className="text-xl font-bold font-display text-stone-900 tracking-tight">
                            Forex Field Practice Pack · Calculations &amp; Order Matrix
                        </h2>
                    </div>

                    <div className="text-right" dir="rtl">
                        <div className="font-urdu text-lg font-bold text-stone-800">
                            عملی مشقی گائیڈ · پوزیشن سائز اور آرڈر میٹرکس
                        </div>
                        <div className="text-[9px] text-stone-400 font-sans">
                            Tool 01 / 02 · Position Engineering
                        </div>
                    </div>
                </div>

                {/* Main Content: Formula, Sizing Table & 2x2 Order Matrix */}
                <div className="py-2.5 space-y-3 flex-1 flex flex-col justify-around text-xs">
                    {/* Part 1: Position Sizing Master Formula */}
                    <div className="p-3 rounded-lg bg-stone-50 border border-stone-300 space-y-1.5">
                        <div className="flex items-center justify-between pb-1 border-b border-stone-200">
                            <div className="flex items-center gap-1.5 font-bold text-stone-800 text-[10.5px] font-sans uppercase tracking-wider">
                                <Calculator className="w-3.5 h-3.5 text-stone-700" />
                                <span>Master Lot Size Calculation Formula</span>
                            </div>
                            <span className="font-urdu text-xs text-stone-600 font-medium" dir="rtl">
                                لاٹ سائز نکالنے کا سنہری فارمولا
                            </span>
                        </div>

                        <div className="p-2 bg-white rounded border border-stone-300 font-mono text-xs sm:text-sm font-bold text-center text-stone-900 tracking-wide">
                            Lot Size = Risk Amount ($) ÷ ( Stop Loss in Pips × Pip Value per Lot )
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2 text-[10px] text-stone-600 font-sans">
                            <div className="space-y-0.5">
                                <div><strong>Step 1:</strong> Calculate Risk Dollar = Equity × Risk% (e.g., $1,000 × 1% = $10)</div>
                                <div><strong>Step 2:</strong> Measure Chart Distance to Invalidation = 20 Pips</div>
                            </div>
                            <div className="space-y-0.5" dir="rtl">
                                <div className="font-urdu text-[11px] text-stone-700">مثال: $10 رسک ÷ (20 پپس × $10 فی پپ لاٹ) = 0.05 لاٹ۔</div>
                                <div className="font-urdu text-[11px] text-stone-500">کبھی بھی تکے سے لاٹ سائز نہ لگائیں۔</div>
                            </div>
                        </div>
                    </div>

                    {/* Part 2: Quick Reference Sizing & Risk Table */}
                    <div className="space-y-1">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-stone-500 font-sans flex items-center justify-between">
                            <span>Standard Account Balance vs Lot Sizing Schedule</span>
                            <span className="font-urdu text-[11px] text-stone-600" dir="rtl">بیلنس بمقابلہ محفوظ لاٹ سائز</span>
                        </div>

                        <div className="overflow-x-auto border border-stone-300 rounded bg-white">
                            <table className="w-full text-left border-collapse text-[10.5px]">
                                <thead>
                                    <tr className="bg-stone-100 border-b border-stone-300 font-sans text-stone-800 text-[9.5px] uppercase">
                                        <th className="px-2.5 py-1 font-bold">Account Balance</th>
                                        <th className="px-2.5 py-1 font-bold">1% Max Risk ($)</th>
                                        <th className="px-2.5 py-1 font-bold">Recommended Lot</th>
                                        <th className="px-2.5 py-1 font-bold">Pip Value (EUR/USD)</th>
                                        <th className="px-2.5 py-1 font-bold text-right">محفوظ ضابطہ</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-200 font-sans tabular-nums text-stone-700">
                                    <tr>
                                        <td className="px-2.5 py-1 font-medium">$100 USD</td>
                                        <td className="px-2.5 py-1">$1.00</td>
                                        <td className="px-2.5 py-1 font-bold">0.01 Micro Lot</td>
                                        <td className="px-2.5 py-1">$0.10 / pip</td>
                                        <td className="px-2.5 py-1 font-urdu text-[10.5px] text-right" dir="rtl">ابتدائی سیکھنے کے لیے</td>
                                    </tr>
                                    <tr>
                                        <td className="px-2.5 py-1 font-medium">$250 USD</td>
                                        <td className="px-2.5 py-1">$2.50</td>
                                        <td className="px-2.5 py-1 font-bold">0.02 Micro Lot</td>
                                        <td className="px-2.5 py-1">$0.20 / pip</td>
                                        <td className="px-2.5 py-1 font-urdu text-[10.5px] text-right" dir="rtl">مستقل مزاج پریکٹس</td>
                                    </tr>
                                    <tr>
                                        <td className="px-2.5 py-1 font-medium">$500 USD</td>
                                        <td className="px-2.5 py-1">$5.00</td>
                                        <td className="px-2.5 py-1 font-bold">0.03 – 0.05 Lot</td>
                                        <td className="px-2.5 py-1">$0.30 – $0.50</td>
                                        <td className="px-2.5 py-1 font-urdu text-[10.5px] text-right" dir="rtl">معیاری رسک رینج</td>
                                    </tr>
                                    <tr>
                                        <td className="px-2.5 py-1 font-medium">$1,000 USD</td>
                                        <td className="px-2.5 py-1">$10.00</td>
                                        <td className="px-2.5 py-1 font-bold">0.05 – 0.10 Mini</td>
                                        <td className="px-2.5 py-1">$0.50 – $1.00</td>
                                        <td className="px-2.5 py-1 font-urdu text-[10.5px] text-right" dir="rtl">سنجیدہ لائیو ٹریڈنگ</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Part 3: 2x2 Order Execution Matrix */}
                    <div className="space-y-1.5">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-stone-500 font-sans flex items-center justify-between">
                            <span>2 × 2 Order Execution Decision Matrix</span>
                            <span className="font-urdu text-[11px] text-stone-600" dir="rtl">چاروں پینڈنگ آرڈرز کا عملی موازنہ</span>
                        </div>

                        <div className="grid grid-cols-2 print:grid-cols-2 gap-2 text-[10px]">
                            {/* BUY LIMIT */}
                            <div className="p-2.5 rounded bg-stone-50 border border-stone-300 space-y-1">
                                <div className="flex items-center justify-between pb-0.5 border-b border-stone-200">
                                    <span className="font-bold text-stone-900 font-sans flex items-center gap-1">
                                        <span className="text-emerald-700 font-bold">▲</span> BUY LIMIT
                                    </span>
                                    <span className="text-[9px] font-mono text-stone-500">Entry &lt; Current Price</span>
                                </div>
                                <div className="text-stone-700 font-sans leading-tight">
                                    <strong>Market Concept:</strong> Dip buying at key support level. Expecting price to drop, trigger, and bounce upwards.
                                </div>
                                <div className="font-urdu text-[10.5px] text-stone-600 text-right leading-tight" dir="rtl">
                                    موجودہ قیمت سے سستی قیمت پر نیچے سے بائے کرنے کا خودکار آرڈر۔
                                </div>
                            </div>

                            {/* SELL LIMIT */}
                            <div className="p-2.5 rounded bg-stone-50 border border-stone-300 space-y-1">
                                <div className="flex items-center justify-between pb-0.5 border-b border-stone-200">
                                    <span className="font-bold text-stone-900 font-sans flex items-center gap-1">
                                        <span className="text-rose-700 font-bold">▽</span> SELL LIMIT
                                    </span>
                                    <span className="text-[9px] font-mono text-stone-500">Entry &gt; Current Price</span>
                                </div>
                                <div className="text-stone-700 font-sans leading-tight">
                                    <strong>Market Concept:</strong> Rally selling at key resistance. Expecting price to rise, trigger, and reverse downward.
                                </div>
                                <div className="font-urdu text-[10.5px] text-stone-600 text-right leading-tight" dir="rtl">
                                    موجودہ قیمت سے مہنگی قیمت پر اوپر سے سیل کرنے کا خودکار آرڈر۔
                                </div>
                            </div>

                            {/* BUY STOP */}
                            <div className="p-2.5 rounded bg-stone-50 border border-stone-300 space-y-1">
                                <div className="flex items-center justify-between pb-0.5 border-b border-stone-200">
                                    <span className="font-bold text-stone-900 font-sans flex items-center gap-1">
                                        <span className="text-emerald-700 font-bold">▲</span> BUY STOP
                                    </span>
                                    <span className="text-[9px] font-mono text-stone-500">Entry &gt; Current Price</span>
                                </div>
                                <div className="text-stone-700 font-sans leading-tight">
                                    <strong>Market Concept:</strong> Bullish breakout. Buying higher when price breaks above a major ceiling with momentum.
                                </div>
                                <div className="font-urdu text-[10.5px] text-stone-600 text-right leading-tight" dir="rtl">
                                    اوپر کی طرف بریک آؤٹ ہونے پر مارکیٹ کے بہاؤ کے ساتھ بائے کا آرڈر۔
                                </div>
                            </div>

                            {/* SELL STOP */}
                            <div className="p-2.5 rounded bg-stone-50 border border-stone-300 space-y-1">
                                <div className="flex items-center justify-between pb-0.5 border-b border-stone-200">
                                    <span className="font-bold text-stone-900 font-sans flex items-center gap-1">
                                        <span className="text-rose-700 font-bold">▽</span> SELL STOP
                                    </span>
                                    <span className="text-[9px] font-mono text-stone-500">Entry &lt; Current Price</span>
                                </div>
                                <div className="text-stone-700 font-sans leading-tight">
                                    <strong>Market Concept:</strong> Bearish breakdown. Selling lower when price breaks below a key floor with velocity.
                                </div>
                                <div className="font-urdu text-[10.5px] text-stone-600 text-right leading-tight" dir="rtl">
                                    نیچے کی طرف لیول ٹوٹنے پر سیل پوزیشن کا خودکار آرڈر۔
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Notice */}
                <div className="pt-2 border-t border-stone-300 flex items-center justify-between text-[8.5px] text-stone-500 font-sans flex-shrink-0">
                    <span>Smart Way Learning Institute · Practice Pack Sheet 1 of 2</span>
                    <span className="font-urdu text-[9.5px]" dir="rtl">لازمی اصول: ہمیشہ مارکیٹ کے رخ اور منظم رسک کے تحت ٹریڈ کریں۔</span>
                </div>
            </section>

            {/* ======================================================== */}
            {/* PRACTICE PACK PAGE 2: Pre-Trade Checklist & Trade Ledger */}
            {/* ======================================================== */}
            <section className="sheet practice-pack pdf-page-break-before pdf-avoid-break bg-white text-stone-900 p-6 sm:p-7 print:p-0 flex flex-col justify-between box-border overflow-hidden">
                {/* Header */}
                <div className="pb-2.5 border-b-2 border-stone-800 flex items-center justify-between flex-shrink-0">
                    <div>
                        <div className="text-[9.5px] font-bold text-stone-500 uppercase tracking-widest font-sans flex items-center gap-1.5">
                            <FileSpreadsheet className="w-3.5 h-3.5 text-stone-700" />
                            <span>Academic Appendix · Section B</span>
                        </div>
                        <h2 className="text-xl font-bold font-display text-stone-900 tracking-tight">
                            Live Trade Execution Log &amp; Discipline Protocol
                        </h2>
                    </div>

                    <div className="text-right" dir="rtl">
                        <div className="font-urdu text-lg font-bold text-stone-800">
                            لائیو ٹریڈ لاگ اور انٹری پروٹوکول
                        </div>
                        <div className="text-[9px] text-stone-400 font-sans">
                            Tool 02 / 02 · Execution Ledger
                        </div>
                    </div>
                </div>

                {/* Main Content: 5-Point Protocol + 12-Row Ledger */}
                <div className="py-2 space-y-2.5 flex-1 flex flex-col justify-between text-xs">
                    {/* Pre-Trade 5-Point Discipline Protocol */}
                    <div className="p-2.5 rounded bg-stone-50 border border-stone-300 space-y-1">
                        <div className="text-[9.5px] font-bold uppercase tracking-wider text-stone-600 font-sans flex items-center justify-between">
                            <span>Pre-Execution 5-Point Quality Filter</span>
                            <span className="font-urdu text-[11px] text-stone-700" dir="rtl">ٹریڈ لینے سے قبل ۵ نکاتی تصدیق</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-5 print:grid-cols-5 gap-1.5 text-[9.5px] text-stone-700 font-sans">
                            <div className="p-1.5 bg-white rounded border border-stone-200">
                                <strong>1. Trend Bias:</strong> Higher timeframe (H4/D1) aligned.
                            </div>
                            <div className="p-1.5 bg-white rounded border border-stone-200">
                                <strong>2. Key Level:</strong> Support, Resistance or Order block confirmed.
                            </div>
                            <div className="p-1.5 bg-white rounded border border-stone-200">
                                <strong>3. Stop Loss:</strong> Exact chart invalidation level chosen.
                            </div>
                            <div className="p-1.5 bg-white rounded border border-stone-200">
                                <strong>4. Target R:R:</strong> At least 1:2 reward-to-risk mapped.
                            </div>
                            <div className="p-1.5 bg-white rounded border border-stone-200">
                                <strong>5. News Check:</strong> No High Impact (Red folder) news due.
                            </div>
                        </div>
                    </div>

                    {/* 12-Row Field Trade Ledger Table */}
                    <div className="space-y-1 flex-1 flex flex-col justify-center">
                        <div className="text-[9.5px] font-bold uppercase tracking-wider text-stone-500 font-sans flex items-center justify-between">
                            <span>Physical Field Trade Ledger (12 Practice Slots)</span>
                            <span className="font-urdu text-[10.5px] text-stone-600" dir="rtl">عملی ٹریڈنگ ڈائری</span>
                        </div>

                        <div className="overflow-x-auto border border-stone-300 rounded bg-white">
                            <table className="w-full text-left border-collapse text-[9.5px]">
                                <thead>
                                    <tr className="bg-stone-100 border-b border-stone-300 font-sans text-stone-800 uppercase text-[8.5px]">
                                        <th className="px-1.5 py-1 font-bold text-center w-6">#</th>
                                        <th className="px-2 py-1 font-bold w-16">Date</th>
                                        <th className="px-2 py-1 font-bold w-16">Pair</th>
                                        <th className="px-1.5 py-1 font-bold text-center w-12">Side</th>
                                        <th className="px-1.5 py-1 font-bold w-12">Lot</th>
                                        <th className="px-2 py-1 font-bold w-16">Entry</th>
                                        <th className="px-2 py-1 font-bold w-16">SL</th>
                                        <th className="px-2 py-1 font-bold w-16">TP</th>
                                        <th className="px-1.5 py-1 font-bold text-center w-10">R:R</th>
                                        <th className="px-2 py-1 font-bold w-16">Result</th>
                                        <th className="px-2 py-1 font-bold">Discipline Notes</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-200 font-mono text-stone-600">
                                    {Array.from({ length: 12 }).map((_, rIdx) => (
                                        <tr key={rIdx} className="h-6">
                                            <td className="px-1.5 py-1 text-center font-bold text-stone-400">{rIdx + 1}</td>
                                            <td className="px-2 py-1 border-r border-stone-100">&nbsp;</td>
                                            <td className="px-2 py-1 border-r border-stone-100">&nbsp;</td>
                                            <td className="px-1.5 py-1 text-center border-r border-stone-100 text-stone-300">▲/▽</td>
                                            <td className="px-1.5 py-1 border-r border-stone-100">&nbsp;</td>
                                            <td className="px-2 py-1 border-r border-stone-100">&nbsp;</td>
                                            <td className="px-2 py-1 border-r border-stone-100">&nbsp;</td>
                                            <td className="px-2 py-1 border-r border-stone-100">&nbsp;</td>
                                            <td className="px-1.5 py-1 text-center border-r border-stone-100 text-stone-300">1:2</td>
                                            <td className="px-2 py-1 border-r border-stone-100">&nbsp;</td>
                                            <td className="px-2 py-1 font-sans text-stone-300 text-[8.5px]">Reason for trade...</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Footer Notice */}
                <div className="pt-2 border-t border-stone-300 flex items-center justify-between text-[8.5px] text-stone-500 font-sans flex-shrink-0">
                    <span>Smart Way Learning Institute · Practice Pack Sheet 2 of 2</span>
                    <span className="font-urdu text-[9.5px]" dir="rtl">صبر اور ڈسپلن ہی کامیابی کی بنیاد ہیں۔</span>
                </div>
            </section>
        </div>
    );
}
