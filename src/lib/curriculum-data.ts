import { NEW_BASIC_COURSE_SECTIONS } from "@/components/lessons/NewBasicCourseContent";

export interface VisualItem {
    src: string;
    labelEn: string;
    labelUr: string;
    wide?: boolean;
}

export interface TableAnswer {
    isTable: boolean;
    headers: string[];
    rows: string[][];
    preText?: string;
    postText?: string;
}

export interface ProcessStep {
    num: number | string;
    sign?: string;
    titleUr: string;
    titleEn?: string;
    descUr?: string;
}

export interface ProcessAnswer {
    isProcess: boolean;
    intro?: string;
    steps: ProcessStep[];
    outro?: string;
}

export type LessonAnswer = string | TableAnswer | ProcessAnswer;

export interface CourseSection {
    id: string;
    titleEn: string;
    titleUr: string;
    contentEn: string[];
    contentUr: string[];
    answersUr?: LessonAnswer[];
    visualsMap?: Record<number, VisualItem[]>;
    audioMap?: Record<number, string>;
}

export interface ChapterMeta {
    chapterNumber: number;
    slug: string;
    titleEn: string;
    titleUr: string;
    descriptionEn: string;
    descriptionUr: string;
    duration: string;
    lessonCount: number;
    sections: CourseSection[];
}

export const COURSE_01_SECTIONS: CourseSection[] = [
    {
        id: "physical-market",
        titleEn: "Traditional Markets – Introduction",
        titleUr: "روایتی منڈیاں اور ان کا تعارف",
        contentEn: [
            "1. Market (Mandi)",
            "2. Investment or Product",
            "3. Time",
            "4. Hard Struggle",
            "5. Experience",
            "6. Time Frame To Trade",
            "7. Risk Factor",
        ],
        contentUr: [
            "۱۔ مارکیٹ (منڈی)",
            "۲۔ سرمایہ کاری یا پروڈکٹ",
            "۳۔ وقت",
            "۴۔ سخت محنت",
            "۵۔ تجربہ",
            "۶۔ ٹریڈ کا وقت",
            "۷۔ رسک فیکٹر",
        ],
        visualsMap: {
            0: [
                { src: "/assets/visuals/sabzi-mandi.webp", labelEn: "Sabzi Mandi", labelUr: "سبزی منڈی" },
                { src: "/assets/visuals/ghalla-mandi.webp", labelEn: "Ghalla Mandi", labelUr: "غلہ منڈی" },
                { src: "/assets/visuals/motorcycle-market.webp", labelEn: "Motorcycle Market", labelUr: "موٹر سائیکل مارکیٹ" },
            ],
            1: [
                { src: "/assets/visuals/investment-product.webp", labelEn: "Physical Exchange", labelUr: "مال کا تبادلہ" }
            ],
            2: [
                { src: "/assets/visuals/time-concept.webp", labelEn: "Time Passing", labelUr: "وقت کا گزرنا" }
            ],
            3: [
                { src: "/assets/visuals/hard-struggle.webp", labelEn: "Hard Labor", labelUr: "سخت مشقت" }
            ],
            4: [
                { src: "/assets/visuals/experience.webp", labelEn: "Years of Experience", labelUr: "برسوں کا تجربہ" }
            ],
            5: [
                { src: "/assets/visuals/time-frame.webp", labelEn: "Fixed Hours", labelUr: "محدود اوقات" }
            ],
            6: [
                { src: "/assets/visuals/risk-factor.webp", labelEn: "Physical Risk", labelUr: "جسمانی نقصان کا خطرہ" }
            ]
        }
    },
    {
        id: "online-trade",
        titleEn: "E-Commerce – Introduction",
        titleUr: "ای کامرس کا تعارف",
        contentEn: [
            "1. Platform (Software)",
            "2. Investment or Product",
            "3. Time (Choice)",
            "4. Soft Struggle",
            "5. Experience",
            "6. Time Frame To Trade (Choice)",
            "7. Risk Factor",
        ],
        contentUr: [
            "۱۔ پلیٹ فارم (سافٹ ویئر)",
            "۲۔ سرمایہ کاری یا پروڈکٹ",
            "۳۔ وقت (اپنی مرضی)",
            "۴۔ نرم محنت",
            "۵۔ تجربہ",
            "۶۔ ٹریڈ کا وقت (اپنی مرضی)",
            "۷۔ رسک فیکٹر",
        ],
        visualsMap: {
            0: [
                { src: "/assets/visuals/online-platform.webp", labelEn: "Trading Platform", labelUr: "ٹریڈنگ پلیٹ فارم" }
            ],
            1: [
                { src: "/assets/visuals/online-investment.webp", labelEn: "Digital Portfolio", labelUr: "ڈیجیٹل پورٹ فولیو" }
            ],
            2: [
                { src: "/assets/visuals/online-time-choice.webp", labelEn: "Trade Anytime", labelUr: "جب چاہیں ٹریڈ کریں" }
            ],
            3: [
                { src: "/assets/visuals/online-soft-struggle.webp", labelEn: "Mental Focus", labelUr: "ذہنی توجہ" }
            ],
            4: [
                { src: "/assets/visuals/online-experience.webp", labelEn: "Learning Journey", labelUr: "سیکھنے کا سفر", wide: true }
            ],
            5: [
                { src: "/assets/visuals/online-timeframe.webp", labelEn: "24/5 Global Market", labelUr: "۲۴/۵ عالمی منڈی" }
            ],
            6: [
                { src: "/assets/visuals/online-risk.webp", labelEn: "Digital Risk", labelUr: "ڈیجیٹل نقصان کا خطرہ" }
            ]
        }
    },
    {
        id: "stock-market",
        titleEn: "Stock Market – Introduction",
        titleUr: "اسٹاک مارکیٹ کا تعارف",
        contentEn: [
            "1. Platform (National Exchange)",
            "2. Investment",
            "3. Time (Choice)",
            "4. Soft Struggle",
            "5. Experience",
            "6. Time Frame To Trade (Fix)",
            "7. Risk Factor",
        ],
        contentUr: [
            "۱۔ پلیٹ فارم (نیشنل ایکسچینج)",
            "۲۔ سرمایہ کاری",
            "۳۔ وقت (اپنی مرضی)",
            "۴۔ نرم محنت",
            "۵۔ تجربہ",
            "۶۔ ٹریڈ کا وقت (مقررہ)",
            "۷۔ رسک فیکٹر",
        ],
        visualsMap: {
            0: [
                { src: "/assets/visuals/stock-platform.webp", labelEn: "Pakistan Stock Exchange", labelUr: "پاکستان اسٹاک ایکسچینج" }
            ],
            1: [
                { src: "/assets/visuals/online-investment.webp", labelEn: "Digital Portfolio", labelUr: "ڈیجیٹل پورٹ فولیو" }
            ],
            2: [
                { src: "/assets/visuals/online-time-choice.webp", labelEn: "Trade Anytime", labelUr: "جب چاہیں ٹریڈ کریں" }
            ],
            3: [
                { src: "/assets/visuals/online-soft-struggle.webp", labelEn: "Mental Focus", labelUr: "ذہنی توجہ" }
            ],
            4: [
                { src: "/assets/visuals/online-experience.webp", labelEn: "Learning Journey", labelUr: "سیکھنے کا سفر", wide: true }
            ],
            5: [
                { src: "/assets/visuals/stock-fixed-hours.webp", labelEn: "Fixed Trading Hours", labelUr: "مقررہ اوقات", wide: true }
            ],
            6: [
                { src: "/assets/visuals/online-risk.webp", labelEn: "Digital Risk", labelUr: "ڈیجیٹل نقصان کا خطرہ" }
            ]
        }
    },
    {
        id: "digital-trade",
        titleEn: "Crypto Market – Introduction",
        titleUr: "کرپٹو مارکیٹ کا تعارف",
        contentEn: [
            "1. Platform (PMEX, Forex, Crypto Currency/Coin Market)",
            "2. Investment",
            "3. Time (Choice)",
            "4. Soft Struggle",
            "5. Experience",
            "6. Time Frame To Trade (No Limit)",
            "7. Risk Factor",
        ],
        contentUr: [
            "۱۔ پلیٹ فارم (پی ایم ای ایکس، فاریکس، کرپٹو کرنسی)",
            "۲۔ سرمایہ کاری",
            "۳۔ وقت (اپنی مرضی)",
            "۴۔ نرم محنت",
            "۵۔ تجربہ",
            "۶۔ ٹریڈ کا وقت (کوئی حد نہیں)",
            "۷۔ رسک فیکٹر",
        ],
        visualsMap: {
            0: [
                { src: "/assets/visuals/digital-platform.webp", labelEn: "Multi-Platform Trading", labelUr: "ملٹی پلیٹ فارم ٹریڈنگ" }
            ],
            1: [
                { src: "/assets/visuals/online-investment.webp", labelEn: "Digital Portfolio", labelUr: "ڈیجیٹل پورٹ فولیو" }
            ],
            2: [
                { src: "/assets/visuals/online-time-choice.webp", labelEn: "Trade Anytime", labelUr: "جب چاہیں ٹریڈ کریں" }
            ],
            3: [
                { src: "/assets/visuals/online-soft-struggle.webp", labelEn: "Mental Focus", labelUr: "ذہنی توجہ" }
            ],
            4: [
                { src: "/assets/visuals/online-experience.webp", labelEn: "Learning Journey", labelUr: "سیکھنے کا سفر", wide: true }
            ],
            5: [
                { src: "/assets/visuals/online-timeframe.webp", labelEn: "24/5 Global Market", labelUr: "۲۴/۵ عالمی منڈی" }
            ],
            6: [
                { src: "/assets/visuals/digital-crypto-risk.webp", labelEn: "Crypto Volatility", labelUr: "کرپٹو کا خطرہ" }
            ]
        }
    },
    {
        id: "forex-benefits",
        titleEn: "Forex Market – Introduction",
        titleUr: "فاریکس مارکیٹ کا تعارف",
        contentEn: [
            "1. International Market",
            "2. Thousands of Pairs (Commodities, Indices, Currencies)",
            "3. No Customer Need (only Buy & Sell Button)",
            "4. No Time Limit",
            "5. Huge Profit & Loss Within a Minute",
        ],
        contentUr: [
            "۱۔ بین الاقوامی مارکیٹ",
            "۲۔ ہزاروں جوڑے (اجناس، انڈیکس، کرنسیاں)",
            "۳۔ کسٹمر کی ضرورت نہیں (صرف خرید و فروخت بٹن)",
            "۴۔ کوئی وقت کی حد نہیں",
            "۵۔ ایک منٹ میں بھاری منافع یا نقصان",
        ],
        visualsMap: {
            0: [
                { src: "/assets/visuals/forex-global.webp", labelEn: "Global Forex Network", labelUr: "عالمی فاریکس نیٹ ورک" }
            ],
            1: [
                { src: "/assets/visuals/forex-pairs.webp", labelEn: "Thousands of Options", labelUr: "ہزاروں آپشنز" }
            ],
            2: [
                { src: "/assets/visuals/forex-buy-sell.webp", labelEn: "Just Buy & Sell", labelUr: "صرف خرید و فروخت" }
            ],
            3: [
                { src: "/assets/visuals/online-timeframe.webp", labelEn: "24/5 Global Market", labelUr: "۲۴/۵ عالمی منڈی" }
            ],
            4: [
                { src: "/assets/visuals/forex-profit-spike.webp", labelEn: "Instant Profit & Loss", labelUr: "فوری نفع و نقصان", wide: true }
            ]
        }
    }
];

