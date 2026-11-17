"use client";

import { QuestionCard } from "@/components/content/QuestionCard";

interface TableAnswer {
    isTable: boolean;
    headers: string[];
    rows: string[][];
    preText?: string;
    postText?: string;
}

interface ProcessStep {
    num: number | string;
    sign?: string;
    titleUr: string;
    titleEn?: string;
    descUr?: string;
}

interface ProcessAnswer {
    isProcess: boolean;
    intro?: string;
    steps: ProcessStep[];
    outro?: string;
}

export interface Section {
    id: string;
    titleEn: string;
    titleUr: string;
    contentEn: string[];
    contentUr: string[];
    answersUr?: (string | TableAnswer | ProcessAnswer)[];
    visualsMap?: Record<number, { src: string; labelEn: string; labelUr: string; wide?: boolean }[]>;
}

export const NEW_BASIC_COURSE_SECTIONS: Section[] = [
    // 01 : فاریکس مارکیٹ کا تعارف
    {
        id: "forex-market-intro",
        titleEn: "01. Introduction to Forex Market",
        titleUr: "۰۱ : فاریکس مارکیٹ کا تعارف",
        contentEn: [
            "1. What is the Forex Market and how does it work?",
            "2. How is the Forex market different from the stock market?",
            "3. How can profit be made in both rising and falling markets?",
            "4. Who are the major participants in the Forex market?",
            "5. What does a beginner need to start Forex trading?",
        ],
        contentUr: [
            "۱۔ فاریکس (Forex) مارکیٹ کیا ہے اور یہ کیسے کام کرتی ہے؟",
            "۲۔ فاریکس مارکیٹ عام اسٹاک مارکیٹ سے کن باتوں میں مختلف ہے؟",
            "۳۔ مارکیٹ چڑھنے یا گرنے دونوں صورتوں میں نفع کیسے کمایا جاتا ہے؟",
            "۴۔ فاریکس مارکیٹ کے اہم شرکاء کون ہیں اور ان کا کیا کردار ہے؟",
            "۵۔ ایک نئے ٹریڈر کو فاریکس ٹریڈنگ شروع کرنے کے لیے کیا چیزیں درکار ہیں؟",
        ],
        answersUr: [
            "فاریکس (Foreign Exchange) دنیا کی سب سے بڑی اور زیادہ لین دین والی مالیاتی منڈی ہے جہاں عالمی کرنسیوں کی خرید و فروخت جوڑوں (Currency Pairs) کی شکل میں ہوتی ہے۔\nجب آپ کسی ایک ملک کی کرنسی خریدتے ہیں تو بیک وقت دوسرے ملک کی کرنسی فروخت ہو رہی ہوتی ہے (جیسے EUR/USD)۔\nاس تجارت کا بنیادی مقصد کرنسیوں کے نرخوں کے اتار چڑھاؤ سے منافع کمانا ہے۔",
            "اسٹاک مارکیٹ کی ایک مخصوص سینٹرل بلڈنگ اور محدود دفتری اوقات ہوتے ہیں، جبکہ فاریکس ایک غیر مرکزی منڈی (Decentralized Market) ہے جو ہفتے میں 24 گھنٹے اور 5 دن مسلسل چلتی ہے۔\nاس کا یومیہ تجارتی حجم ساڑھے سات ٹریلین ڈالر سے زائد ہے، جس کی وجہ سے اس میں خرید و فروخت سب سے تیز اور ہر وقت ممکن ہوتی ہے۔",
            "فاریکس ایک ٹو وے مارکیٹ (Two-Way Market) ہے۔\nاگر تجزیے کے مطابق قیمت اوپر جانے کی امید ہو تو آپ بائے (Buy) کی پوزیشن لیتے ہیں۔\nاگر قیمت نیچے گرنے کا امکان ہو تو آپ سیل (Sell) کا آرڈر لگا کر مارکیٹ کے گرنے پر بھی برابر منافع کما سکتے ہیں۔",
            "مارکیٹ کے اہم بڑے ستون مرکزی بینکس (جو شرح سود اور معاشی پالیسی کنٹرول کرتے ہیں)، بڑے کمرشل بینکس اور ملٹی نیشنل کارپوریشنز ہیں۔\nہم جیسے عام افراد کو ریٹیل ٹریڈرز (Retail Traders) کہا جاتا ہے، جو آن لائن بروکر کے ذریعے اس گلوبل مارکیٹ میں حصہ لیتے ہیں۔",
            "شروع کرنے کے لیے ایک مستحکم انٹرنیٹ کنکشن، موبائل یا کمپیوٹر، کسی اچھے ریگولیٹڈ بروکر کے پاس اکاؤنٹ، اور ٹریڈنگ سافٹ ویئر (جیسے MetaTrader 5) درکار ہوتا ہے۔\nسب سے ضروری چیز مارکیٹ کی مکمل بنیادی تعلیم اور ڈیمو اکاؤنٹ پر مناسب مشق ہے۔\n\n★ سنہری اصول: منصوبہ بندی + رسک مینجمنٹ + مستقل مزاجی = کامیابی",
        ],
        visualsMap: {
            0: [{ src: "/assets/visuals/forex-real-mandi.webp", labelEn: "Global Forex Market", labelUr: "عالمی فاریکس مارکیٹ" }],
            2: [{ src: "/assets/visuals/forex-buy-sell.webp", labelEn: "Two-Way Market (Buy & Sell)", labelUr: "ٹو وے مارکیٹ (بائے اور سیل)" }],
        }
    },

    // 02 : فاریکس کی حیثیت اور مارکیٹ کا حجم
    {
        id: "forex-market-volume",
        titleEn: "02. Forex Status & Market Volume",
        titleUr: "۰۲ : فاریکس کی حیثیت اور مارکیٹ کا حجم",
        contentEn: [
            "1. What is the global standing and regulatory structure of Forex?",
            "2. What is the daily trading volume of Forex and why does it matter?",
            "3. What does Over-The-Counter (OTC) market really mean?",
            "4. What are the advantages of high liquidity for retail traders?",
            "5. How does Forex compare against Stocks and Crypto markets?",
        ],
        contentUr: [
            "۱۔ فاریکس مارکیٹ کی عالمی حیثیت اور قانونی ساخت کیا ہے؟",
            "۲۔ فاریکس مارکیٹ کا روزانہ تجارتی حجم کتنا ہے اور اس کی کیا اہمیت ہے؟",
            "۳۔ اوور دی کاؤنٹر (OTC) مارکیٹ ہونے کا اصل مفہوم کیا ہے؟",
            "۴۔ فاریکس مارکیٹ کی اعلیٰ لیکویڈیٹی (High Liquidity) کے ٹریڈر کو کیا فوائد ہیں؟",
            "۵۔ دیگر تمام اسٹاک اور کرپٹو مارکیٹس کے مقابلے میں فاریکس مارکیٹ کا موازنہ کیا ہے؟",
        ],
        answersUr: [
            "فاریکس ایک باضابطہ اور عالمی سطح پر تسلیم شدہ مالیاتی منڈی ہے جو بین الاقوامی مالیاتی اداروں اور ریگولیٹری باڈیز (جیسے FCA, ASIC, CySEC) کے سخت قوانین کے تحت چلتی ہے۔\nیہ دنیا کے مرکزی بینکوں کے بین الاقوامی لین دین اور کرنسی ذخائر کو مستحکم رکھنے کا بنیادی ستون ہے۔",
            "بینک فار انٹرنیشنل سیٹلمنٹس (BIS) کے مطابق فاریکس کا یومیہ لین دین 7.5 ٹریلین ڈالرز سے بھی تجاوز کر چکا ہے۔\nیہ غیر معمولی حجم اس بات کی ضمانت دیتا ہے کہ مارکیٹ میں کیش فلو بلا تعطل جاری رہتا ہے اور کوئی بھی فرد یا ادارہ اکیلے اس پر قابو نہیں پا سکتا۔",
            "اوور دی کاؤنٹر (OTC) کا مطلب ہے کہ فاریکس کی کوئی واحد جسمانی بلڈنگ یا سینٹرل ایکسچینج فلور نہیں ہے، بلکہ یہ دنیا بھر کے بڑے بینکوں، بروکرز اور کمپیوٹر سرورز کا ایک الیکٹرانک انٹر بینک نیٹ ورک ہے۔ تمام خریدار اور بیچنے والے براہِ راست آن لائن نیٹ ورک پر منسلک ہوتے ہیں۔",
            "ہائی لیکویڈیٹی کا مطلب ہے کہ مارکیٹ میں ہر وقت اربوں ڈالرز کے خریدار اور بیچنے والے موجود ہیں۔\nاس کا سب سے بڑا فائدہ یہ ہے کہ آپ کی ٹریڈ پلک جھپکتے (بغیر تاخیر) لگتی اور کٹتی ہے، قیمتوں میں ہیرا پھیری کے امکانات نہ ہونے کے برابر ہوتے ہیں اور بروکر کا اسپریڈ کم رہتا ہے۔",
            "نیویارک اسٹاک ایکسچینج (NYSE) کا یومیہ والیم تقریباً 200 ارب ڈالر اور کرپٹو کا چند درجن ارب ڈالر ہوتا ہے، جبکہ فاریکس ان تمام مارکیٹس سے کئی گنا زیادہ وسیع ہے۔\nیہی لامحدود حجم فاریکس کو مالی دنیا کی سب سے مستحکم، متحرک اور مواقع سے بھرپور منڈی بناتا ہے۔\n\n★ سنہری اصول: منصوبہ بندی + رسک مینجمنٹ + مستقل مزاجی = کامیابی",
        ],
        visualsMap: {
            1: [{ src: "/assets/visuals/forex_market_size_visual.webp", labelEn: "Daily Trading Volume ($7.5T+)", labelUr: "روزانہ تجارتی حجم ($7.5 ٹریلین)" }],
            4: [{ src: "/assets/visuals/forex_market_scale_comparison_v2.webp", labelEn: "Forex vs Stock Markets", labelUr: "فاریکس بمقابلہ اسٹاک مارکیٹ" }],
        }
    },

    // 03 : بروکر کی اہمیت اور اس کا کردار
    {
        id: "broker-role-importance",
        titleEn: "03. Importance of Broker & Its Role",
        titleUr: "۰۳ : بروکر کی اہمیت اور اس کا کردار",
        contentEn: [
            "1. What is a Forex Broker and why is it necessary?",
            "2. Why is choosing a regulated broker mandatory?",
            "3. How does a broker make money? (Spread & Commission)",
            "4. What is the difference between Market Maker and ECN brokers?",
            "5. What 4 key factors must be considered when choosing a broker?",
        ],
        contentUr: [
            "۱۔ فاریکس بروکر (Forex Broker) کیا ہوتا ہے اور اس کی بنیادی ضرورت کیوں ہے؟",
            "۲۔ ریگولیٹڈ بروکر (Regulated Broker) کا انتخاب کرنا کیوں لازمی ہے؟",
            "۳۔ بروکر کس طرح کمائی کرتا ہے؟ (اسپریڈ اور کمیشن)",
            "۴۔ مارکیٹ میکر بمقابلہ ای سی این (Market Maker vs ECN) بروکر میں کیا فرق ہے؟",
            "۵۔ ایک بہترین بروکر کا انتخاب کرتے وقت کن 4 چیزوں کا خیال رکھنا چاہیے؟",
        ],
        answersUr: [
            "فاریکس بروکر ایک مالیاتی ادارہ اور تھرڈ پارٹی (پل) ہے جو ایک عام ریٹیل ٹریڈر کو انٹر بینک فاریکس مارکیٹ سے جوڑتا ہے۔\nچونکہ عام افراد براہِ راست بینکوں میں ملین ڈالر کی ٹریڈ نہیں کر سکتے، اس لیے بروکر ہمیں سافٹ ویئر (جیسے MT5)، لیوریج اور اکاؤنٹس کی سہولت مہیا کرتا ہے۔",
            "ریگولیٹڈ بروکر کا مطلب ہے کہ وہ عالمی مالیاتی اداروں (FCA, CySEC, ASIC) کے سخت قوانین کا پابند ہے۔\nریگولیشن کی وجہ سے بروکر کلائنٹ کے فنڈز کو اپنے اکاؤنٹس سے الگ (Segregated) رکھتا ہے، منافع پر بلا جواز روک ٹوک نہیں لگاتا اور مارکیٹ قیمتوں میں کوئی ہیرا پھیری نہیں کر سکتا۔",
            "بروکر کوئی خیراتی ادارہ نہیں ہے، وہ بنیادی طور پر دو طریقوں سے منافع کماتا ہے:\n1. اسپریڈ (Spread) یعنی خرید و فروخت کی قیمت کے درمیان معمولی فرق\n2. بعض خاص اکاؤنٹس (جیسے Raw Spread یا ECN) پر فی لاٹ فکسڈ کمیشن چارج کر کے۔",
            "مارکیٹ میکر (B-Book) خود ٹریڈ کا دوسرا فریق بنتا ہے اور آپ کے ہارنے پر اسے نفع ہو سکتا ہے۔\nجبکہ ECN/STP (A-Book) بروکر آپ کے آرڈرز کو براہِ راست بین الاقوامی بینکوں اور لیکویڈیٹی فراہم کنندگان کو پاس کرتا ہے جس میں ٹریڈر اور بروکر میں کوئی مفادات کا تصادم نہیں ہوتا۔",
            "بروکر منتخب کرتے وقت درج ذیل 4 نکات کا خیال رکھیں:\n1. معتبر ریگولیشن (FCA, ASIC, CySEC)\n2. ڈپازٹ اور ودڈرا کی فوری رفتار\n3. کم ترین اسپریڈز اور سلیپیج نہ ہونا\n4. 24/7 فعال کسٹمر سپورٹ کا ہونا ازحد ضروری ہے۔ ہمیشہ اچھی ریپوٹیشن والے بروکر پر ہی ریل اکاؤنٹ بنائیں۔\n\n★ سنہری اصول: منصوبہ بندی + رسک مینجمنٹ + مستقل مزاجی = کامیابی",
        ],
        visualsMap: {
            0: [{ src: "/assets/visuals/forex_broker_bridge_visual.webp", labelEn: "Broker as a Digital Bridge", labelUr: "بروکر ایک ڈیجیٹل پل کے طور پر" }],
            4: [{ src: "/assets/visuals/forex_broker_selection_criteria.webp", labelEn: "Broker Checklist Criteria", labelUr: "بروکر کے انتخاب کے بنیادی معیارات" }],
        }
    },

    // 04 : عالمی کرنسیاں اور ان کی معلومات
    {
        id: "global-currencies-info",
        titleEn: "04. Global Currencies & Their Information",
        titleUr: "۰۴ : عالمی کرنسیاں اور ان کی معلومات",
        contentEn: [
            "1. How are currency codes formed in Forex?",
            "2. What are the 8 major currencies in the world?",
            "3. Why is the US Dollar called the King of Forex?",
            "4. What are Safe Haven currencies and when do they move?",
            "5. What are Commodity Currencies and which countries issue them?",
        ],
        contentUr: [
            "۱۔ فاریکس مارکیٹ میں کرنسی کے کوڈز (Currency Codes) کیسے بنتے ہیں؟",
            "۲۔ دنیا کی 8 بڑی کرنسیاں (Major Currencies) کون سی ہیں؟",
            "۳۔ امریکی ڈالر (USD) کو فاریکس کا بادشاہ (King of Forex) کیوں کہا جاتا ہے؟",
            "۴۔ سیف ہیون (Safe Haven) کرنسیاں کیا ہوتی ہیں اور یہ کب حرکت کرتی ہیں؟",
            "۵۔ کموڈٹی کرنسیاں (Commodity Currencies) کن ممالک کی ہیں اور کیوں؟",
        ],
        answersUr: [
            "ہر کرنسی کا 3 حروف پر مشتمل بین الاقوامی ISO کوڈ ہوتا ہے۔\nپہلے دو حروف ملک کا نام اور تیسرا حرف کرنسی کا نام ظاہر کرتا ہے۔\nمثلاً USD میں US سے مراد United States اور D سے Dollar، اسی طرح GBP (Great Britain Pound) اور JPY (Japanese Yen)۔",
            "عالمی معیشت کے 8 بڑے ستون درج ذیل ہیں:\n1. امریکی ڈالر (USD)\n2. یورو (EUR)\n3. برطانوی پاؤنڈ (GBP)\n4. جاپانی ین (JPY)\n5. آسٹریلوی ڈالر (AUD)\n6. کینیڈین ڈالر (CAD)\n7. سوئس فرانک (CHF)\n8. نیوزی لینڈ ڈالر (NZD)",
            "امریکی ڈالر دنیا کی بنیادی ریزرو کرنسی (Reserve Currency) ہے۔\nفاریکس مارکیٹ کے تقریباً 88 فیصد لین دین میں کسی نہ کسی طرف امریکی ڈالر شامل ہوتا ہے۔\nعالمی تیل، سونا اور بڑی اجناس کی قیمتیں بھی بنیادی طور پر ڈالر میں طے کی جاتی ہیں۔",
            "سوئس فرانک (CHF) اور جاپانی ین (JPY) کو سیف ہیون مانا جاتا ہے۔\nجب دنیا میں کوئی جنگ، معاشی بحران یا غیر یقینی صورتحال پیدا ہوتی ہے تو عالمی سرمایہ کار اپنا پیسہ محفوظ رکھنے کے لیے ان مستحکم کرنسیوں میں منتقل کرتے ہیں۔",
            "کینیڈین ڈالر (CAD)، آسٹریلوی ڈالر (AUD) اور نیوزی لینڈ ڈالر (NZD) کو کموڈٹی کرنسیاں کہتے ہیں۔\nکیونکہ ان ممالک کی معیشت کا بڑا دارومدار خام تیل، سونا، لوہا اور زراعت کی برآمدات پر ہوتا ہے، اس لیے عالمی اجناس کی قیمتیں ان کے ریٹس پر اثر ڈالتی ہیں۔\n\n★ سنہری اصول: منصوبہ بندی + رسک مینجمنٹ + مستقل مزاجی = کامیابی",
        ],
        visualsMap: {
            1: [{ src: "/assets/visuals/forex-pairs.webp", labelEn: "8 Major World Currencies", labelUr: "دنیا کی ۸ بڑی کرنسیاں" }],
            2: [{ src: "/assets/visuals/usd_global_dominance_visual.webp", labelEn: "USD Global Reserve Currency", labelUr: "امریکی ڈالر کی عالمی برتری" }],
        }
    },

    // 05 : کرنسی پیئرز کی بنیادی باتیں
    {
        id: "currency-pairs-basics",
        titleEn: "05. Currency Pairs Basics",
        titleUr: "۰۵ : کرنسی پیئرز کی بنیادی باتیں",
        contentEn: [
            "1. What is a currency pair, and what is Base vs Quote currency?",
            "2. What are Major Currency Pairs and what is their list?",
            "3. What are Minor or Cross currency pairs?",
            "4. What are Exotic Pairs and why is caution necessary?",
            "5. Which currency pairs should beginners practice on?",
        ],
        contentUr: [
            "۱۔ کرنسی پیئر (Currency Pair) کیا ہے، اور بیس بمقابلہ کوٹ کرنسی کیا ہوتی ہے؟",
            "۲۔ میجر کرنسی پیئرز (Major Pairs) سے کیا مراد ہے اور ان کی فہرست کیا ہے؟",
            "۳۔ مائنر یا کراس پیئرز (Minor / Cross Pairs) کون سے ہوتے ہیں؟",
            "۴۔ ایگزوٹک کرنسی پیئرز (Exotic Pairs) کیا ہیں اور ان سے احتیاط کیوں ضروری ہے؟",
            "۵۔ نئے ٹریڈر کو شروع میں کن پیئرز پر ٹریڈنگ پریکٹس کرنی چاہیے؟",
        ],
        answersUr: [
            "کرنسی ہمیشہ جوڑے میں لکھی جاتی ہے جیسے EUR/USD۔\nپہلی کرنسی کو بیس کرنسی (Base Currency) اور دوسری کو کوٹ کرنسی (Quote Currency) کہا جاتا ہے۔\nاس کی قیمت بتاتی ہے کہ 1 بیس کرنسی خریدنے کے لیے آپ کو کتنی کوٹ کرنسی درکار ہوگی۔",
            "وہ تمام پیئرز جن میں امریکی ڈالر (USD) لازمی طور پر دنیا کی کسی دوسری بڑی کرنسی کے ساتھ جڑا ہو، میجر پیئرز کہلاتے ہیں۔\nمثلاً EUR/USD, GBP/USD, USD/JPY, USD/CHF, AUD/USD, USD/CAD اور NZD/USD۔\nان میں مارکیٹ کا سب سے زیادہ ٹریڈنگ والیم ہوتا ہے۔",
            "جن پیئرز میں دنیا کی دو بڑی کرنسیاں تو آپس میں ٹریڈ ہو رہی ہوں لیکن ان میں امریکی ڈالر شامل نہ ہو، انہیں کراس یا مائنر پیئر کہا جاتا ہے۔\nمثلاً EUR/GBP, GBP/JPY, EUR/AUD وغیرہ۔ ان میں بھی اچھی رفتار اور نفع کے مواقع ہوتے ہیں۔",
            "جب ایک بڑی کرنسی کسی ترقی پذیر یا ابھرتی ہوئی معیشت کی کرنسی کے ساتھ جڑی ہو (جیسے USD/TRY یا USD/ZAR)۔\nان میں ٹریڈنگ لیکویڈیٹی کم، اسپریڈ بہت بڑا، اور غیر متوقع اتار چڑھاؤ زیادہ ہوتا ہے، اس لیے نئے ٹریڈرز کو ان پر ٹریڈ سے گریز کرنا چاہیے۔",
            "نئے ٹریڈرز کے لیے بہترین پیئرز EUR/USD اور GBP/USD ہیں۔\nان کا اسپریڈ انتہائی کم، مارکیٹ کا بہاؤ متوازن، اور ٹیکنیکل اینالسس پر کام کرنے کا تناسب دیگر غیر مستحکم پیئرز کے مقابلے میں زیادہ واضح اور قابلِ اعتماد ہوتا ہے۔\n\n★ سنہری اصول: منصوبہ بندی + رسک مینجمنٹ + مستقل مزاجی = کامیابی",
        ],
        visualsMap: {
            0: [{ src: "/assets/visuals/forex-pairs.webp", labelEn: "Base & Quote Currency Pair", labelUr: "بیس اور کوٹ کرنسی کا نظام" }],
        }
    },

    // 06 : سپریڈ اور پپس کی بنیادی باتیں
    {
        id: "spread-pips-fundamentals",
        titleEn: "06. Spread & Pips Fundamentals",
        titleUr: "۰۶ : سپریڈ اور پپس کی بنیادی باتیں",
        contentEn: [
            "1. What is a Pip and what does it stand for?",
            "2. What is a Pipette (Fractional Pip)?",
            "3. What is Spread and what is Bid vs Ask price?",
            "4. What is Fixed vs Floating Spread?",
            "5. How is Pip Value calculated across different lot sizes?",
        ],
        contentUr: [
            "۱۔ پپ (Pip) کیا ہوتا ہے اور اس کی فل فارم کیا ہے؟",
            "۲۔ پیپیٹ (Pipette) یا مائیکرو پپ کیا ہوتا ہے؟",
            "۳۔ اسپریڈ (Spread) کیا ہے اور بڈ بمقابلہ آسک قیمت کیا ہوتی ہے؟",
            "۴۔ فکسڈ اسپریڈ بمقابلہ فلوٹنگ اسپریڈ (Fixed vs Floating Spread) کیا ہے؟",
            "۵۔ پپ کی مالی قیمت (Pip Value) کا اندازہ کیسے لگایا جاتا ہے؟",
        ],
        answersUr: [
            "پپ (Percentage in Point / Price Interest Point) فاریکس میں کرنسی کی قیمت میں ہونے والی سب سے چھوٹی پیمائش کی اکائی ہے۔\nزیادہ تر کرنسی پیئرز میں اعشاریہ کے بعد چوتھے ہندسے (0.0001) کی تبدیلی کو 1 پپ مانا جاتا ہے (مثلاً 1.0850 سے 1.0851 ہونا)۔",
            "جدید بروکرز اعشاریہ کے بعد 5واں ہندسہ بھی دکھاتے ہیں، جسے پیپیٹ (Pipette) یا پوائنٹ کہتے ہیں۔\n10 پیپیٹ مل کر 1 پپ بناتے ہیں۔ جاپانی ین (JPY) پیئرز میں چونکہ اعشاریہ کے بعد صرف دو ہندسے بنیادی ہوتے ہیں، اس لیے وہاں تیسرا ہندسہ پیپیٹ کہلاتا ہے۔",
            {
                isProcess: true,
                intro: "مارکیٹ میں ہر وقت دو قیمتیں چل رہی ہوتی ہیں، اور ان کے درمیانی فرق کو اسپریڈ کہتے ہیں:",
                steps: [
                    {
                        num: "1",
                        sign: "[ BID ]",
                        titleUr: "بڈ قیمت (Bid Price)",
                        titleEn: "Selling Price",
                        descUr: "وہ ریٹ جس پر آپ کرنسی فروخت (Sell) کر سکتے ہیں۔"
                    },
                    {
                        num: "2",
                        sign: "[ ASK ]",
                        titleUr: "آسک قیمت (Ask Price)",
                        titleEn: "Buying Price",
                        descUr: "وہ ریٹ جس پر آپ کرنسی خرید (Buy) کر سکتے ہیں۔"
                    },
                    {
                        num: "3",
                        sign: "[ SPREAD ]",
                        titleUr: "اسپریڈ (Ask - Bid)",
                        titleEn: "Broker Commission",
                        descUr: "آسک اور بڈ کا فرق جو بروکر کی فیس ہوتا ہے (ہر ٹریڈ مائنس میں کھلتی ہے)۔"
                    }
                ],
                outro: "مثال: اگر Ask = 1.0852 اور Bid = 1.0850 ہو تو Spread = 2 Pips بنے گا۔"
            },
            "فکسڈ اسپریڈ مارکیٹ کے حالات کے باوجود یکساں رہتا ہے، جبکہ فلوٹنگ (متغیر) اسپریڈ عام حالات میں انتہائی کم لیکن بڑی خبروں (News Events) یا رات کے وقت لیکویڈیٹی کم ہونے پر خود بخود پھیل کر بڑا ہو جاتا ہے۔",
            "پپ ویلیو کا تعلق آپ کے لاٹ سائز سے ہوتا ہے:\n• اسٹینڈرڈ لاٹ (1.0) پر میجر پیئرز میں 1 پپ = تقریباً $10\n• منی لاٹ (0.10) پر 1 پپ = $1\n• مائیکرو لاٹ (0.01) پر 1 پپ = $0.10 (دس سینٹ)\n\n★ سنہری اصول: منصوبہ بندی + رسک مینجمنٹ + مستقل مزاجی = کامیابی",
        ],
        visualsMap: {
            2: [{ src: "/assets/visuals/forex_execution_speed_visual.webp", labelEn: "Spread & Fast Execution", labelUr: "اسپریڈ اور ایگزیکیوشن کی رفتار" }],
        }
    },

    // 07 : لاٹ سائز کی وضاحت اور حساب کتاب
    {
        id: "lot-size-calculation",
        titleEn: "07. Lot Size Explanation & Calculations",
        titleUr: "۰۷ : لاٹ سائز کی وضاحت اور حساب کتاب",
        contentEn: [
            "1. What does Lot Size really mean in Forex?",
            "2. What is the difference between Standard, Mini, and Micro Lots?",
            "3. Why should beginners never trade above 0.01 lot?",
            "4. What is the golden formula for position sizing based on balance?",
            "5. What is Over-Lotting and how does it ruin beginners?",
        ],
        contentUr: [
            "۱۔ لاٹ سائز (Lot Size) کا اصل مفہوم فاریکس میں کیا ہے؟",
            "۲۔ اسٹینڈرڈ، منی اور مائیکرو لاٹ (Standard, Mini, Micro) میں کیا فرق ہے؟",
            "۳۔ نئے ٹریڈر کو شروع میں 0.01 سے بڑی لاٹ کیوں نہیں لینی چاہیے؟",
            "۴۔ اکاؤنٹ بیلنس کے مطابق لاٹ سائز طے کرنے کا سنہری فارمولا کیا ہے؟",
            "۵۔ اوور لاٹنگ (Over-Lotting) کیا ہے اور یہ نئے ٹریڈرز کو کیسے برباد کرتی ہے؟",
        ],
        answersUr: [
            "فاریکس میں کرنسی درجنوں یا فکسڈ بنڈلز کی طرح خریدی اور بیچی جاتی ہے۔ اس تجارتی حجم کے پیمانے کو لاٹ (Lot) کہا جاتا ہے۔\nلاٹ سائز جتنا بڑا ہوگا، ہر پپ کے اتار چڑھاؤ پر آپ کا نفع یا نقصان اسی حساب سے زیادہ ہوگا۔",
            {
                isTable: true,
                headers: ["لاٹ کی قسم", "لاٹ سائز", "یونٹس", "1 پپ کی قیمت"],
                rows: [
                    ["اسٹینڈرڈ لاٹ (Standard)", "1.00", "100,000", "$10.00"],
                    ["منی لاٹ (Mini)", "0.10", "10,000", "$1.00"],
                    ["مائیکرو لاٹ (Micro)", "0.01", "1,000", "$0.10 (دس سینٹ)"],
                ],
                postText: "نئے ٹریڈرز کو ہمیشہ 0.01 مائیکرو لاٹ سے ہی شروعات کرنی چاہیے تاکہ اکاؤنٹ محفوظ رہے۔"
            },
            "کیونکہ اگر مارکیٹ آپ کے تجزیے کے خلاف 50 پپس جاتی ہے تو 0.01 لاٹ پر صرف $5 کا نقصان ہوگا، جبکہ 1.00 لاٹ پر یہی نقصان $500 ہوگا جو ایک چھوٹے اکاؤنٹ کو سیکنڈوں میں ختم کر سکتا ہے۔ مائیکرو لاٹ نئے ٹریڈر کے سرمائے کی حفاظت کرتی ہے۔",
            {
                isProcess: true,
                intro: "اکاؤنٹ بیلنس کے مطابق محفوظ لاٹ سائز نکالنے کا 4 مرحلہ وار سنہری فارمولا:",
                steps: [
                    {
                        num: "1",
                        sign: "[ BALANCE ]",
                        titleUr: "اکاؤنٹ بیلنس چیک کریں",
                        titleEn: "Total Capital",
                        descUr: "مثال کے طور پر آپ کا اکاؤنٹ بیلنس $1,000 ہے۔"
                    },
                    {
                        num: "2",
                        sign: "[ 1% RISK ]",
                        titleUr: "1% رسک کی رقم نکالیں",
                        titleEn: "Max Risk Allowed",
                        descUr: "$1,000 کا 1% = $10 زیادہ سے زیادہ رسک۔"
                    },
                    {
                        num: "3",
                        sign: "[ SL PIPS ]",
                        titleUr: "اسٹاپ لاس پپس ناپیں",
                        titleEn: "Stop Loss Distance",
                        descUr: "چارٹ پر اینٹری سے سپورٹ کا فاصلہ = 30 Pips۔"
                    },
                    {
                        num: "4",
                        sign: "[ LOT SIZE ]",
                        titleUr: "درست لاٹ سائز طے کریں",
                        titleEn: "Safe Lot Size",
                        descUr: "$10 رسک ÷ (30 پپس × $10) = تقریباً 0.03 لاٹ سائز۔"
                    }
                ],
                outro: "سنہری اصول: کبھی بھی کسی ایک ٹریڈ میں کل اکاؤنٹ کے 1% سے 2% سے زیادہ رسک نہ لیں۔"
            },
            "چھوٹے اکاؤنٹ (مثلاً $100) پر لالچ میں آکر 0.10 یا 0.50 جیسی بڑی لاٹ لگانا اوور لاٹنگ کہلاتا ہے۔\nاس سے مارکیٹ کا ایک چھوٹا سا جھٹکا بھی پورے اکاؤنٹ کا صفایا (Account Wash) کر دیتا ہے۔ فاریکس میں بقا کا راز چھوٹی لاٹ اور تسلسل میں ہے۔\n\n★ سنہری اصول: منصوبہ بندی + رسک مینجمنٹ + مستقل مزاجی = کامیابی",
        ],
    },

    // 08 : لیوریج اور مارجن کی مکمل تفصیل
    {
        id: "leverage-margin-guide",
        titleEn: "08. Leverage & Margin Complete Guide",
        titleUr: "۰۸ : لیوریج اور مارجن کی مکمل تفصیل",
        contentEn: [
            "1. What is Leverage and why does a broker provide it?",
            "2. What is the difference between Used Margin and Free Margin?",
            "3. What is a Margin Call and Stop Out?",
            "4. Why is high leverage called a double-edged sword?",
            "5. What leverage is recommended for safe professional trading?",
        ],
        contentUr: [
            "۱۔ لیوریج (Leverage) کیا ہے اور بروکر یہ سہولت کیوں دیتا ہے؟",
            "۲۔ مارجن (Margin) اور فری مارجن (Free Margin) میں کیا فرق ہے؟",
            "۳۔ مارجن کال (Margin Call) اور اسٹاپ آؤٹ (Stop Out) کیا ہوتا ہے؟",
            "۴۔ زیادہ لیوریج (مثلاً 1:1000) کو دو دھاری تلوار (Double-Edged Sword) کیوں کہا جاتا ہے؟",
            "۵۔ ایک محفوظ اور پروفیشنل ٹریڈر کے لیے کتنا لیوریج مناسب ہوتا ہے؟",
        ],
        answersUr: [
            "لیوریج بروکر کی طرف سے دیا گیا ایک قرض یا قوتِ خرید میں اضافہ (Borrowing Power) ہے۔\nمثلاً 1:100 لیوریج کا مطلب ہے کہ آپ اپنے $1 کے عوض مارکیٹ میں $100 کی تجارتی پوزیشن سنبھال سکتے ہیں۔ یہ کم سرمائے سے ٹریڈنگ ممکن بناتا ہے۔",
            "استعمال شدہ مارجن (Used Margin) وہ رقم ہے جو بروکر ٹریڈ کھولنے کے لیے آپ کے اکاؤنٹ سے بطور سیکیورٹی ڈپازٹ منجمد کر لیتا ہے۔\nجبکہ فری مارجن (Free Margin) آپ کے اکاؤنٹ کا وہ بقایا فنڈ ہوتا ہے جو نئی ٹریڈز کھولنے یا نقصان کو برداشت کرنے کے لیے دستیاب ہوتا ہے۔",
            "جب آپ کا نقصان بڑھ جائے اور فری مارجن ختم ہونے کے قریب ہو تو بروکر وارننگ دیتا ہے جسے مارجن کال کہتے ہیں۔\nاگر نقصان مزید بڑھے تو بروکر مزید قرض کے نقصان سے بچنے کے لیے آپ کی چلتی ہوئی ٹریڈز خود بخود زبردستی بند کر دیتا ہے، جسے اسٹاپ آؤٹ کہتے ہیں۔",
            "لیوریج جہاں آپ کے چھوٹے منافع کو ہزاروں میں بدلنے کی صلاحیت رکھتی ہے، وہیں غلط سمت میں ٹریڈ جانے پر آپ کے پورے سرمائے کو چند ہی سیکنڈز میں جلا کر خاکستر کر سکتی ہے۔ یہ جتنا بڑا نفع دکھاتی ہے اتنا ہی بڑا فوری نقصان دیتی ہے۔",
            "پروفیشنل فنڈ مینیجرز اور محفوظ ٹریڈرز کے مطابق 1:50 یا زیادہ سے زیادہ 1:100 کا لیوریج بہترین ہے۔\nیہ تناسب آپ کو اوور ٹریڈنگ اور بے تحاشا لاٹس کھولنے سے روکتا ہے اور آپ کے اکاؤنٹ کے بنیادی ڈھانچے کو محفوظ رکھتا ہے۔\n\n★ سنہری اصول: منصوبہ بندی + رسک مینجمنٹ + مستقل مزاجی = کامیابی",
        ],
    },

    // 09 : مارکیٹ آرڈرز اور پینڈنگ آرڈرز
    {
        id: "market-pending-orders",
        titleEn: "09. Market Orders & Pending Orders",
        titleUr: "۰۹ : مارکیٹ آرڈرز اور پینڈنگ آرڈرز",
        contentEn: [
            "1. What is Instant / Market Execution?",
            "2. What are Pending Orders and what is their benefit?",
            "3. What is the difference between Buy Limit and Sell Limit?",
            "4. When are Buy Stop and Sell Stop used?",
            "5. Why are Stop Loss (SL) and Take Profit (TP) the backbone of trading?",
        ],
        contentUr: [
            "۱۔ مارکیٹ آرڈر (Instant / Market Execution) کیا ہوتا ہے؟",
            "۲۔ پینڈنگ آرڈرز (Pending Orders) کیا ہیں اور ان کا کیا فائدہ ہے؟",
            "۳۔ بائے لمٹ (Buy Limit) اور سیل لمٹ (Sell Limit) میں کیا فرق ہے؟",
            "۴۔ بائے اسٹاپ (Buy Stop) اور سیل اسٹاپ (Sell Stop) کب استعمال ہوتے ہیں؟",
            "۵۔ اسٹاپ لاس (Stop Loss) اور ٹیک پرافٹ (Take Profit) کیوں ریڑھ کی ہڈی ہیں؟",
        ],
        answersUr: [
            "مارکیٹ آرڈر کا مطلب ہے کہ آپ اسکرین پر موجود موجودہ لائیو قیمت پر فوری طور پر Buy یا Sell کا بٹن دبا کر مارکیٹ میں داخل ہو جاتے ہیں۔ آرڈر پلک جھپکتے بروکر کے پاس موجود موجودہ ریٹ پر ایگزیکیوٹ ہو جاتا ہے۔",
            "پینڈنگ آرڈر وہ پیشگی ہدایت ہے جو آپ بروکر کو دیتے ہیں کہ جب مارکیٹ فلاں مخصوص قیمت پر پہنچے تب میری ٹریڈ خود بخود کھول دی جائے۔ اس کا فائدہ یہ ہے کہ آپ کو ہر وقت اسکرین کے سامنے بیٹھ کر انتظار نہیں کرنا پڑتا۔",
            {
                isProcess: true,
                intro: "لمٹ آرڈرز (Limit Orders) کا مقصد مارکیٹ میں بہتر اور سستے ریٹ کا انتظار کرنا ہے:",
                steps: [
                    {
                        num: "1",
                        sign: "[ BUY LIMIT ]",
                        titleUr: "بائے لمٹ (Buy Limit)",
                        titleEn: "Discount Entry",
                        descUr: "موجودہ ریٹ سے نیچے لگایا جاتا ہے تاکہ مارکیٹ سستی ہو کر سپورٹ پر آئے اور بائے ہو۔"
                    },
                    {
                        num: "2",
                        sign: "[ SELL LIMIT ]",
                        titleUr: "سیل لمٹ (Sell Limit)",
                        titleEn: "Premium Entry",
                        descUr: "موجودہ ریٹ سے اوپر لگایا جاتا ہے تاکہ مارکیٹ مہنگی ہو کر ریزسٹنس کو چھوئے اور سیل ہو۔"
                    }
                ],
                outro: "لمٹ آرڈرز ہمیشہ موجودہ قیمت سے بہتر قیمت کا انتظار کرنے کے لیے لگائے جاتے ہیں۔"
            },
            {
                isProcess: true,
                intro: "اسٹاپ آرڈرز (Stop Orders) بریک آؤٹ ٹریڈنگ کے لیے استعمال ہوتے ہیں:",
                steps: [
                    {
                        num: "1",
                        sign: "[ BUY STOP ]",
                        titleUr: "بائے اسٹاپ (Buy Stop)",
                        titleEn: "Bullish Breakout",
                        descUr: "موجودہ مارکیٹ سے اوپر لگایا جاتا ہے کہ جیسے ہی قیمت رکاوٹ توڑ کر اوپر نکلے تو مزید بائے ہو جائے۔"
                    },
                    {
                        num: "2",
                        sign: "[ SELL STOP ]",
                        titleUr: "سیل اسٹاپ (Sell Stop)",
                        titleEn: "Bearish Breakdown",
                        descUr: "موجودہ مارکیٹ سے نیچے لگایا جاتا ہے کہ جیسے ہی قیمت سپورٹ توڑ کر گرے تو خود بخود سیل ہو جائے۔"
                    }
                ],
                outro: "بریک آؤٹ آرڈرز اس وقت لگائے جاتے ہیں جب مارکیٹ کسی اہم لیول کو توڑ کر تیز رفتار پکڑتی ہے۔"
            },
            "Stop Loss (SL) وہ حفاظتی چھتری ہے جو نقصان کو ایک مخصوص حد پر خود روک دیتی ہے تاکہ پورا اکاؤنٹ نہ اڑے۔\nجبکہ Take Profit (TP) وہ پوائنٹ ہے جہاں مطلوبہ منافع ملتے ہی ٹریڈ خود بخود نفع لاک کر کے بند ہو جاتی ہے۔ ان کے بغیر ٹریڈنگ خودکشی ہے۔\n\n★ سنہری اصول: منصوبہ بندی + رسک مینجمنٹ + مستقل مزاجی = کامیابی",
        ],
        visualsMap: {
            2: [{ src: "/assets/visuals/trading-orders-guide.webp", labelEn: "Forex Orders Matrix & Signs", labelUr: "مارکیٹ اور پینڈنگ آرڈرز کی علامات" }],
        }
    },

    // 10 : ٹریڈنگ چارٹس کی بنیادی اقسام
    {
        id: "trading-charts-types",
        titleEn: "10. Basic Types of Trading Charts",
        titleUr: "۱۰ : ٹریڈنگ چارٹس کی بنیادی اقسام",
        contentEn: [
            "1. Why is the Candlestick Chart the most widely used in Forex?",
            "2. What are the 4 key price points (OHLC) in a candle?",
            "3. What is the difference between Bullish and Bearish Candles?",
            "4. What is the role of Line Charts and Bar Charts?",
            "5. What is a Timeframe and why is multi-timeframe analysis vital?",
        ],
        contentUr: [
            "۱۔ فاریکس میں سب سے زیادہ کینڈل اسٹک چارٹ (Candlestick Chart) کیوں استعمال ہوتا ہے؟",
            "۲۔ ایک کینڈل کے اندر کون سی 4 اہم قیمتیں (OHLC) چھپی ہوتی ہیں؟",
            "۳۔ بلش اور بیئرش کینڈل (Bullish vs Bearish Candle) میں کیا فرق ہے؟",
            "۴۔ لائن چارٹ (Line Chart) اور بار چارٹ (Bar Chart) کا کیا کردار ہے؟",
            "۵۔ ٹائم فریم (Timeframe) کیا ہوتا ہے اور ملٹی ٹائم فریم تجزیہ کیوں ضروری ہے؟",
        ],
        answersUr: [
            "کیونکہ جاپانی کینڈل اسٹک چارٹ مارکیٹ کی مکمل نفسیات اور کہانی ایک ہی نظر میں بیان کرتا ہے۔\nیہ نہ صرف قیمت کا رخ دکھاتا ہے بلکہ خریداروں (Bulls) اور فروخت کنندگان (Bears) کی باہمی جنگ اور طاقت کا واضح ثبوت فراہم کرتا ہے۔",
            {
                isProcess: true,
                intro: "ہر کینڈل کے چار بنیادی اجزاء (OHLC) ہوتے ہیں جو قیمت کی پوری کہانی سناتے ہیں:",
                steps: [
                    {
                        num: "1",
                        sign: "[ OPEN (O) ]",
                        titleUr: "اوپن ریٹ (Open)",
                        titleEn: "Starting Price",
                        descUr: "وہ قیمت جہاں سے اس مخصوص وقت کی کینڈل بننا شروع ہوئی۔"
                    },
                    {
                        num: "2",
                        sign: "[ HIGH (H) ]",
                        titleUr: "ہائی ریٹ (High)",
                        titleEn: "Upper Wick Peak",
                        descUr: "وہ بلند ترین قیمت جہاں تک خریدار قیمت کو اوپر لے کر گئے۔"
                    },
                    {
                        num: "3",
                        sign: "[ LOW (L) ]",
                        titleUr: "لو ریٹ (Low)",
                        titleEn: "Lower Wick Floor",
                        descUr: "وہ کم ترین قیمت جہاں تک بیچنے والے قیمت کو گرا کر لے گئے۔"
                    },
                    {
                        num: "4",
                        sign: "[ CLOSE (C) ]",
                        titleUr: "کلوز ریٹ (Close)",
                        titleEn: "Final Closing Price",
                        descUr: "وہ قیمت جہاں وقت ختم ہونے پر کینڈل بند ہوئی۔ باڈی انہی دو سے بنتی ہے۔"
                    }
                ],
                outro: "اگر Close اوپر ہو تو کینڈل سبز (Bullish)، اور اگر Close نیچے ہو تو کینڈل سرخ (Bearish) بنتی ہے۔"
            },
            "اگر قیمت جہاں سے کھلی تھی اس سے اوپر جا کر بند ہو تو اسے بلش کینڈل (سبز / سفید) کہتے ہیں جو تیزی کی علامت ہے۔\nاگر قیمت کھلنے کے بعد نیچے جا کر بند ہو تو اسے بیئرش کینڈل (سرخ / سیاہ) کہتے ہیں جو مندی کی علامت ہے۔",
            "لائن چارٹ صرف کینڈلز کی کلوزنگ پرائس کو ایک لکیر کے ذریعے جوڑتا ہے، جس سے مارکیٹ کے شور (Noise) کے بغیر بڑا ٹرینڈ دیکھنا آسان ہوتا ہے۔\nجبکہ بار چارٹ (OHLC Bars) کینڈل اسٹک جیسا ڈیٹا چھوٹی عمودی اور افقی لکیروں سے ظاہر کرتا ہے۔",
            "ٹائم فریم بتاتا ہے کہ ایک کینڈل کتنی دیر میں بنتی ہے (M15, H1, H4, D1)۔\nبڑے ٹائم فریم (H4/D1) مارکیٹ کی حقیقی سمت دکھاتے ہیں، جبکہ چھوٹے ٹائم فریم (M15/M5) پر ٹریڈر درست اور محفوظ اینٹری تلاش کرتا ہے۔ دونوں کا ملاپ لازمی ہے۔\n\n★ سنہری اصول: منصوبہ بندی + رسک مینجمنٹ + مستقل مزاجی = کامیابی",
        ],
        visualsMap: {
            1: [{ src: "/assets/visuals/candlestick-ohlc-guide.webp", labelEn: "Candlestick Anatomy & OHLC Signs", labelUr: "کینڈل اسٹک ساخت اور علامات (OHLC)" }],
        }
    },

    // 11 : ٹرینڈ کی پہچان اور ساخت
    {
        id: "trend-recognition-structure",
        titleEn: "11. Trend Recognition & Market Structure",
        titleUr: "۱۱ : ٹرینڈ کی پہچان اور ساخت",
        contentEn: [
            "1. What is Market Trend and how many types exist?",
            "2. What is the technical definition and structure of an Uptrend?",
            "3. How is a Downtrend structure identified?",
            "4. What is a Ranging or Consolidating market?",
            "5. Why is the maxim 'Trend is your Friend' so famous?",
        ],
        contentUr: [
            "۱۔ مارکیٹ کے ٹرینڈ (Market Trend) سے کیا مراد ہے اور اس کی کتنی اقسام ہیں؟",
            "۲۔ اپ ٹرینڈ (Uptrend) کی تکنیکی تعریف اور ساخت کیا ہے؟",
            "۳۔ ڈاؤن ٹرینڈ (Downtrend) کی ساخت کیسے پہچانی جاتی ہے؟",
            "۴۔ سائیڈ ویز یا رینجنگ مارکیٹ (Ranging / Consolidating) کیا ہوتی ہے؟",
            "۵۔ 'ٹرینڈ از یور فرینڈ' (Trend is your Friend) کا سنہری مقولہ کیوں مشہور ہے؟",
        ],
        answersUr: [
            "ٹرینڈ کا مطلب ہے کہ مارکیٹ مسلسل کس بنیادی سمت میں سفر کر رہی ہے۔ مارکیٹ کی صرف تین بنیادی حالتیں ہوتی ہیں:\n1. اپ ٹرینڈ (Uptrend / تیزی)\n2. ڈاؤن ٹرینڈ (Downtrend / مندی)\n3. سائیڈ ویز (رینج مارکیٹ / Sideways)",
            {
                isProcess: true,
                intro: "اپ ٹرینڈ (Uptrend) کی تکنیکی ساخت اور علامات:",
                steps: [
                    {
                        num: "1",
                        sign: "[ HH ↗️ ]",
                        titleUr: "ہائر ہائی (Higher High)",
                        titleEn: "Peak Extension",
                        descUr: "مارکیٹ پچھلی چوٹی سے بلند تر نئی چوٹی بناتی ہے۔"
                    },
                    {
                        num: "2",
                        sign: "[ HL ↗️ ]",
                        titleUr: "ہائر لو (Higher Low)",
                        titleEn: "Higher Support",
                        descUr: "پل بیک پچھلی نچلی سطح سے اوپر ہی رک کر دوبارہ اٹھتا ہے۔"
                    },
                    {
                        num: "3",
                        sign: "[ BUY ONLY ]",
                        titleUr: "صرف بائے کی ٹریڈز",
                        titleEn: "Trend Alignment",
                        descUr: "اس دوران صرف Buy کی پوزیشنز محفوظ رہتی ہیں، کبھی الٹ سیل نہ کریں۔"
                    }
                ]
            },
            {
                isProcess: true,
                intro: "ڈاؤن ٹرینڈ (Downtrend) کی تکنیکی ساخت اور علامات:",
                steps: [
                    {
                        num: "1",
                        sign: "[ LH ↘️ ]",
                        titleUr: "لوئر ہائی (Lower High)",
                        titleEn: "Failing Rallies",
                        descUr: "اوپر کی ہر کوشش پچھلی چوٹی سے نیچے ہی دم توڑ دیتی ہے۔"
                    },
                    {
                        num: "2",
                        sign: "[ LL ↘️ ]",
                        titleUr: "لوئر لو (Lower Low)",
                        titleEn: "Fresh Lows",
                        descUr: "مارکیٹ پچھلی سطح سے اور زیادہ نیچے گرتی چلی جاتی ہے۔"
                    },
                    {
                        num: "3",
                        sign: "[ SELL ONLY ]",
                        titleUr: "صرف سیل کی ٹریڈز",
                        titleEn: "Trend Alignment",
                        descUr: "اس حالت میں صرف Sell کی ٹریڈز کے اندر بڑا منافع ہوتا ہے۔"
                    }
                ]
            },
            "جب مارکیٹ نہ اوپر جائے اور نہ نیچے بلکہ ایک مخصوص سپورٹ اور ریزسٹنس کی حدود میں آگے پیچھے گھومتی رہے، تو اسے رینج مارکیٹ کہتے ہیں۔\nمارکیٹ اپنا 70 فیصد وقت اسی رینج میں گزارتی ہے، جہاں نئے ٹریڈرز کے پھنسنے کا خطرہ زیادہ ہوتا ہے۔",
            "کیونکہ چلتی ٹرین کے سامنے رکاوٹ بننے کے بجائے اس میں سوار ہونا عقلمندی ہے۔\nجب آپ ٹرینڈ کی موافق سمت میں ٹریڈ لیتے ہیں تو منافع کی شرح اور کامیابی کا تناسب خود بخود 80 فیصد تک بڑھ جاتا ہے۔ ٹرینڈ کے الٹ ٹریڈ کرنا اکاؤنٹ ڈبونے کا آسان ترین راستہ ہے۔\n\n★ سنہری اصول: منصوبہ بندی + رسک مینجمنٹ + مستقل مزاجی = کامیابی",
        ],
        visualsMap: {
            1: [{ src: "/assets/visuals/market-trend-structure.webp", labelEn: "Trend Signs (HH, HL vs LH, LL)", labelUr: "ٹرینڈ کی ساخت اور اشارے" }],
        }
    },

    // 12 : فاریکس مارکیٹ کے تجارتی سیشنز
    {
        id: "forex-trading-sessions",
        titleEn: "12. Forex Market Trading Sessions",
        titleUr: "۱۲ : فاریکس مارکیٹ کے تجارتی سیشنز",
        contentEn: [
            "1. What are the 4 major trading sessions in Forex?",
            "2. Which sessions are the most volatile and profitable?",
            "3. What is Session Overlap and why is it crucial?",
            "4. What characterizes the Tokyo Session and which pairs fit best?",
            "5. What is the best trading window in Pakistan Time (PKT)?",
        ],
        contentUr: [
            "۱۔ فاریکس مارکیٹ میں 4 بڑے تجارتی سیشنز کون سے ہیں؟",
            "۲۔ سب سے زیادہ متحرک اور نفع بخش سیشنز کون سے ہیں اور کیوں؟",
            "۳۔ اوورلیپ سیشن (Session Overlap) کیا ہوتا ہے اور یہ کیوں اہم ہے؟",
            "۴۔ ایشین سیشن (Tokyo Session) کی خصوصیات کیا ہیں اور اس میں کون سے پیئرز ٹریڈ کریں؟",
            "۵۔ پاکستانی وقت (PKT) کے مطابق ٹریڈنگ کرنے کا بہترین وقت کون سا ہے؟",
        ],
        answersUr: [
            {
                isTable: true,
                preText: "چونکہ دنیا گھومتی ہے اس لیے مارکیٹ 24 گھنٹے جاگتی ہے۔ چار بڑے سیشنز کے اوقات درج ذیل ہیں:",
                headers: ["سیشن کا نام", "علاقہ", "پاکستانی وقت (PKT)", "خصوصیت"],
                rows: [
                    ["سڈنی سیشن (Sydney)", "آسٹریلیا", "3:00 AM - 12:00 PM", "مارکیٹ کا آغاز، پرسکون"],
                    ["ٹوکیو سیشن (Tokyo)", "ایشیا", "4:00 AM - 1:00 PM", "محدود رینج، JPY پیئرز"],
                    ["لندن سیشن (London)", "یورپ", "1:00 PM - 9:00 PM", "تیز ترین والیم، بڑے بریک آؤٹس"],
                    ["نیویارک سیشن (New York)", "امریکہ", "6:00 PM - 3:00 AM", "سب سے زیادہ لیکویڈیٹی"],
                ],
                postText: "سب سے زیادہ متحرک وقت: لندن اور نیویارک اوورلیپ (شام 5:00 سے رات 9:00 بجے تک)۔"
            },
            "لندن سیشن اور نیویارک سیشن مارکیٹ کے سب سے خطرناک اور تیز ترین سیشنز ہیں۔\nدنیا کا تقریباً 70% فاریکس والیم انہی دو سیشنز میں ٹریڈ ہوتا ہے کیونکہ دنیا کے سب سے بڑے بینکس اور فنڈ مینیجرز اسی دوران فعال ہوتے ہیں۔",
            "جب ایک سیشن ابھی ختم نہ ہوا ہو اور دوسرا سیشن کھل جائے (مثلاً لندن اور نیویارک کا اوورلیپ جو پاکستانی وقت کے مطابق شام کو ہوتا ہے)۔\nاس وقت مارکیٹ میں لیکویڈیٹی اور کینڈلز کی رفتار عروج پر ہوتی ہے، جس سے بڑے پپس حاصل کرنے کے شاندار مواقع بنتے ہیں۔",
            "ایشین سیشن عموماً پرسکون اور سست ہوتا ہے، مارکیٹ اکثر چھوٹی رینج میں رہتی ہے۔\nاگر اس سیشن میں ٹریڈ کرنی ہو تو جاپانی ین (JPY) اور آسٹریلوی ڈالر (AUD) کے پیئرز جیسے USD/JPY یا AUD/USD زیادہ بہتر حرکت دکھاتے ہیں۔",
            "پاکستانی ٹریڈرز کے لیے بہترین وقت دوپہر 12:30 بجے (لندن اوپن) سے لے کر رات 9:00 بجے تک (نیویارک اور لندن اوورلیپ) ہے۔\nاس دوران کرنسی پیئرز اور گولڈ میں بہترین اور صاف ٹرینڈز ملتے ہیں جن پر بروقت منافع کمایا جا سکتا ہے۔\n\n★ سنہری اصول: منصوبہ بندی + رسک مینجمنٹ + مستقل مزاجی = کامیابی",
        ],
        visualsMap: {
            2: [{ src: "/assets/visuals/time-concept.webp", labelEn: "24/5 Trading Sessions & Overlaps", labelUr: "فاریکس کے تجارتی سیشنز اور اوقات" }],
        }
    },

    // 13 : مارکیٹ کے بنیادی اور تکنیکی تجزیے
    {
        id: "fundamental-technical-analysis",
        titleEn: "13. Fundamental & Technical Analysis",
        titleUr: "۱۳ : مارکیٹ کے بنیادی اور تکنیکی تجزیے",
        contentEn: [
            "1. What are the 3 fundamental pillars of Forex analysis?",
            "2. What is Technical Analysis and how is it performed?",
            "3. Which economic events matter in Fundamental Analysis?",
            "4. What does Sentiment Analysis reveal about the market?",
            "5. Which analysis blend makes a consistently profitable trader?",
        ],
        contentUr: [
            "۱۔ فاریکس تجزیے (Market Analysis) کی تین بنیادی اقسام کون سی ہیں؟",
            "۲۔ ٹیکنیکل تجزیہ (Technical Analysis) کیا ہے اور یہ کیسے کیا جاتا ہے؟",
            "۳۔ فنڈامنٹل تجزیہ (Fundamental Analysis) میں کن خبروں پر نظر رکھی جاتی ہے؟",
            "۴۔ سینٹیمینٹل تجزیہ (Sentimental Analysis) ٹریڈر کو کیا بتاتا ہے؟",
            "۵۔ ایک مستقل منافع بخش ٹریڈر بننے کے لیے کون سا تجزیہ سب سے زیادہ کارآمد ہے؟",
        ],
        answersUr: [
            "کامیاب ٹریڈنگ تین تجزیوں کے امتزاج پر کھڑی ہے:\n1. ٹیکنیکل تجزیہ (Technical Analysis) یعنی چارٹس اور قیمت کا مطالعہ\n2. فنڈامنٹل تجزیہ (Fundamental Analysis) یعنی معاشی خبریں\n3. سینٹیمینٹل تجزیہ (Sentimental Analysis) یعنی مارکیٹ کا مزاج۔",
            "ٹیکنیکل تجزیے کا اصول ہے کہ تاریخ خود کو دہراتی ہے۔\nاس میں پرانے چارٹس، کینڈل اسٹک پیٹرنز، سپورٹ اور ریزسٹنس لیولز، ٹرینڈ لائنز اور انڈیکیٹرز (RSI, Moving Average) کی مدد سے مستقبل کی قیمت کا درست اندازہ لگایا جاتا ہے۔",
            "کسی ملک کی معاشی صحت کا مطالعہ فنڈامنٹل کہلاتا ہے۔ اس میں سب سے اہم خبریں:\n• شرح سود کے فیصلے (Interest Rates)\n• افراطِ زر یا مہنگائی (CPI)\n• بے روزگاری کے اعداد و شمار (NFP / Non-Farm Payroll)\n• جی ڈی پی (GDP) کے اعلانات ہوتے ہیں۔",
            "سینٹیمینٹ تجزیہ یہ ناپتا ہے کہ مجموعی طور پر مارکیٹ میں موجود ٹریڈرز کا میلان کیا ہے—کیا زیادہ تر لوگ مارکیٹ کے بارے میں پرامید (Bullish) ہیں یا وہ خوفزدہ (Bearish) ہیں؟\nیہ مارکیٹ میں حد سے زیادہ خریداری (Overbought) یا زیادہ فروخت (Oversold) کی سطحوں کو پکڑنے میں مدد دیتا ہے۔",
            "کوئی ایک تجزیہ تنہا کافی نہیں ہوتا۔\nعقلمند ٹریڈر فنڈامنٹل سے مارکیٹ کی مجموعی سمت طے کرتا ہے اور پھر ٹیکنیکل تجزیے کی مدد سے انتہائی سستے داموں درست اینٹری تلاش کرتا ہے۔ ان دونوں کا توازن ہی پرافٹ کی پکی بنیاد ہے۔\n\n★ سنہری اصول: منصوبہ بندی + رسک مینجمنٹ + مستقل مزاجی = کامیابی",
        ],
    },

    // 14 : MT5 پلیٹ فارم استعمال کرنے کا عملی طریقہ
    {
        id: "mt5-practical-guide",
        titleEn: "14. Practical MT5 Platform Guide",
        titleUr: "۱۴ : MT5 پلیٹ فارم استعمال کرنے کا عملی طریقہ",
        contentEn: [
            "1. What is MT5 and how to log into your broker account?",
            "2. How to execute a New Trade order in MT5?",
            "3. How to Close or Modify an active trade before time?",
            "4. How to view charts and add indicators on MT5?",
            "5. Why is demo practice vital and when to switch to live?",
        ],
        contentUr: [
            "۱۔ MetaTrader 5 (MT5) کیا ہے اور اس میں بروکر اکاؤنٹ کیسے لاگ ان کریں؟",
            "۲۔ MT5 میں نیا آرڈر (New Trade) کیسے لگایا جاتا ہے؟",
            "۳۔ چلتی ہوئی ٹریڈ کو وقت سے پہلے بند (Close) یا تبدیل (Modify) کیسے کریں؟",
            "۴۔ MT5 پر چارٹ کیسے دیکھیں اور ٹائم فریم اور انڈیکیٹرز کیسے لگائیں؟",
            "۵۔ ڈیمو اکاؤنٹ پر مشق کرنا کیوں لازمی ہے اور لائیو اکاؤنٹ پر کب شفٹ ہوں؟",
        ],
        answersUr: [
            {
                isProcess: true,
                intro: "MT5 فاریکس کا عالمی تجارتی سافٹ ویئر ہے۔ اس میں بروکر کا ریل یا ڈیمو اکاؤنٹ لاگ ان کرنے کا مرحلہ وار تصویری طریقہ کار درج ذیل ہے:",
                steps: [
                    {
                        num: "1",
                        sign: "[ APP 📱 ]",
                        titleUr: "ایپ ڈاؤن لوڈ اور اوپن کریں",
                        titleEn: "1. Open MT5 App",
                        descUr: "اپنے موبائل (Play Store / App Store) یا پی سی پر MetaTrader 5 کھولیں۔"
                    },
                    {
                        num: "2",
                        sign: "[ MENU ⚙️ ]",
                        titleUr: "Manage Accounts پر جائیں",
                        titleEn: "2. Manage Accounts",
                        descUr: "ایپ کے مین مینو میں جا کر 'Manage Accounts' کے آپشن پر کلک کریں۔"
                    },
                    {
                        num: "3",
                        sign: "[ + ➕ ]",
                        titleUr: "اوپر + کا نشان دبائیں",
                        titleEn: "3. Tap Plus (+) Icon",
                        descUr: "اسکرین کے اوپر دائیں کونے میں موجود جمع (+) کا نشان دبائیں۔"
                    },
                    {
                        num: "4",
                        sign: "[ FIND 🔍 ]",
                        titleUr: "اپنے بروکر کا نام تلاش کریں",
                        titleEn: "4. Search Broker",
                        descUr: "سرچ بار میں اپنے بروکر کا نام لکھیں اور ان کی تصدیق شدہ کمپنی منتخب کریں۔"
                    },
                    {
                        num: "5",
                        sign: "[ KEY 🔑 ]",
                        titleUr: "لاگ ان آئی ڈی اور پاس ورڈ",
                        titleEn: "5. Login & Password",
                        descUr: "بروکر کی طرف سے ای میل پر دیا گیا لاگ ان نمبر اور ماسٹر پاس ورڈ درج کریں۔"
                    },
                    {
                        num: "6",
                        sign: "[ SERVER 🌐 ]",
                        titleUr: "درست سرور منتخب کر کے سائن ان کریں",
                        titleEn: "6. Server & Sign In",
                        descUr: "درست سرور (Live یا Demo) منتخب کریں اور 'Sign In' کا بٹن دبا دیں۔"
                    }
                ],
                outro: "مبارک ہو! آپ کا ٹریڈنگ اکاؤنٹ MT5 سے کامیابی کے ساتھ منسلک ہو چکا ہے۔"
            },
            {
                isProcess: true,
                intro: "MT5 پر نیا آرڈر (New Trade) لگانے کے 6 اہم مراحل:",
                steps: [
                    {
                        num: "1",
                        sign: "[ QUOTES 📊 ]",
                        titleUr: "Quotes ٹیب میں پیئر منتخب کریں",
                        titleEn: "1. Select Currency Pair",
                        descUr: "نیچے موجود Quotes ٹیب کھولیں اور مطلوبہ پیئر (مثلاً EUR/USD) پر کلک کریں۔"
                    },
                    {
                        num: "2",
                        sign: "[ TRADE 📝 ]",
                        titleUr: "Trade یا New Order پر کلک کریں",
                        titleEn: "2. New Order Window",
                        descUr: "پاپ اپ مینو میں سے 'Trade' کا آپشن منتخب کریں۔"
                    },
                    {
                        num: "3",
                        sign: "[ LOT 🔢 ]",
                        titleUr: "لاٹ سائز درج کریں",
                        titleEn: "3. Set Lot Size",
                        descUr: "اپنے اکاؤنٹ کے بیلنس کے مطابق درست لاٹ (نئے ٹریڈرز کے لیے 0.01) سیٹ کریں۔"
                    },
                    {
                        num: "4",
                        sign: "[ SL 🛡️ ]",
                        titleUr: "Stop Loss (SL) سیٹ کریں",
                        titleEn: "4. Risk Protection",
                        descUr: "نقصان سے بچنے کے لیے وہ قیمت لکھیں جہاں ٹریڈ خود بند ہو جائے۔"
                    },
                    {
                        num: "5",
                        sign: "[ TP 🎯 ]",
                        titleUr: "Take Profit (TP) سیٹ کریں",
                        titleEn: "5. Profit Target",
                        descUr: "مطلوبہ منافع حاصل کرنے کے لیے وہ ٹارگٹ قیمت لکھیں۔"
                    },
                    {
                        num: "6",
                        sign: "[ EXECUTE ⚡ ]",
                        titleUr: "BUY یا SELL کا بٹن دبائیں",
                        titleEn: "6. Market Execution",
                        descUr: "تجزیے کے مطابق Buy (نیلا) یا Sell (سرخ) بٹن دبا کر آرڈر ایگزیکیوٹ کریں۔"
                    }
                ],
                outro: "آرڈر لگتے ہی آپ کی ٹریڈ Trade ٹیب میں لائیو چلتی ہوئی نظر آئے گی۔"
            },
            {
                isProcess: true,
                intro: "چلتی ہوئی ٹریڈ کو وقت سے پہلے بند (Close) یا تبدیل (Modify) کرنے کا طریقہ:",
                steps: [
                    {
                        num: "1",
                        sign: "[ TAB 📋 ]",
                        titleUr: "Trade ٹیب پر جائیں",
                        titleEn: "1. Open Trade Tab",
                        descUr: "نیچے مین مینو میں سے Trade ٹیب کھولیں جہاں تمام چلتی ٹریڈز نظر آ رہی ہیں۔"
                    },
                    {
                        num: "2",
                        sign: "[ HOLD 👆 ]",
                        titleUr: "ٹریڈ پر انگلی دبا کر رکھیں (Long Press)",
                        titleEn: "2. Long Press Position",
                        descUr: "جس ٹریڈ میں ترمیم یا بندش کرنی ہو اس پر 1 سیکنڈ انگلی دبا کر رکھیں۔"
                    },
                    {
                        num: "3",
                        sign: "[ EDIT ⚙️ ]",
                        titleUr: "Modify Position پر جائیں",
                        titleEn: "3. Modify SL / TP",
                        descUr: "اگر Stop Loss یا Take Profit کی قیمتیں تبدیل کرنی ہوں تو اس پر کلک کریں۔"
                    },
                    {
                        num: "4",
                        sign: "[ CLOSE ❌ ]",
                        titleUr: "Close Position پر کلک کریں",
                        titleEn: "4. Confirm Close",
                        descUr: "اگر ٹریڈ کو فوراً چلتے ہوئے نفع یا نقصان میں کاٹنا ہو تو 'Close with Profit/Loss' پر کلک کریں۔"
                    }
                ]
            },
            {
                isProcess: true,
                intro: "MT5 پر چارٹس دیکھنے، ٹائم فریم اور انڈیکیٹرز لگانے کا طریقہ:",
                steps: [
                    {
                        num: "1",
                        sign: "[ CHARTS 📈 ]",
                        titleUr: "Charts ٹیب کھولیں",
                        titleEn: "1. Open Charts Tab",
                        descUr: "نیچے بار سے Charts پر جائیں تاکہ لائیو کینڈل اسٹک چارٹ سامنے آ جائے۔"
                    },
                    {
                        num: "2",
                        sign: "[ DIAL ⭕ ]",
                        titleUr: "اسکرین پر ٹیپ کریں (گول ڈائل)",
                        titleEn: "2. Circular Menu Dial",
                        descUr: "چارٹ پر کہیں بھی ایک بار ٹیپ کریں، ایک گول پہیہ نما مینو کھل جائے گا۔"
                    },
                    {
                        num: "3",
                        sign: "[ TIMEFRAME ⏱️ ]",
                        titleUr: "ٹائم فریم منتخب کریں",
                        titleEn: "3. Select Timeframe",
                        descUr: "ڈائل سے M5, H1, H4 یا D1 میں سے جو ٹائم فریم دیکھنا ہو اس پر کلک کریں۔"
                    },
                    {
                        num: "4",
                        sign: "[ INDICATOR ƒ ]",
                        titleUr: "اوپر 'f' بٹن دبائیں",
                        titleEn: "4. Indicators Icon",
                        descUr: "اوپر ٹول بار میں موجود 'f' آئیکن پر کلک کریں اور RSI یا Moving Average شامل کر لیں۔"
                    }
                ]
            },
            "ڈیمو اکاؤنٹ میں پیسے ورچوئل (فرضی) ہوتے ہیں لیکن مارکیٹ بالکل اصلی ہوتی ہے۔ یہ آپ کو بغیر پیسے گنوائے غلطیوں سے سیکھنے کی سہولت دیتا ہے۔\nجب آپ ڈیمو پر کم از کم 2 سے 3 ماہ مسلسل منافع بخش رہیں، تب ہی اصلی رقم سے لائیو اکاؤنٹ شروع کریں۔\n\n★ سنہری اصول: منصوبہ بندی + رسک مینجمنٹ + مستقل مزاجی = کامیابی",
        ],
        visualsMap: {
            0: [{ src: "/assets/visuals/mt5-login-steps-cinematic.webp", labelEn: "MT5 Account Login Step-by-Step Guide", labelUr: "ایم ٹی ۵ لاگ ان کے تمام مراحل اور علامات" }],
            1: [{ src: "/assets/visuals/mt5-trading-workflow.webp", labelEn: "MT5 4-Step Order Process", labelUr: "ایم ٹی ۵ پر نیا آرڈر لگانے کا طریقہ" }],
        }
    },
];

