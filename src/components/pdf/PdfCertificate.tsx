"use client";

import { useState, useEffect } from "react";
import QRCode from "qrcode";
import { GraduationCap, ShieldCheck, CheckSquare, Award } from "lucide-react";

interface PdfCertificateProps {
    certificateId?: string;
    candidateName?: string;
}

export function PdfCertificate({
    certificateId = "SWLI-2026-FX-8842",
    candidateName = "___________________________",
}: PdfCertificateProps) {
    const [qrSvg, setQrSvg] = useState<string>("");

    useEffect(() => {
        // Point QR code to institutional verification portal
        const verifyUrl = typeof window !== "undefined"
            ? `${window.location.origin}/verify/${certificateId}`
            : `https://smartway.institute/verify/${certificateId}`;

        QRCode.toString(verifyUrl, { type: "svg", margin: 1, width: 84 }, (err, svg) => {
            if (!err && svg) {
                setQrSvg(svg);
            }
        });
    }, [certificateId]);

    return (
        <footer
            className="certificate pdf-avoid-break relative bg-white text-stone-900 p-6 sm:p-7 print:p-5 flex flex-col justify-between box-border overflow-hidden"
            style={{ breakAfter: "avoid", pageBreakAfter: "avoid" }}
        >
            {/* Guilloche Subtle Academic Background Watermark (~4% opacity) */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.035] flex items-center justify-center overflow-hidden">
                <svg viewBox="0 0 500 500" className="w-[140%] h-[140%]" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="250" cy="250" r="220" fill="none" stroke="#000" strokeWidth="1" strokeDasharray="4 2" />
                    <circle cx="250" cy="250" r="190" fill="none" stroke="#000" strokeWidth="1.5" />
                    <circle cx="250" cy="250" r="160" fill="none" stroke="#000" strokeWidth="0.75" />
                    <circle cx="250" cy="250" r="130" fill="none" stroke="#000" strokeWidth="1.25" strokeDasharray="8 4" />
                    <circle cx="250" cy="250" r="100" fill="none" stroke="#000" strokeWidth="2" />
                    <path d="M 250 30 L 250 470 M 30 250 L 470 250 M 95 95 L 405 405 M 95 405 L 405 95" stroke="#000" strokeWidth="0.5" />
                </svg>
            </div>

            {/* Classical Double Border Frame */}
            <div className="relative border-2 border-stone-800 p-1 flex-1 flex flex-col justify-between rounded-lg">
                <div className="border border-stone-400 p-4 sm:p-5 print:p-4 flex-1 flex flex-col justify-between">
                    {/* Top Academic Ribbon & Crest */}
                    <div className="text-center space-y-1.5 border-b border-stone-300 pb-2.5 flex-shrink-0">
                        <div className="w-10 h-10 rounded-xl bg-stone-50 border border-stone-300 text-stone-800 flex items-center justify-center mx-auto shadow-2xs">
                            <GraduationCap className="w-5 h-5 stroke-[1.75]" />
                        </div>

                        <div className="space-y-0.5">
                            <div className="text-[9.5px] font-bold text-stone-500 uppercase tracking-widest font-sans">
                                Smart Way Learning Institute • Academic Verification Record
                            </div>
                            <h3 className="text-xl sm:text-2xl font-bold font-display text-stone-900 tracking-tight">
                                Student Study &amp; Completion Record
                            </h3>
                            <p className="font-urdu text-lg sm:text-xl font-bold text-stone-800" dir="rtl">
                                اسمارٹ وے لرننگ انسٹی ٹیوٹ — باضابطہ تصدیق نامہ تکمیل نصاب
                            </p>
                        </div>

                        <p className="text-[11px] text-stone-600 max-w-md mx-auto leading-relaxed font-sans">
                            This document certifies that the candidate has completed rigorous academic study of the verified bilingual Forex curriculum.
                        </p>
                    </div>

                    {/* Candidate & Attestation Details Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-3 my-auto py-2 text-xs flex-1 flex flex-col justify-center">
                        <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-2.5">
                            <div className="p-2.5 rounded-lg bg-stone-50/80 border border-stone-200 space-y-1.5">
                                <div className="flex items-center justify-between pb-1 border-b border-stone-200">
                                    <span className="text-[9.5px] font-bold text-stone-400 uppercase tracking-wider font-sans">
                                        Candidate Details
                                    </span>
                                    <span className="font-urdu text-[11px] text-stone-600" dir="rtl">طالب علم کی معلومات</span>
                                </div>
                                <div className="space-y-1 text-stone-700 font-sans text-[10.5px]">
                                    <div><strong>Name:</strong> {candidateName}</div>
                                    <div><strong>Student ID:</strong> ____________________________</div>
                                    <div><strong>Date:</strong> __________________________________</div>
                                    <div><strong>Track:</strong> [ &nbsp; ] Self-Study &nbsp; [ &nbsp; ] Mentored</div>
                                </div>
                            </div>

                            <div className="p-2.5 rounded-lg bg-stone-50/80 border border-stone-200 space-y-1.5">
                                <div className="flex items-center justify-between pb-1 border-b border-stone-200">
                                    <span className="text-[9.5px] font-bold text-stone-400 uppercase tracking-wider font-sans">
                                        Curriculum Record
                                    </span>
                                    <span className="font-urdu text-[11px] text-stone-600" dir="rtl">نصاب کا معیار</span>
                                </div>
                                <div className="space-y-1 text-stone-700 font-sans text-[10.5px]">
                                    <div><strong>Institute:</strong> Smart Way Learning Institute</div>
                                    <div><strong>Edition:</strong> 2026 Bilingual Archival Manual</div>
                                    <div><strong>Competency:</strong> MT5 Execution &amp; Risk Mgmt</div>
                                    <div><strong>Accreditation:</strong> Official Academic Syllabus</div>
                                </div>
                            </div>
                        </div>

                        {/* Core Competencies Checklist */}
                        <div className="p-2 rounded-lg bg-stone-50/80 border border-stone-200 space-y-1 text-xs">
                            <div className="text-[9.5px] font-bold text-stone-500 uppercase tracking-wider font-sans flex items-center justify-between">
                                <span>Verified Competency Pillars</span>
                                <span className="font-urdu text-[11px] text-stone-600" dir="rtl">لازمی تدریسی چیک لسٹ</span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 print:grid-cols-3 gap-1.5 text-[10px] text-stone-700">
                                <div className="flex items-center gap-1.5 bg-white p-1.5 rounded border border-stone-200">
                                    <CheckSquare className="w-3.5 h-3.5 text-stone-700 flex-shrink-0" />
                                    <span>1. Markets &amp; 24/5 Liquidity</span>
                                </div>
                                <div className="flex items-center gap-1.5 bg-white p-1.5 rounded border border-stone-200">
                                    <CheckSquare className="w-3.5 h-3.5 text-stone-700 flex-shrink-0" />
                                    <span>2. Pips, Lots &amp; Spreads</span>
                                </div>
                                <div className="flex items-center gap-1.5 bg-white p-1.5 rounded border border-stone-200">
                                    <CheckSquare className="w-3.5 h-3.5 text-stone-700 flex-shrink-0" />
                                    <span>3. MT5 Orders &amp; 1:2 R:R Rule</span>
                                </div>
                            </div>
                        </div>

                        {/* Signatures & Real QR Code Grid */}
                        <div className="grid grid-cols-3 print:grid-cols-3 gap-3 pt-2 border-t border-stone-200 items-center">
                            {/* Academic Director */}
                            <div className="space-y-1 text-stone-600 text-[10.5px] font-sans">
                                <div className="font-bold text-stone-800">Academic Director:</div>
                                <div className="h-6 border-b border-stone-300 border-dashed" />
                                <div className="text-[9px] text-stone-400">Signature &amp; Date</div>
                            </div>

                            {/* Center: Real Vector QR Code */}
                            <div className="flex flex-col items-center justify-center text-center space-y-0.5">
                                <div className="p-1 bg-white border border-stone-300 rounded shadow-2xs">
                                    {qrSvg ? (
                                        <div
                                            className="w-16 h-16 [&>svg]:w-full [&>svg]:h-full"
                                            dangerouslySetInnerHTML={{ __html: qrSvg }}
                                        />
                                    ) : (
                                        <div className="w-16 h-16 bg-stone-100 flex items-center justify-center text-[8px] text-stone-400">
                                            QR Code
                                        </div>
                                    )}
                                </div>
                                <span className="font-mono text-[8.5px] text-stone-500 tracking-wider">
                                    {certificateId}
                                </span>
                                <span className="text-[8px] text-stone-400 font-sans">Scan to Verify Record</span>
                            </div>

                            {/* Authorized Mentor Seal */}
                            <div className="space-y-1 text-stone-600 text-[10.5px] font-sans text-right">
                                <div className="font-bold text-stone-800">Authorized Mentor / Seal:</div>
                                <div className="h-6 border-b border-stone-300 border-dashed" />
                                <div className="text-[9px] text-stone-400">Institutional Seal</div>
                            </div>
                        </div>
                    </div>

                    {/* Final Golden Rule & Risk Notice */}
                    <div className="space-y-1 pt-1.5 border-t border-stone-200 flex-shrink-0">
                        <div className="p-1.5 rounded-lg bg-stone-50 border border-stone-200 text-center" dir="rtl">
                            <div className="font-urdu text-xs sm:text-sm font-bold text-stone-800 leading-normal">
                                ★ سنہری اصول: منصوبہ بندی + رسک مینجمنٹ + مستقل مزاجی = کامیابی
                            </div>
                        </div>

                        <div className="flex items-center justify-between text-[8.5px] text-stone-400 font-sans">
                            <span>Smart Way Learning Institute • Verification Registry: /verify/{certificateId}</span>
                            <span>Confidential Academic Attestation • Archival Edition</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
