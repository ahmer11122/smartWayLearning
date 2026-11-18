import Link from "next/link";
import { CheckCircle2, ShieldCheck, GraduationCap, ArrowLeft, Calendar, Award } from "lucide-react";

interface VerifyPageProps {
    params: Promise<{ id: string }>;
}

export default async function VerifyCertificatePage({ params }: VerifyPageProps) {
    const { id } = await params;
    const certId = decodeURIComponent(id);

    return (
        <main className="min-h-screen bg-stone-50 text-stone-900 flex flex-col justify-between py-12 px-4 sm:px-6">
            <div className="max-w-xl mx-auto w-full space-y-6">
                {/* Back to Home / Roadmap */}
                <div className="flex items-center justify-between">
                    <Link
                        href="/roadmap"
                        className="inline-flex items-center gap-2 text-xs font-semibold text-stone-500 hover:text-stone-900 font-sans transition-colors"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Return to Curriculum Roadmap</span>
                    </Link>

                    <div className="text-[11px] font-mono text-stone-400">
                        Smart Way Official Verification
                    </div>
                </div>

                {/* Main Verification Card */}
                <div className="bg-white border-2 border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                    {/* Status Badge & Crest */}
                    <div className="text-center space-y-3 pb-6 border-b border-stone-100">
                        <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto shadow-2xs">
                            <ShieldCheck className="w-9 h-9 stroke-[1.75]" />
                        </div>

                        <div className="space-y-1">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-wider font-sans">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Official Academic Record Verified</span>
                            </div>

                            <h1 className="text-2xl font-bold font-sans text-stone-900">
                                Certificate of Completion
                            </h1>

                            <p className="font-urdu text-lg font-bold text-sky-700" dir="rtl">
                                اسمارٹ وے لرننگ انسٹی ٹیوٹ — تصدیق شدہ تعلیمی سند
                            </p>
                        </div>
                    </div>

                    {/* Verification Data Matrix */}
                    <div className="space-y-3 text-xs">
                        <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/80 space-y-2">
                            <div className="flex items-center justify-between text-stone-400 uppercase text-[10px] font-bold tracking-wider font-sans">
                                <span>Verification Code</span>
                                <span className="font-mono text-stone-600 text-xs font-semibold">{certId}</span>
                            </div>

                            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-stone-200/60 font-sans text-stone-700">
                                <div>
                                    <span className="text-stone-400 block text-[10px] uppercase font-bold">Institution</span>
                                    <span className="font-semibold text-stone-900">Smart Way Learning Institute</span>
                                </div>
                                <div>
                                    <span className="text-stone-400 block text-[10px] uppercase font-bold">Curriculum</span>
                                    <span className="font-semibold text-stone-900">Forex Master Edition (3 Ch)</span>
                                </div>
                                <div className="mt-2">
                                    <span className="text-stone-400 block text-[10px] uppercase font-bold">Standard</span>
                                    <span className="font-semibold text-stone-900">A4 Archival Syllabus</span>
                                </div>
                                <div className="mt-2">
                                    <span className="text-stone-400 block text-[10px] uppercase font-bold">Status</span>
                                    <span className="font-semibold text-emerald-600">Active &amp; Authenticated</span>
                                </div>
                            </div>
                        </div>

                        {/* Competencies Certified */}
                        <div className="p-3.5 rounded-xl bg-sky-50/50 border border-sky-200/60 space-y-2">
                            <div className="text-[10px] uppercase font-bold text-sky-800 tracking-wider font-sans flex items-center justify-between">
                                <span>Certified Competencies</span>
                                <span className="font-urdu text-xs text-sky-800" dir="rtl">حاصل کردہ مہارتیں</span>
                            </div>
                            <ul className="space-y-1 text-stone-700 text-[11px] font-sans">
                                <li className="flex items-center gap-1.5">
                                    <Award className="w-3.5 h-3.5 text-sky-600 flex-shrink-0" />
                                    <span>Global Markets, Broker Regulation &amp; 24/5 Liquidity</span>
                                </li>
                                <li className="flex items-center gap-1.5">
                                    <Award className="w-3.5 h-3.5 text-sky-600 flex-shrink-0" />
                                    <span>Pips, Spreads, Lot Sizing &amp; Stop Loss Mechanics</span>
                                </li>
                                <li className="flex items-center gap-1.5">
                                    <Award className="w-3.5 h-3.5 text-sky-600 flex-shrink-0" />
                                    <span>MT5 Terminal Execution, Pending Orders &amp; 1:2 Risk Management</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Seal & Ethics Motto */}
                    <div className="pt-2 text-center space-y-1">
                        <div className="font-urdu text-sm text-stone-800 font-bold" dir="rtl">
                            ★ سنہری اصول: منصوبہ بندی + رسک مینجمنٹ + مستقل مزاجی = کامیابی
                        </div>
                        <p className="text-[10px] text-stone-400 font-sans">
                            Official registry maintained by Smart Way Learning Institute.
                        </p>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="text-center text-[11px] text-stone-400 font-sans mt-8">
                © 2026 Smart Way Learning Institute. All rights reserved.
            </div>
        </main>
    );
}