export function NewBasicCourseContent() {
    const sections = NEW_BASIC_COURSE_SECTIONS;

    return (
        <div className="w-full px-4 py-8 lg:px-12 lg:py-16 space-y-6">
            {sections.map((section) => (
                <QuestionCard
                    key={section.id}
                    id={section.id}
                    question={
                        <span className="flex flex-col gap-3 py-1">
                            <span className="text-xl lg:text-2xl font-bold text-text-PRIMARY tracking-tight">
                                {section.titleEn}
                            </span>
                            <span
                                className="text-2xl lg:text-3xl font-urdu text-brand-primary leading-[1.6] text-right"
                                dir="rtl"
                            >
                                {section.titleUr}
                            </span>
                        </span>
                    }
                >
                    <div className="space-y-8 pt-2">
                        {/* Summary of Questions */}
                        <div className="bg-brand-primary/5 rounded-2xl p-5 md:p-6 border border-brand-primary/10 mb-8">
                            <div className="flex flex-col gap-2 mb-6 pb-4 border-b border-brand-primary/10">
                                <h3 className="text-lg lg:text-xl font-bold text-text-PRIMARY tracking-wide">
                                    Section Overview
                                </h3>
                                <h3 className="text-xl lg:text-2xl font-urdu font-bold text-text-PRIMARY text-right" dir="rtl">
                                    اس حصے کا جائزہ
                                </h3>
                            </div>
                            <div className="space-y-4">
                                {section.contentEn.map((itemEn, i) => (
                                    <div
                                        key={`summary-${i}`}
                                        className="flex flex-col md:flex-row justify-between gap-3 md:gap-6 items-start md:items-center bg-bg-SURFACE/50 p-4 rounded-xl border border-border/10 hover:border-brand-primary/20 transition-colors"
                                    >
                                        <div className="text-text-SECONDARY text-base lg:text-lg font-medium flex-1">
                                            {itemEn}
                                        </div>
                                        <div className="text-text-SECONDARY text-lg lg:text-2xl font-urdu flex-1 text-right w-full" dir="rtl">
                                            {section.contentUr[i]}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <ul className="flex flex-col">
                            {section.contentEn.map((itemEn, i) => {
                                const itemUr = section.contentUr[i];
                                const answer = section.answersUr?.[i];
                                const visuals = section.visualsMap?.[i];

                                return (
                                    <li
                                        key={i}
                                        className="flex flex-col gap-4 group py-6 border-b border-border last:border-0 first:pt-2"
                                    >
                                        <div className="flex items-center justify-between gap-4">
                                            <div className="text-text-PRIMARY text-lg lg:text-xl font-medium leading-relaxed pl-3 border-l-2 border-transparent group-hover:border-brand-primary/30 transition-colors">
                                                {itemEn}
                                            </div>
                                        </div>

                                        <div
                                            className="text-text-SECONDARY text-xl lg:text-3xl leading-[2] font-urdu text-right pr-2 mt-1"
                                            dir="rtl"
                                        >
                                            {itemUr}
                                        </div>

                                        {answer && (
                                            <div
                                                className="mt-6 pt-6 border-t border-border/20"
                                                dir="rtl"
                                            >
                                                {typeof answer === 'object' && 'isProcess' in answer && answer.isProcess ? (
                                                    <div className="w-full space-y-6">
                                                        {answer.intro && (
                                                            <div className="text-text-SECONDARY/80 text-xl lg:text-3xl leading-[2.4] font-urdu tracking-wide mb-4">
                                                                {answer.intro}
                                                            </div>
                                                        )}

                                                        {/* Process Steps Cards */}
                                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" dir="rtl">
                                                            {answer.steps.map((step, sIdx) => (
                                                                <div
                                                                    key={sIdx}
                                                                    className="relative p-5 rounded-2xl bg-bg-SURFACE border border-border/30 hover:border-brand-primary/40 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
                                                                >
                                                                    <div className="space-y-3">
                                                                        <div className="flex items-center justify-between gap-2 border-b border-border/15 pb-3">
                                                                            <span className="w-8 h-8 rounded-full bg-brand-primary text-white font-bold text-sm font-sans flex items-center justify-center shadow-xs">
                                                                                {step.num}
                                                                            </span>
                                                                            {step.sign && (
                                                                                <span className="px-3 py-1 rounded-lg bg-brand-primary/10 text-brand-primary font-bold text-sm lg:text-base font-sans ring-1 ring-brand-primary/20">
                                                                                    {step.sign}
                                                                                </span>
                                                                            )}
                                                                        </div>

                                                                        <h5 className="text-xl lg:text-2xl font-urdu font-bold text-text-PRIMARY leading-snug">
                                                                            {step.titleUr}
                                                                        </h5>

                                                                        {step.descUr && (
                                                                            <p className="text-base lg:text-xl font-urdu text-text-SECONDARY/80 leading-[2.1]">
                                                                                {step.descUr}
                                                                            </p>
                                                                        )}
                                                                    </div>

                                                                    {step.titleEn && (
                                                                        <div className="mt-4 pt-2 border-t border-border/10 text-xs font-semibold text-text-TERTIARY font-sans tracking-wide text-left" dir="ltr">
                                                                            {step.titleEn}
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            ))}
                                                        </div>

                                                        {answer.outro && (
                                                            <div className="text-text-SECONDARY/80 text-lg lg:text-2xl leading-[2.2] font-urdu tracking-wide mt-4 p-4 rounded-xl bg-brand-primary/5 border border-brand-primary/10">
                                                                {answer.outro}
                                                            </div>
                                                        )}
                                                    </div>
                                                ) : typeof answer === 'object' && 'isTable' in answer && answer.isTable ? (
                                                    <div className="w-full space-y-6">
                                                        {answer.preText && (
                                                            <div className="text-text-SECONDARY/70 text-xl lg:text-3xl leading-[2.4] font-urdu tracking-wide mb-6">
                                                                {answer.preText.split('\n').map((line, idx) => (
                                                                    <div key={idx}>{line}</div>
                                                                ))}
                                                            </div>
                                                        )}
                                                        {/* Desktop View */}
                                                        <div className="hidden lg:block overflow-x-auto rounded-xl border border-border/30 bg-bg-SURFACE/50">
                                                            <table className="w-full text-right border-collapse min-w-[800px]">
                                                                <thead>
                                                                    <tr className="bg-brand-primary/10 border-b border-border/30">
                                                                        <th className="px-6 py-6 text-text-PRIMARY font-urdu text-xl lg:text-2xl font-bold border-l border-border/20">#</th>
                                                                        {answer.headers.map((header: string, hIdx: number) => (
                                                                            <th key={hIdx} className="px-8 py-6 text-text-PRIMARY font-urdu text-2xl lg:text-4xl font-bold border-l border-border/20 last:border-0">
                                                                                {header}
                                                                            </th>
                                                                        ))}
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {answer.rows.map((row: string[], rIdx: number) => (
                                                                        <tr key={rIdx} className="border-b border-border/10 last:border-0 hover:bg-brand-primary/5 transition-colors">
                                                                            <td className="px-6 py-6 text-text-SECONDARY/60 font-medium text-lg border-l border-border/20">{rIdx + 1}</td>
                                                                            {row.map((cell, cIdx) => (
                                                                                <td key={cIdx} className="px-8 py-6 text-text-SECONDARY/80 font-urdu text-2xl lg:text-3xl leading-[2.4] tracking-[0.05em] border-l border-border/20 last:border-0">
                                                                                    {cell.split(/(\s+)/).map((part: string, pIdx: number) => {
                                                                                        if (part.toLowerCase() === "buy" || part === "بائے") return <span key={pIdx} className="text-green-500 font-bold font-sans mx-1">{part}</span>;
                                                                                        if (part.toLowerCase() === "sell" || part === "سیل") return <span key={pIdx} className="text-red-500 font-bold font-sans mx-1">{part}</span>;
                                                                                        return part;
                                                                                    })}
                                                                                </td>
                                                                            ))}
                                                                        </tr>
                                                                    ))}
                                                                </tbody>
                                                            </table>
                                                        </div>

                                                        {/* Mobile View */}
                                                        <div className="lg:hidden space-y-4" dir="rtl">
                                                            {answer.rows.map((row: string[], rIdx: number) => (
                                                                <div
                                                                    key={rIdx}
                                                                    className="bg-bg-SURFACE/60 rounded-2xl border border-border/20 p-5 shadow-sm hover:border-brand-primary/20 transition-all duration-300"
                                                                >
                                                                    <div className="flex items-center gap-3 mb-5">
                                                                        <span className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold text-sm font-sans ring-4 ring-brand-primary/5">
                                                                            {rIdx + 1}
                                                                        </span>
                                                                        <div className="h-px flex-1 bg-gradient-to-r from-border/20 to-transparent" />
                                                                    </div>

                                                                    <div className="space-y-8">
                                                                        <div className="space-y-3 group">
                                                                            <div className="flex items-center gap-3">
                                                                                <span className="text-base lg:text-lg font-urdu font-bold text-text-TERTIARY bg-text-TERTIARY/10 px-3 py-1 rounded-lg">
                                                                                    {answer.headers[0]}
                                                                                </span>
                                                                                <div className="h-px flex-1 bg-border/20" />
                                                                            </div>
                                                                            <p className="text-xl font-urdu leading-[2.2] text-text-SECONDARY/90 pr-4 border-r-2 border-border/20">
                                                                                {row[0]}
                                                                            </p>
                                                                        </div>

                                                                        <div className="relative p-5 rounded-2xl bg-brand-primary/[0.03] border border-brand-primary/10 group">
                                                                            <div className="relative z-10 space-y-4">
                                                                                <div className="flex items-center gap-3">
                                                                                    <span className="text-base lg:text-lg font-urdu font-bold text-brand-primary bg-brand-primary/10 px-3 py-1 rounded-lg ring-1 ring-brand-primary/20">
                                                                                        {answer.headers[1]}
                                                                                    </span>
                                                                                    <div className="h-px flex-1 bg-brand-primary/20" />
                                                                                </div>
                                                                                <p className="text-2xl font-urdu leading-[2.2] text-brand-primary font-medium pr-4 border-r-2 border-brand-primary/30">
                                                                                    {row[1].split(/(\s+)/).map((part: string, pIdx: number) => {
                                                                                        if (part.toLowerCase() === "buy" || part === "بائے") return <span key={pIdx} className="text-green-500 font-bold font-sans mx-1 text-2xl lg:text-3xl">{part}</span>;
                                                                                        if (part.toLowerCase() === "sell" || part === "سیل") return <span key={pIdx} className="text-red-500 font-bold font-sans mx-1 text-2xl lg:text-3xl">{part}</span>;
                                                                                        return part;
                                                                                    })}
                                                                                </p>
                                                                            </div>
                                                                            <div className="absolute top-0 left-0 w-32 h-32 bg-brand-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl group-hover:bg-brand-primary/10 transition-colors" />
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                        {answer.postText && (
                                                            <div className="text-text-SECONDARY/70 text-xl lg:text-3xl leading-[2.4] font-urdu tracking-wide mt-8 border-t border-border/10 pt-6">
                                                                {answer.postText.split('\n').map((line, idx) => (
                                                                    <div key={idx}>{line}</div>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                ) : (
                                                    <div className="text-text-SECONDARY/70 text-xl lg:text-3xl leading-[2.4] font-urdu tracking-wide space-y-4">
                                                        {(answer as string).split('\n').map((line, idx) => (
                                                            <div key={idx}>
                                                                {line.split(/(\s+)/).map((part: string, pIdx: number) => {
                                                                    if (part.toLowerCase() === "buy" || part === "بائے") return <span key={pIdx} className="text-green-500 font-bold font-sans mx-1">{part}</span>;
                                                                    if (part.toLowerCase() === "sell" || part === "سیل") return <span key={pIdx} className="text-red-500 font-bold font-sans mx-1">{part}</span>;
                                                                    return part;
                                                                })}
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {visuals && (
                                            <div className="flex flex-wrap justify-center gap-6 mt-6 pt-6 border-t border-border/10">
                                                {visuals.map((visual: any, idx: number) => (
                                                    <div key={idx} className={`flex flex-col gap-3 group/visual cursor-pointer w-full ${visual.wide ? 'md:w-[65%]' : 'md:w-[45%]'}`}>
                                                        <div className={`relative ${visual.wide ? 'aspect-[16/9]' : 'aspect-video'} w-full overflow-hidden rounded-2xl bg-bg-SURFACE border border-border/40 transition-all duration-500 group-hover/visual:shadow-2xl group-hover/visual:border-brand-primary/30 group-hover/visual:scale-[1.02]`}>
                                                            <img
                                                                src={visual.src}
                                                                alt={visual.labelEn}
                                                                className="w-full h-full object-contain transition-transform duration-700 group-hover/visual:scale-110 p-4"
                                                                loading="lazy"
                                                            />
                                                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover/visual:opacity-100 transition-opacity" />
                                                        </div>
                                                        <div className="flex flex-col items-center text-center gap-3 mt-2">
                                                            <span className="text-sm font-semibold text-text-PRIMARY/80 tracking-wide uppercase leading-relaxed">{visual.labelEn}</span>
                                                            <span className="text-xl lg:text-2xl font-urdu text-text-SECONDARY leading-relaxed" dir="rtl">{visual.labelUr}</span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </QuestionCard>
            ))}
        </div>
    );
}