export const COURSE_02_SECTIONS: CourseSection[] = [
    {
        id: "intro-forex",
        titleEn: "Introduction of Forex",
        titleUr: "فاریکس کا تعارف",
        contentEn: [
            "1. What Is Forex?",
            "2. When Did Forex Start?",
            "3. What is the method of exchange in the modern era?",
            "4. When did Forex become connected with internet banking?",
            "5. What is the difference between traditional business and Forex?",
        ],
        contentUr: [
            "۱۔ فاریکس کیا ہے؟",
            "۲۔ فاریکس کب شروع ہوئی؟",
            "۳۔ جدید دور میں تبادلے کا طریقہ کار کیا ہے؟",
            "۴۔ فوریکس انٹرنیٹ بینکنگ کے ساتھ کب منسلک ہوئی؟",
            "۵۔ روایتی کاروبار اور فوریکس میں کیا فرق ہے؟",
        ],
        answersUr: [
            "لفظ فوریکس دو الفاظ کا مجموعہ ہے جن میں پہلا لفظ \"فارن\" یعنی غیر ملکی اور دوسرا لفظ \"ایکسچینج\" یعنی تبادلہ یا لین دین ہے۔ دونوں لفظوں کو ملا کر اگر آسان زبان میں سمجھیں تو اس کا مطلب عالمی منڈی یا انٹرنیشنل مارکیٹ ہے جس میں آپ خرید و فروخت کر سکتے ہیں",
            "جب سے یہ دنیا بنی ہے تب سے ہم ایک دوسرے کے ساتھ مختلف طریقوں سے تبادلہ یا ایکسچینج کرتے آ رہے ہیں۔ پرانے وقتوں میں خرید و فروخت میں چیزوں کے ساتھ چیزوں کا تبادلہ ہوتا تھا، مثلاً دانے لے کر چاول دے رہے ہیں، گڑ دے کر مرچ لے رہے ہیں وغیرہ وغیرہ۔",
            "پرانے وقتوں سے لے کر اب تک کے دور میں تبادلہ بھی اپنی نوعیت بدلتا رہا ہے، مثلاً پہلے چیزوں کے ساتھ چیزوں کا تبادلہ، پھر سونا چاندی کے سکوں کے ساتھ خرید و فروخت، اور پھر ملکوں میں بادشاہوں۔ یا سلطنت کے نام کی کرنسی سکوں کی صورت میں، اور پھر ہر ملک اپنے گنتی والے سکے، اور پھر گنتی والے نوٹ یعنی پیپر کرنسی، اور اب ڈیجیٹل کرنسی۔ لہٰذا مختلف ادوار میں تبدیلی ہوتی ہوئی اب ڈیجیٹل کرنسی تک پہنچ چکی ہے اور اب جدید دور میں تبادلہ یعنی ایکسچینج بھی ڈیجیٹل طریقے سے ہی ہو رہی ہے۔",
            "فوریکس 1980 میں انٹرنیٹ کی وجہ سے عام لوگوں کے لیے یعنی ریٹیل ٹریڈرز کے کاروبار کی وجہ بنی اور تب سے آن لائن ٹریڈنگ کا آغاز ہو گیا۔ انٹرنیٹ بینکنگ کی وجہ سے یہ مارکیٹ ہفتے میں 5 دن 24 گھنٹے (24/5) مسلسل کھلی رہتی ہے، لہٰذا پیر تا جمعہ دن ہو یا رات آپ اس مارکیٹ میں فائدہ اٹھا سکتے ہیں (ہفتہ اور اتوار مارکیٹ بند رہتی ہے)۔",
            {
                isTable: true,
                headers: ["روایتی کاروبار", "فوریکس"],
                rows: [
                    ["کاروبار کے لیے دکان یا مخصوص جگہ کی ضرورت ہوتی ہے", "کسی دکان یا جگہ کی ضرورت نہیں ہوتی"],
                    ["بہت زیادہ سخت محنت کرنا پڑتی ہے", "بہت زیادہ سخت محنت نہیں کرنی پڑتی۔"],
                    ["کام کا وقت فکس ہوتا ہے (اوپن اور کلوز ٹائم مقرر)", "کوئی فکس ٹائم نہیں، پیر تا جمعہ 24 گھنٹے مارکیٹ کھلی رہتی ہے (24/5)"],
                    ["کسٹمر یا پروڈکٹ لازمی ہوتے ہیں، ان کے بغیر کاروبار نہیں چل سکتا", "کسٹمر کی ضرورت نہیں، صرف Buy اور Sell کے بٹن سے ٹریڈ ہوتی ہے"],
                    ["زیادہ انویسٹمنٹ اور انفراسٹرکچر چاہیے ہوتا ہے", "کم انویسٹمنٹ سے بھی شروع کیا جا سکتا ہے، انفراسٹرکچر نہیں چاہیے"],
                    ["زیادہ وقت لگتا ہے، پھر جا کر منافع شروع ہوتا ہے (ہٹی چٹی اور کھٹی والا سلو سسٹم)", "فوراً ٹریڈنگ شروع ہو سکتی ہے، منافع اور نقصان فوری ہوتا ہے"],
                    ["عموماً ایک ہی کاروبار تک محدود رہتے ہیں", "ایک ہی وقت میں مختلف مارکیٹس (کرنسی، میٹل، انڈیکس، کرپٹو) میں ٹریڈ ممکن ہے"],
                    ["موسمی حالات، ہڑتالیں، اور چھٹیاں کاروبار کو متاثر کرتی ہیں", "زیادہ تر بیرونی رکاوٹوں سے آزاد، مسلسل مارکیٹ چلتی رہتی ہے"],
                    ["وقت کے ساتھ منافع بڑھتا ہے (time = profit)", "کم وقت میں زیادہ منافع ممکن، مگر رسک بھی زیادہ ہوتا ہے"],
                    ["کامیابی کے لیے ڈگری، سرمایہ اور تجربہ ضروری ہوتا ہے", "ڈگری ضروری نہیں، بنیادی سکلز سے 3–6 ماہ میں سیکھا جا سکتا ہے"],
                ]
            },
        ],
        visualsMap: {
            0: [{ src: "/assets/visuals/forex-real-mandi.webp", labelEn: "Global Forex Market", labelUr: "عالمی فاریکس مارکیٹ" }],
            1: [{ src: "/assets/visuals/forex-ancient-barter.webp", labelEn: "Ancient Barter System", labelUr: "قدیم تبادلہ" }],
            2: [{ src: "/assets/visuals/modern-digital-exchange.webp", labelEn: "Evolution of Money", labelUr: "رقم کا ارتقاء" }],
            3: [{ src: "/assets/visuals/forex-real-internet-banking.webp", labelEn: "Digital Banking & 24h Access", labelUr: "ڈیجیٹل بینکنگ اور ۲۴ گھنٹے رسائی" }],
            4: [
                { src: "/assets/visuals/hard-struggle.webp", labelEn: "Traditional Business Struggle", labelUr: "روایتی کاروبار کی محنت" },
                { src: "/assets/visuals/online-soft-struggle.webp", labelEn: "Forex Digital Lifestyle", labelUr: "فاریکس ڈیجیٹل لائف اسٹائل" }
            ],
        },
        audioMap: {
            0: "/assets/audio/lessons/what-is-forex.mp3",
            1: "/assets/audio/lessons/when-did-forex-start.mp3"
        }
    },
    {
        id: "forex-importance",
        titleEn: "Importance of Forex",
        titleUr: "فاریکس کی حیثیت",
        contentEn: [
            "1. How much business is conducted daily in the Forex market?",
            "2. How large is the Forex market in terms of size, and which countries have the highest participation in Forex?",
            "3. Why is most trading in Forex done in US Dollars, and why is the Dollar important in the Forex market?",
        ],
        contentUr: [
            "۱۔ فوریکس مارکیٹ میں روزانہ کتنا کاروبار ہوتا ہے؟",
            "۲۔ فوریکس سائز کے اعتبار سے کتنی بڑی مارکیٹ ہے اور کتنے ممالک ایسے ہیں جن کا زیادہ تر پیسہ فوریکس میں ہے؟",
            "۳۔ فوریکس میں زیادہ تر ٹریڈ ڈالر میں کیوں ہوتی ہے اور ڈالر کی اہمیت فوریکس میں کیوں ہے؟",
        ],
        answersUr: [
            "فوریکس مارکیٹ دنیا کی سب سے بڑی مارکیٹ کا نام ہے جس میں روزانہ کی بنیاد پر 7 ٹریلین ڈالر سے 10 ٹریلین ڈالر کا بزنس ہوتا ہے جو کہ پاکستانی روپے کے مطابق (1,959,010,000,000,000) بنتے ہیں، اگر ڈالر 279 روپے کا ہو۔",
            "فوریکس دنیا کی سب سے بڑی مالیاتی مارکیٹ ہے۔ یہ ایک انٹرنیشنل اور ڈی سینٹرلائزڈ مارکیٹ ہے جو الیکٹرانک بینکنگ سسٹم کے ذریعے چلتی ہے اور ہفتے میں 5 دن 24 گھنٹے (24/5) مسلسل کھلی رہتی ہے۔\n\nاس مارکیٹ کا روزانہ حجم (Daily Trading Volume) تقریباً 7 ٹریلین امریکی ڈالر سے بھی زیادہ ہے، جو اسے دنیا کی سب سے بڑی مارکیٹ بناتا ہے۔\n\nکرنسی کے استعمال کے لحاظ سے:\n\nامریکی ڈالر (USD) تقریباً 85-90% ٹریڈز میں شامل ہوتا ہے (سب سے زیادہ)\nیورو (EUR) دوسرے نمبر پر ہے (تقریباً 20-30%)\nجاپانی ین (JPY) تیسرے نمبر پر (تقریباً 15-20%)\nاس کے بعد:\nبرطانوی پاؤنڈ (GBP)\nآسٹریلین ڈالر (AUD)\nکینیڈین ڈالر (CAD)\nسوئس فرانک (CHF)\n\nباقی دنیا کی دیگر کرنسیاں نسبتاً کم تناسب میں شامل ہوتی ہیں",
            "فوریکس مارکیٹ میں زیادہ تر ٹریڈ امریکی ڈالر (USD) میں ہوتی ہے کیونکہ یہ دنیا کی سب سے اہم اور مضبوط کرنسی ہے، جسے انٹرنیشنل ریزرو کرنسی کہا جاتا ہے۔\n\nڈالر کی اہمیت کی وجوہات درج ذیل ہیں:\n\n1۔ دنیا کی سب سے بڑی معیشت United States کی ہے، اس لیے عالمی تجارت میں اس کا کردار سب سے زیادہ ہے۔\n2۔ دنیا کی بڑی اسٹاک ایکسچینجز میں سے ایک New York Stock Exchange امریکہ میں موجود ہے۔\n3۔ امریکہ کے پاس دنیا کے بڑے گولڈ ریزرو موجود ہیں۔\n4۔ امریکہ ایک بڑی دفاعی طاقت ہے، جس سے عالمی اعتماد بڑھتا ہے۔\n5۔ امریکہ معاشی اور سیاسی طور پر مستحکم ملک ہے۔\n6۔ عالمی تجارت (خاص طور پر تیل اور بڑی اشیاء) زیادہ تر ڈالر میں ہوتی ہے۔\n\nاسی لیے ڈالر کو فوریکس مارکیٹ میں مرکزی حیثیت حاصل ہے اور زیادہ تر کرنسی پیئرز میں یہ شامل ہوتا ہے",
        ],
        visualsMap: {
            0: [{ src: "/assets/visuals/forex_market_size_visual.webp", labelEn: "Global Daily Volume ($7-10T)", labelUr: "روزانہ عالمی تجارت (7-10 ٹریلین ڈالر)" }],
            1: [{ src: "/assets/visuals/forex_market_scale_comparison_v2.webp", labelEn: "Forex vs Stock Markets", labelUr: "فاریکس بمقابلہ اسٹاک مارکیٹ" }],
            2: [{ src: "/assets/visuals/usd_global_dominance_visual.webp", labelEn: "USD Global Dominance", labelUr: "ڈالر کی عالمی برتری" }],
        }
    },
    {
        id: "forex-broker",
        titleEn: "Importance of Broker",
        titleUr: "بروکر کی اہمیت",
        contentEn: [
            "1. What is a broker?",
            "2. Why is a broker necessary?",
            "3. What importance does a broker have in our profit and loss?",
            "4. What key factors should be considered when choosing a broker?",
            "5. Top 10 Largest and Most Well-Known Brokers",
        ],
        contentUr: [
            "۱۔ بروکر کیا ہوتا ہے؟",
            "۲۔ بروکر کیوں ضروری ہے؟",
            "۳۔ بروکر کی ہمارے نفع و نقصان میں کیا اہمیت ہے؟",
            "۴۔ بروکر کا انتخاب کرتے ہوئے کن باتوں کا خاص خیال رکھنا چاہیے؟",
            "۵۔ 10 بڑے اور معروف بروکرز",
        ],
        answersUr: [
            "بروکر ایک ایسا درمیانی ادارہ یا پلیٹ فارم ہوتا ہے جو ٹریڈر اور مارکیٹ کے درمیان رابطہ فراہم کرتا ہے۔ بروکر کے ذریعے ہی ٹریڈر خرید و فروخت (Buy/Sell) کے آرڈر مارکیٹ میں داخل کرتا ہے۔ یہ آپ کو ٹریڈنگ کے لیے پلیٹ فارم، لیوریج، اور دیگر سہولیات فراہم کرتا ہے، اور اس کے بدلے کمیشن یا اسپریڈ وصول کرتا ہے۔",
            "بروکر اس لیے ضروری ہوتا ہے کیونکہ عام فرد اپنے تھوڑے سرمائے کے ساتھ براہِ راست انٹرنیشنل مارکیٹ میں ٹریڈ نہیں کر سکتا۔ بروکر ایک پلیٹ فارم فراہم کرتا ہے جس کے ذریعے ٹریڈر آسانی سے خرید و فروخت کر سکتا ہے۔",
            "بروکر کا براہِ راست ہمارے نفع یا نقصان میں کوئی کردار نہیں ہوتا، کیونکہ وہ صرف ٹریڈر کی ٹریڈ کو مارکیٹ تک پہنچانے کا کام کرتا ہے۔\n\nالبتہ بروکر بالواسطہ طور پر نفع و نقصان پر اثر انداز ہوتا ہے کیونکہ:\n\n1۔ بروکر ہر ٹریڈ پر اسپریڈ (Spread) یا کمیشن چارج کرتا ہے، جس سے منافع کم ہو سکتا ہے۔\n2۔ اگر بروکر کا اسپریڈ زیادہ ہو تو ٹریڈر کو نقصان ہو سکتا ہے۔\n3۔ بروکر کی execution speed (آرڈر مکمل ہونے کی رفتار) بھی اہم ہوتی ہے، سست رفتار نقصان کا باعث بن سکتی ہے۔",
            "بروکر کا انتخاب کرتے وقت درج ذیل 8 اہم نکات کا خیال رکھیں:\n\n1۔ ریگولیشن (Regulation):\nسب سے پہلے دیکھیں کہ بروکر FCA (UK)، ASIC (Australia) یا CySEC (Cyprus) جیسی مستند اتھارٹی سے رجسٹرڈ ہو۔\n\n2۔ فنڈز کی سیفٹی:\nبروکر ٹریڈرز کے فنڈز کو الگ (Segregated) اکاؤنٹس میں رکھتا ہو تاکہ آپ کا سرمایہ محفوظ رہے۔\n\n3۔ اسپریڈ اور کمیشن:\nکم اسپریڈ اور شفاف کمیشن والا بروکر منتخب کریں تاکہ آپ کا منافع زیادہ رہے۔\n\n4۔ ڈیپازٹ اور وڈراول:\nچیک کریں کہ رقم جمع کروانا اور نکلوانا کتنا آسان اور تیز ہے۔\n\n5۔ ٹریڈنگ پلیٹ فارم:\nبروکر MT4 یا MT5 جیسے مستحکم اور عالمی معیار کے پلیٹ فارم فراہم کرتا ہو۔\n\n6۔ لیوریج (Leverage):\nBeginner کے لیے کم لیوریج بہتر ہے۔ بہت زیادہ لیوریج دینے والے بروکر رسکی ہو سکتے ہیں۔\n\n7۔ کسٹمر سپورٹ:\n24/5 یا 24/7 سپورٹ اور لائیو چیٹ کی سہولت موجود ہو۔\n\n8۔ ریویوز اور شہرت:\nگوگل اور فاریکس فورمز پر بروکر کے بارے میں لوگوں کے تجربات اور ریویوز لازمی دیکھیں۔",
            "WikiFX انڈسٹری ڈیٹا و ریگولیٹری رینکنگ (2025/2026) کے مطابق دنیا کے معروف بروکرز درج ذیل ہیں (نوٹ: یہ فہرست صرف مطالعاتی حوالہ ہے، کسی بروکر کی باضابطہ تشہیر یا مالی ضمانت نہیں):\n\n1. AvaTrade\n2. FXCM\n3. EC Markets\n4. GTCFX\n5. Finalto\n6. XM\n7. Trade Nation\n8. GO Markets\n9. IC Markets Global\n10. FP Markets",
        ],
        visualsMap: {
            0: [{ src: "/assets/visuals/forex_broker_bridge_visual.webp", labelEn: "Broker as a Digital Bridge", labelUr: "بروکر ایک ڈیجیٹل پل کے طور پر" }],
            1: [{ src: "/assets/visuals/forex-intro-global.webp", labelEn: "Global Market Access", labelUr: "عالمی مارکیٹ تک رسائی" }],
            2: [{ src: "/assets/visuals/forex_execution_speed_visual.webp", labelEn: "Execution Speed & Spreads", labelUr: "آرڈر مکمل ہونے کی رفتار اور اسپریڈ" }],
            3: [{ src: "/assets/visuals/forex_broker_selection_criteria.webp", labelEn: "Selection Criteria", labelUr: "بروکر کے انتخاب کے معیار" }],
            4: [{ src: "/assets/visuals/forex_top_10_brokers_list.webp", labelEn: "WikiFX Top 10 Brokers", labelUr: "دنیا کے ٹاپ 10 بروکرز" }],
        }
    },
    {
        id: "currency-info",
        titleEn: "Currency Information",
        titleUr: "کرنسی کی معلومات",
        contentEn: [
            "1. How is currency read?",
            "2. How many types of currency pairs?",
            "3. What is major currency?",
            "4. What is cross currency?",
            "5. What is Exotic currency?",
        ],
        contentUr: [
            "۱۔ کرنسی کو کیسے پڑھا جاتا ہے؟",
            "۲۔ کرنسی جوڑوں کی کتنی اقسام ہیں؟",
            "۳۔ میجر کرنسی کیا ہے؟",
            "۴۔ کراس کرنسی کیا ہے؟",
            "۵۔ ایگزاٹک کرنسی کیا ہے؟",
        ],
        answersUr: [
            "کرنسی کو ہمیشہ جوڑوں (Pairs) کی صورت میں پڑھا جاتا ہے،\nکیونکہ ایک کرنسی کو دوسری کرنسی کے مقابلے میں ناپا جاتا ہے۔\n\nمثال: EUR/USD\n\nپہلی کرنسی کو Base Currency کہتے ہیں\nدوسری کرنسی کو Quote Currency کہتے ہیں\nاس کا مطلب ہوتا ہے: 1 یورو خریدنے کے لیے کتنے امریکی ڈالر چاہییں",
            "کرنسی جوڑوں کی تین اقسام ہیں:\n\nمیجر کرنسی\nکراس کرنسی\nایکزوٹک کرنسی",
            "میجر کرنسی وہ کرنسی جوڑے ہیں جن میں US Dollar (USD) شامل ہوتا ہے اور جو دنیا میں سب سے زیادہ استعمال اور ٹریڈ ہوتے ہیں\n\nEUR/USD (یورو / امریکی ڈالر)\nGBP/USD (برطانوی پاؤنڈ / امریکی ڈالر)\nUSD/JPY (امریکی ڈالر / جاپانی ین)\nUSD/CHF (امریکی ڈالر / سوئس فرانک)\nAUD/USD (آسٹریلین ڈالر / امریکی ڈالر)\nUSD/CAD (امریکی ڈالر / کینیڈین ڈالر)",
            "کراس کرنسی وہ جوڑے ہوتے ہیں جن میں US Dollar (USD) شامل نہیں ہوتا۔\n\nیعنی دو دوسری بڑی کرنسیاں آپس میں trade ہوتی ہیں۔\n\nمثالیں:\n\nEUR/GBP (یورو / برطانوی پاؤنڈ)\nEUR/JPY (یورو / جاپانی ین)\nGBP/JPY (پاؤنڈ / ین)\nAUD/JPY (آسٹریلین ڈالر / ین)\nEUR/CHF (یورو / سوئس فرانک)",
            "ایکزوٹک کرنسی وہ جوڑے ہوتے ہیں جن میں:\n\nایک میجر کرنسی (عام طور پر USD)\nاور ایک چھوٹی یا کم ٹریڈ ہونے والی کرنسی شامل ہوتی ہے\n\nیہ جوڑے کم مشہور ہوتے ہیں، کم liquidity ہوتی ہے، اور اسپریڈ زیادہ ہوتا ہے۔\n\nمثالیں:\n\nUSD/TRY (امریکی ڈالر / ترک لیرا)\nUSD/ZAR (امریکی ڈالر / ساؤتھ افریقی رینڈ)\nUSD/MXN (امریکی ڈالر / میکسیکن پیسو)",
        ],
    },
    {
        id: "basic-pairs",
        titleEn: "Basic of Pairs",
        titleUr: "جوڑوں کی بنیادی باتیں",
        contentEn: [
            "1. What are Currencies?",
            "2. What are Commodities?",
            "3. What are Indices?",
            "4. What is Cryptocurrency?",
        ],
        contentUr: [
            "۱۔ کرنسیاں کیا ہیں؟",
            "۲۔ دھاتیں (Commodities) کیا ہیں؟",
            "۳۔ انڈیکس (Indices) کیا ہے؟",
            "۴۔ کرپٹوکرنسی کیا ہے؟",
        ],
        answersUr: [
            "کرنسیاں اصل میں ممالک کے پیسے ہوتے ہیں، بس ڈیجیٹل یا کاغذی شکل میں۔ ہر ملک اپنی کرنسی چلاتا ہے، جیسے پاکستان میں روپے، امریکا میں ڈالر۔\n\nفوریکس میں ہم ان کرنسیوں کو آپس میں trade کرتے ہیں، یعنی ایک کرنسی خریدتے ہیں اور دوسری بیچتے ہیں۔\n\nفوریکس کی مشہور کرنسیاں:\n\nUSD (امریکی ڈالر)\nEUR (یورو)\nGBP (برطانوی پاؤنڈ)\nJPY (جاپانی ین)\nCHF (سوئس فرانک)\nAUD (آسٹریلین ڈالر)\nCAD (کینیڈین ڈالر)\nNZD (نیوزی لینڈ ڈالر)",
            "دھاتیں زمین سے نکلنے والی سخت اور قیمتی چیزیں ہوتی ہیں۔\n\nمشہور دھاتیں:\nسونا (Gold)\nچاندی (Silver)\nپلاٹینم (Platinum)\nپیلیڈیم (Palladium)",
            "انڈیکس (Index) ایک ایسا “پیکج” ہوتا ہے جس میں ایک ملک کی بڑی بڑی کمپنیوں کے شیئرز شامل ہوتے ہیں۔ یہ پورے اسٹاک مارکیٹ کی حالت بتاتا ہے کہ مارکیٹ اوپر جا رہی ہے یا نیچے۔\n\nمشہور انڈیکس:\nUS30 (Dow Jones) – امریکا کی بڑی 30 کمپنیاں\nNAS100 (Nasdaq) – ٹیک کمپنیوں کا انڈیکس\nS&P 500 – امریکا کی 500 بڑی کمپنیاں\nDAX 40 – جرمنی کی بڑی کمپنیاں\nFTSE 100 – برطانیہ کی بڑی کمپنیاں\nNikkei 225 – جاپان کی بڑی کمپنیاں",
            "کرپٹوکرنسی ایک ڈیجیٹل (آن لائن) کرنسی ہے جو صرف انٹرنیٹ پر استعمال ہوتی ہے۔ یہ کسی بینک یا حکومت کے کنٹرول میں نہیں ہوتی، بلکہ ایک سسٹم “blockchain” کے ذریعے چلتی ہے۔\n\nمشہور مثالیں:\nBitcoin (BTC)\nEthereum (ETH)\nBinance Coin (BNB)\nRipple (XRP)\nSolana (SOL)",
        ],
    },
    {
        id: "spread-pips",
        titleEn: "Basic of Spread & Pips",
        titleUr: "اسپریڈ اور پپس کی بنیادی باتیں",
        contentEn: [
            "1. How to make money in Forex?",
            "2. What is Long and Short?",
            "3. What are Pips and Spread?",
        ],
        contentUr: [
            "۱۔ فاریکس میں پیسہ کیسے کمایا جاتا ہے؟",
            "۲۔ لانگ اور شارٹ کیا ہے؟",
            "۳۔ پپ اور اسپریڈ کیا ہے؟",
        ],
        answersUr: [
            "فاریکس میں پیسہ کرنسی کی قیمت کے فرق (price difference) سے کمایا جاتا ہے۔\nآپ کوئی کرنسی دیکھتے ہو (مثلاً EUR/USD)\nاگر آپ سمجھو قیمت اوپر جائے گی → آپ Buy کرتے ہو\nجب قیمت اوپر چلی جائے → آپ trade close کرتے ہو → profit\nاگر آپ سمجھو قیمت نیچے جائے گی → آپ Sell کرتے ہو\nجب قیمت نیچے آ جائے → آپ trade close کرتے ہو → profit",
            "لانگ (Long) اور شارٹ (Short) فاریکس کے دو basic طریقے ہیں trade کرنے کے۔\n\nلانگ (Long) = خریدنا (Buy کرنا) جب قیمت اوپر جانے کی امید ہو\nشارٹ (Short) = بیچنا (Sell کرنا) جب قیمت نیچے گرنے کی امید ہو",
            "Pip کیا ہے؟\nPip فاریکس میں price change کا سب سے چھوٹا یونٹ ہوتا ہے۔\nPip Value: 0.01 (Gold پر)\n\nSpread کیا ہے؟\nBuy price (Ask) اور Sell price (Bid) کے درمیان فرق کو اسپریڈ کہتے ہیں، جو بروکر کی فیس ہوتی ہے۔",
        ],
    },
    {
        id: "lot-size",
        titleEn: "Lot Size & Risk Management",
        titleUr: "لاٹ سائز اور رسک مینجمنٹ",
        contentEn: [
            "1. What is Lot size?",
            "2. What are the types of lot sizes?",
            "3. What is the lot sizing schedule for account balances?",
            "4. What is TP (Take Profit)?",
            "5. What is SL (Stop Loss)?",
            "6. What is Break Even?",
        ],
        contentUr: [
            "۱۔ لاٹ سائز کیا ہے؟",
            "۲۔ لاٹ سائز کی کتنی اقسام ہیں؟",
            "۳۔ اکاؤنٹ بیلنس کے مطابق لاٹ سائز",
            "۴۔ ٹی پی (TP) کیا ہے؟",
            "۵۔ ایس ایل (SL) کیا ہے؟",
            "۶۔ بریک ایون (Break Even) کیا ہے؟",
        ],
        answersUr: [
            "لاٹ سائز فاریکس میں اس مقدار کو کہتے ہیں جس میں آپ ٹریڈ کرتے ہو، یعنی آپ کتنی بڑی trade لگا رہے ہو۔\n\nلاٹ سائز = آپ کی trade کا والیم (کتنا پیسہ market میں لگا رہے ہو)",
            "لاٹ سائز کی 3 بنیادی اقسام ہیں:\n\n1. Standard Lot (1.00) – بڑی ٹریڈ، منافع اور نقصان دونوں زیادہ\n2. Mini Lot (0.10) – درمیانی ٹریڈ، متوازن رسک\n3. Micro Lot (0.01) – چھوٹی ٹریڈ، نئے ٹریڈرز کے لیے محفوظ ترین",
            {
                isTable: true,
                headers: ["اکاؤنٹ بیلنس (USD)", "محفوظ لاٹ سائز"],
                rows: [
                    ["100", "0.01"],
                    ["200", "0.02"],
                    ["300", "0.03"],
                    ["500", "0.05"],
                    ["1000", "0.10"],
                ]
            },
            "TP یعنی Take Profit: وہ مقررہ قیمت جہاں ٹریڈ خود بخود منافع کے ساتھ بند ہو جاتی ہے۔",
            "SL یعنی Stop Loss: وہ حفاظتی حد جہاں ٹریڈ خود بخود بند ہو جاتی ہے تاکہ مزید نقصان نہ ہو۔",
            "Break Even: وہ مرحلہ جب ٹریڈ کا اسٹاپ لاس انٹری پوائنٹ پر منتقل کر دیا جائے تاکہ نقصان کا رسک صفر ہو جائے۔"
        ],
    },
    {
        id: "market-orders",
        titleEn: "Market Orders",
        titleUr: "مارکیٹ آرڈرز",
        contentEn: [
            "1. What is an Order?",
            "2. How many types of Orders?",
            "3. What is Market Order?",
            "4. What is Limit Order?",
            "5. What is Stop Order?",
        ],
        contentUr: [
            "۱۔ آرڈر کیا ہے؟",
            "۲۔ آرڈرز کی کتنی اقسام ہیں؟",
            "۳۔ مارکیٹ آرڈر کیا ہے؟",
            "۴۔ لمٹ آرڈر کیا ہے؟",
            "۵۔ اسٹاپ آرڈر کیا ہے؟",
        ],
        answersUr: [
            "فاریکس میں آرڈر وہ ہدایت یا حکم ہے جو آپ بروکر کو دیتے ہیں تاکہ مخصوص قیمت پر ٹریڈ کھولی یا بند کی جا سکے۔",
            "آرڈرز کی بنیادی اقسام:\n۱۔ مارکیٹ آرڈر (Market Order)\n۲۔ لمٹ آرڈر (Limit Order)\n۳۔ اسٹاپ آرڈر (Stop Order)",
            "مارکیٹ آرڈر وہ ہوتا ہے جس میں آپ فوراً موجودہ لائیو ریٹ پر Buy یا Sell کرتے ہیں۔",
            "لمٹ آرڈر وہ ہوتا ہے جس میں آپ مارکیٹ کو موجودہ قیمت سے بہتر قیمت پر آنے پر خریدنے یا بیچنے کا حکم دیتے ہیں (Buy Limit نیچے سے خریدنا، Sell Limit اوپر سے بیچنا)۔",
            "اسٹاپ آرڈر وہ ہوتا ہے جس میں مارکیٹ ایک خاص لیول کو توڑ کر آگے نکلے تو ٹریڈ ایکٹیویٹ ہوتی ہے (بریک آؤٹ ٹریڈنگ کے لیے)۔"
        ]
    },
    {
        id: "chart",
        titleEn: "Trading Charts",
        titleUr: "ٹریڈنگ چارٹس",
        contentEn: [
            "1. What is a forex chart?",
            "2. How many types of chart?",
            "3. Why is Candlestick chart more important?",
        ],
        contentUr: [
            "۱۔ فاریکس چارٹ کیا ہے؟",
            "۲۔ چارٹ کی کتنی اقسام ہیں؟",
            "۳۔ کینڈل اسٹک چارٹ زیادہ اہم کیوں ہے؟",
        ],
        answersUr: [
            "فاریکس چارٹ قیمت کی ماضی اور حال کی نقل و حرکت کا تصویری گراف ہوتا ہے، جس سے مارکیٹ کا رخ سمجھا جاتا ہے۔",
            "چارٹ کی 3 اہم اقسام ہیں:\n۱۔ لائن چارٹ (Line Chart)\n۲۔ بار چارٹ (Bar Chart)\n۳۔ کینڈل اسٹک چارٹ (Candlestick Chart)",
            "کینڈل اسٹک چارٹ اس لیے سب سے اہم ہے کیونکہ یہ ایک نظر میں اوپن، ہائی، لو اور کلوز (OHLC) کی مکمل معلومات فراہم کرتا ہے اور خریداروں و فروخت کنندگان کی نفسیات ظاہر کرتا ہے۔"
        ],
    },
    {
        id: "trends",
        titleEn: "Market Trends",
        titleUr: "مارکیٹ ٹرینڈز",
        contentEn: [
            "1. What is trend?",
            "2. What are the types of trends?",
            "3. When do trends occur?",
            "4. What is the profit and loss of the trend?",
        ],
        contentUr: [
            "۱۔ ٹرینڈ کیا ہے؟",
            "۲۔ ٹرینڈز کی کتنی اقسام ہیں؟",
            "۳۔ ٹرینڈز کب ہوتے ہیں؟",
            "۴۔ ٹرینڈ میں منافع اور نقصان کیا ہے؟",
        ],
        answersUr: [
            "ٹرینڈ سے مراد مارکیٹ کی عمومی سمت (Direction) ہے جس رخ پر قیمت طویل وقت تک حرکت کر رہی ہو۔",
            "ٹرینڈز کی تین اقسام ہیں:\n۱۔ اپ ٹرینڈ (Uptrend): قیمت اوپر کی طرف بڑھ رہی ہو۔\n۲۔ ڈاؤن ٹرینڈ (Downtrend): قیمت مسلسل گر رہی ہو۔\n۳۔ سائیڈ ویز ٹرینڈ (Sideways): قیمت ایک تنگ دائرے میں گھوم رہی ہو۔",
            "ٹرینڈز عام طور پر بڑے سیشنز (لندن اور نیویارک) کے دوران اور اہم معاشی خبروں کے وقت جنم لیتے ہیں۔",
            "ٹرینڈ کے ساتھ چلنا (Trend is your friend) سب سے زیادہ منافع بخش حکمت عملی ہے، جبکہ ٹرینڈ کے الٹ ٹریڈ لگانا نقصان کی سب سے بڑی وجہ بنتی ہے۔"
        ],
    },
    {
        id: "sessions",
        titleEn: "Forex Trading Sessions",
        titleUr: "فاریکس ٹریڈنگ سیشنز",
        contentEn: [
            "1. How many sessions are there in Forex?",
            "2. When are the market opening and closing times?",
            "3. What is the Asian session called?",
            "4. Which pairs should be traded in the Asian session?",
        ],
        contentUr: [
            "۱۔ فاریکس میں کتنے سیشنز ہیں؟",
            "۲۔ مارکیٹ کے کھلنے اور بند ہونے کے اوقات کیا ہیں؟",
            "۳۔ ایشین سیشن کو کیا کہا جاتا ہے؟",
            "۴۔ ایشین سیشن میں کون سے جوڑے ٹریڈ کرنے چاہیے؟",
        ],
        answersUr: [
            "فاریکس میں 4 بڑے عالمی سیشنز ہوتے ہیں:\n۱۔ سڈنی سیشن (Sydney)\n۲۔ ٹوکیو سیشن (Tokyo)\n۳۔ لندن سیشن (London)\n۴۔ نیویارک سیشن (New York)",
            {
                isTable: true,
                preText: "فاریکس سیشنز کے اوقات (پاکستان معیاری وقت PKT کے مطابق):",
                headers: ["سیشن", "کھلنے کا وقت (PKT)", "بند ہونے کا وقت (PKT)"],
                rows: [
                    ["سڈنی سیشن", "03:00 AM", "12:00 PM"],
                    ["ٹوکیو سیشن", "04:00 AM", "01:00 PM"],
                    ["لندن سیشن", "01:00 PM", "10:00 PM"],
                    ["نیویارک سیشن", "05:00 PM", "02:00 AM"],
                ],
                postText: "سب سے زیادہ اتار چڑھاؤ لندن اور نیویارک اوورلیپ (شام ۵ بجے سے رات ۹ بجے PKT) میں ملتا ہے۔ نوٹ: موسم گرما و سرما (Daylight Saving Time - DST) سے اوقات ۱ گھنٹہ آگے پیچھے ہو سکتے ہیں۔"
            },
            "ایشین سیشن کو ٹوکیو سیشن کہا جاتا ہے کیونکہ ایشیا کا سب سے بڑا مالیاتی مرکز ٹوکیو ہے۔",
            "ایشین سیشن میں جاپانی ین (JPY)، آسٹریلین ڈالر (AUD) اور نیوزی لینڈ ڈالر (NZD) کے جوڑے سب سے فعال ہوتے ہیں۔"
        ]
    },
    {
        id: "analysis",
        titleEn: "Market Analysis",
        titleUr: "مارکیٹ کا تجزیہ",
        contentEn: [
            "1. What is Analysis?",
            "2. How many types of Analysis?",
            "3. What is Fundamental Analysis?",
            "4. What is Technical Analysis?",
        ],
        contentUr: [
            "۱۔ تجزیہ کیا ہے؟",
            "۲۔ تجزیہ کی کتنی اقسام ہیں؟",
            "۳۔ فنڈامنٹل تجزیہ کیا ہے؟",
            "۴۔ ٹیکنیکل تجزیہ کیا ہے؟",
        ],
        answersUr: [
            "تجزیہ کا مطلب ہے چارٹ، ڈیٹا اور معاشی حالات کو سمجھ کر مستقبل کی قیمت کا درست اندازہ لگانا۔",
            "فاریکس میں ۲ بنیادی تجزیاتی طریقے ہیں:\n۱۔ فنڈامنٹل تجزیہ (Fundamental Analysis)\n۲۔ ٹیکنیکل تجزیہ (Technical Analysis)",
            "فنڈامنٹل تجزیہ معاشی خبروں، شرح سود، مہنگائی اور بیرونی معاشی حالات کے مطالعے کو کہتے ہیں۔",
            "ٹیکنیکل تجزیہ چارٹ، سپورٹ و ریزسٹنس، اور کینڈل اسٹک پیٹرنز کی بنیاد پر فیصلے کرنے کا نام ہے۔"
        ]
    },
    {
        id: "benefits",
        titleEn: "Benefits of Forex",
        titleUr: "فاریکس کے فوائد",
        contentEn: [
            "1. Benefits of Forex",
            "2. Benefits of Beginner trading",
        ],
        contentUr: [
            "۱۔ فاریکس کے فوائد",
            "۲۔ ابتدائی ٹریڈنگ کے فوائد",
        ],
        answersUr: [
            "۱۔ ہفتے میں ۵ دن ۲۴ گھنٹے مارکیٹ کھلی رہتی ہے۔\n۲۔ دنیا کے کسی بھی کونے سے موبائل یا لیپ ٹاپ سے کام کیا جا سکتا ہے۔\n۳۔ کم لاگت سے شروعات ممکن ہے۔\n۴۔ مارکیٹ اوپر جائے یا نیچے، دونوں صورتوں میں نفع کمانا ممکن ہے۔\n۵۔ دنیا کی سب سے زیادہ لیکویڈیٹی والی منڈی۔",
            "نئے ٹریڈر کے لیے فوائد:\n۱۔ ڈیمو اکاؤنٹ پر بغیر کسی حقیقی مالی نقصان کے سیکھنے کا موقع۔\n۲۔ مائیکرو لاٹس (0.01) کے ذریعے کم ترین رسک۔\n۳۔ نظم و ضبط اور جذباتی کنٹرول کی عملی تربیت۔"
        ]
    }
];

export const COURSE_03_SECTIONS: CourseSection[] = NEW_BASIC_COURSE_SECTIONS as CourseSection[];

export const CHAPTERS_META: ChapterMeta[] = [
    {
        chapterNumber: 1,
        slug: "intro",
        titleEn: "Introduction to Markets",
        titleUr: "مارکیٹوں کا تعارف",
        descriptionEn: "Understanding the difference between physical, online, stock, and digital markets.",
        descriptionUr: "فزیکل، آن لائن، اسٹاک اور ڈیجیٹل مارکیٹوں کے درمیان فرق کو سمجھنا",
        duration: "10 mins",
        lessonCount: 5,
        sections: COURSE_01_SECTIONS,
    },
    {
        chapterNumber: 2,
        slug: "lesson-01-intro-forex",
        titleEn: "Basic Forex Course",
        titleUr: "فاریکس کی بنیادی تعلیم",
        descriptionEn: "Learn the basics of foreign exchange markets, currency pairs, pips, and market mechanics.",
        descriptionUr: "غیر ملکی کرنسی کی منڈیوں، کرنسی کے جوڑوں اور ٹریڈنگ کی بنیادی باتیں سیکھیں",
        duration: "20 mins",
        lessonCount: 13,
        sections: COURSE_02_SECTIONS,
    },
    {
        chapterNumber: 3,
        slug: "new-basic-course",
        titleEn: "New Basic Forex Course",
        titleUr: "بنیادی فاریکس ٹریڈنگ کورس",
        descriptionEn: "Complete 14-topic foundational course covering market mechanics, brokers, orders, pips, MT5, and analysis with 70 key Q&As.",
        descriptionUr: "فاریکس مارکیٹ، بروکرز، آرڈرز، پپس، ٹرینڈز اور ایم ٹی ۵ کے مکمل ۱۴ ابواب اور ۷۰ اہم وضاحتی سوال و جواب",
        duration: "35 mins",
        lessonCount: 14,
        sections: COURSE_03_SECTIONS,
    }
];

export function getAllChapters(): ChapterMeta[] {
    return CHAPTERS_META;
}

export function getChapterByNumber(num: number): ChapterMeta | undefined {
    return CHAPTERS_META.find(c => c.chapterNumber === num);
}

export function getChapterBySlug(slug: string): ChapterMeta | undefined {
    return CHAPTERS_META.find(c => c.slug === slug || (slug === 'technical-analysis' && c.slug === 'new-basic-course'));
}

export function getFullCourseStats() {
    const totalChapters = CHAPTERS_META.length;
    const totalSections = CHAPTERS_META.reduce((acc, c) => acc + c.sections.length, 0);
    const totalQuestions = CHAPTERS_META.reduce((acc, c) => 
        acc + c.sections.reduce((sAcc, s) => sAcc + s.contentEn.length, 0), 0
    );
    return { totalChapters, totalSections, totalQuestions };
}
