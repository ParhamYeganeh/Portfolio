"use strict";

(() => {
    const STORAGE_KEY = "parham-portfolio-language";
    const supportedLanguages = ["en", "fa"];

    const projectTranslations = {
        "stickerbenzi": {
            category: "فروشگاه اینترنتی",
            eyebrow: "فروشگاه آنلاین استیکرهای اختصاصی",
            status: "وب‌سایت فعال",
            summary: "فروشگاه واکنش‌گرای استیکر برای مرور مجموعه‌های آماده، مشاهده طرح‌های اختصاصی و ثبت سفارش از طریق پیام‌رسان‌ها.",
            overview: "StickerBenzi یک فروشگاه آنلاین استیکر است که بر کشف محصولات و فرایند سفارش مستقیم و ساده تمرکز دارد. کاربران می‌توانند مجموعه‌های استیکر را مرور کنند، کارت محصولات را ببینند، اطلاعات هر محصول را بررسی کنند و برای ثبت سفارش با فروشگاه ارتباط بگیرند.",
            challenge: "نمایش تنوع زیادی از طرح‌های استیکر در یک فروشگاه منظم و در عین حال ساده نگه‌داشتن فرایند سفارش برای مشتریان.",
            solution: "این وب‌سایت جست‌وجوی محصول، مرور دسته‌بندی‌ها و راه‌های ارتباط مستقیم برای سفارش را در یک تجربه واکنش‌گرا کنار هم قرار می‌دهد. مشتریان می‌توانند برای هماهنگی سفارش‌ها و درخواست طرح اختصاصی از طریق واتساپ یا پیام‌رسان بله با فروشگاه در تماس باشند.",
            contribution: "طراحی وب‌سایت و پیاده‌سازی فرانت‌اند، چیدمان واکنش‌گرا، نمایش محصولات و طراحی مسیر ثبت سفارش مستقیم.",
            features: [
                "کاتالوگ محصولات همراه با کارت‌های تصویری",
                "جست‌وجوی محصول، مرور دسته‌بندی‌ها و مرتب‌سازی",
                "درخواست طراحی و سفارش استیکر اختصاصی",
                "ثبت سفارش مستقیم از طریق واتساپ و بله",
                "چند مسیر ارتباطی برای پاسخ‌گویی به مشتریان",
                "چیدمان واکنش‌گرا برای دسکتاپ، تبلت و موبایل"
            ],
            technologies: ["کاتالوگ محصولات", "جست‌وجوی محصولات", "سفارش از واتساپ", "سفارش از بله"],
            galleryAlt: [
                "صفحه اصلی StickerBenzi با معرفی استیکرهای اختصاصی",
                "راهنمای چهارمرحله‌ای ثبت سفارش و اطلاعات ارسال StickerBenzi",
                "کاتالوگ محصولات StickerBenzi همراه با جست‌وجو و دسته‌بندی‌ها"
            ],
            note: "هماهنگی سفارش‌ها از طریق واتساپ و بله انجام می‌شود؛ این پروژه به‌عنوان فروشگاه با سفارش مستقیم معرفی شده و پرداخت آنلاین یکپارچه ندارد."
        },
        "akam-cafe": {
            category: "کافه و قهوه تخصصی",
            eyebrow: "وب‌سایت قهوه تخصصی",
            status: "منتشرشده در GitHub Pages",
            summary: "وب‌سایتی با هویت بصری اختصاصی برای AKAM Coffee & Roastery که برند، منو، داستان و موقعیت کافه را در تجربه‌ای واکنش‌گرا معرفی می‌کند.",
            overview: "وب‌سایت آکام با هدف معرفی کافه و دسترس‌پذیرکردن بخش‌های مهم آن طراحی شده است. کاربر از صفحه اصلی به منوی دیجیتال، داستان برند و اطلاعات موقعیت مکانی هدایت می‌شود.",
            challenge: "ساخت هویتی متمایز برای کافه در فضای آنلاین و فراهم‌کردن دسترسی آسان به منو، داستان برند و اطلاعات موقعیت مکانی، بدون شلوغ‌کردن تجربه کاربر.",
            solution: "یک زبان بصری آرام و ادیتوریال، تصاویر گرم کافه و ساختار ناوبری هدفمند، صفحه اصلی را به صفحات اختصاصی منو، درباره کافه و موقعیت مکانی متصل می‌کند.",
            contribution: "طراحی ساختار وب‌سایت و پیاده‌سازی فرانت‌اند، ارائه بصری محتوا، ناوبری میان صفحات کافه و چیدمان واکنش‌گرا.",
            features: [
                "صفحه اصلی با معرفی برند قهوه تخصصی",
                "منوی دیجیتال با دسته‌بندی محصولات",
                "داستان کافه و معرفی هویت برند",
                "اطلاعات موقعیت مکانی و راه‌های ارتباطی",
                "ناوبری شفاف میان صفحات اصلی وب‌سایت",
                "چیدمان واکنش‌گرا برای دسکتاپ، تبلت و موبایل"
            ],
            galleryAlt: [
                "صفحه اصلی آکام و معرفی برند قهوه تخصصی",
                "منوی دیجیتال آکام با دسته‌بندی نوشیدنی‌ها و کارت محصولات",
                "بخش معرفی آکام و محتوای مربوط به موقعیت کافه"
            ],
            note: "مخزن GitHub شامل سورس وب‌سایت فرانت‌اند است و لینک زنده، نسخه منتشرشده روی GitHub Pages را باز می‌کند."
        },
        "fitness": {
            category: "پلتفرم فیتنس",
            eyebrow: "پلتفرم تناسب اندام و تمرین",
            status: "پیش‌نمایش فرانت‌اند فعال",
            summary: "مفهوم یک پلتفرم فیتنس واکنش‌گرا با برنامه‌های تمرینی، پروفایل مربیان، پیش‌نمایش پلن‌های عضویت و مخزن پروژه فول‌استک مبتنی بر Node.js.",
            overview: "FITNESS یک پلتفرم تناسب اندام و تمرین است که به کاربران کمک می‌کند برنامه‌های تمرینی را بررسی کنند، با مربیان آشنا شوند و پلن‌های عضویت را در رابطی تیره با رنگ تأکیدی آبی مقایسه کنند.",
            challenge: "سازمان‌دهی مسیرهای مختلف تناسب اندام، اطلاعات مربیان و محتوای برنامه‌ها در رابطی منسجم که در اندازه‌های مختلف صفحه به‌راحتی قابل استفاده باشد.",
            solution: "فرانت‌اند شامل صفحه فرود، فهرست برنامه‌ها، کارت مربیان، بخش‌های اطلاعاتی و پیش‌نمایش پلن‌های عضویت است. مخزن سورس همچنین ساختار بک‌اند Node.js و Express همراه با SQLite، احراز هویت و بخش‌های داشبورد و مدیریت را دربر دارد.",
            contribution: "طراحی رابط فرانت‌اند و چیدمان واکنش‌گرا، ساختار پروژه و پیاده‌سازی فول‌استک موجود در مخزن عمومی سورس.",
            features: [
                "معرفی برنامه‌های تمرینی و جزئیات هر برنامه",
                "پروفایل مربیان و تخصص‌های آن‌ها",
                "نمایش پلن‌های عضویت",
                "صفحات عمومی خانه، درباره ما، قیمت‌گذاری و تماس",
                "رابط تیره و واکنش‌گرا برای دسکتاپ و موبایل",
                "وجود REST API، احراز هویت، داشبورد کاربر و بخش مدیریت در مخزن"
            ],
            galleryAlt: [
                "صفحه اصلی FITNESS با طراحی پلتفرم ورزشی آبی و تیره",
                "پروفایل مربیان FITNESS و کارت‌های معرفی مربی",
                "کارت‌های برنامه تمرینی و فیلترهای FITNESS"
            ],
            note: "آدرس GitHub Pages پیش‌نمایش عمومی فرانت‌اند است. طبق README مخزن، بک‌اند Node.js و Express و SQLite برای اجرای محلی در نظر گرفته شده؛ قیمت پلن‌ها نمایشی است و پرداخت واقعی پیاده‌سازی نشده است."
        }
    };

    const commonText = {
        ".skip-link": "رفتن به محتوای اصلی",
        ".brand": { attr: ["aria-label", "پرهام یگانه — صفحه اصلی"] },
        ".primary-nav .nav-link:nth-child(3)": { attr: ["aria-label", "رفتن به صفحه ارتباط با من"] },
        ".brand-content strong": { html: 'پرهام <span>یگانه</span>' },
        ".brand-content small": "توسعه‌دهنده وب",
        ".site-footer-brand strong": { html: 'پرهام <span>یگانه</span>' },
        ".primary-nav .nav-link:nth-child(1) span": "خانه",
        ".primary-nav .nav-link:nth-child(2) span": "نمونه‌کارها",
        ".primary-nav .nav-link:nth-child(3) span": "ارتباط با من",
        ".menu-toggle": { attr: ["aria-label", "باز کردن منو"] },
        ".primary-nav": { attr: ["aria-label", "ناوبری اصلی"] },
        ".language-toggle": { attr: ["aria-label", "انتخاب زبان وب‌سایت"] },
        ".site-footer-brand small": "توسعه‌دهنده وب",
        ".site-footer-copy": "طراحی و توسعه وب‌سایت‌هایی متناسب با نیازهای واقعی.",
        ".site-footer-links": { attr: ["aria-label", "صفحات شبکه‌های اجتماعی"] },
        ".site-footer-links a:nth-child(1)": { attr: ["aria-label", "پروفایل گیت‌هاب"] },
        ".site-footer-links a:nth-child(2)": { attr: ["aria-label", "پروفایل اینستاگرام"] },
        ".site-footer-links a:nth-child(3)": { attr: ["aria-label", "پروفایل تلگرام"] },
        ".site-footer-brand": { attr: ["aria-label", "بازگشت به صفحه اصلی پرهام یگانه"] },
        ".site-footer-copyright": { html: '© <span data-current-year></span> پرهام یگانه' }
    };

    const pageTranslations = {
        "index.html": {
            title: "پرهام یگانه | توسعه‌دهنده وب فول‌استک",
            description: "پرهام یگانه، توسعه‌دهنده وب. طراحی رابط کاربری و پیاده‌سازی بخش‌های سمت سرور برای ساخت وب‌سایت‌های کاربردی و قابل‌اعتماد.",
            text: {
                ".hero-eyebrow span:nth-child(2)": "توسعه‌دهنده وب",
                ".hero-description": "از طراحی رابط کاربری تا پیاده‌سازی بخش‌های سمت سرور، مراحل ساخت وب‌سایت را یکپارچه پیش می‌برم؛ با تمرکز بر کارایی، تجربه کاربر و نگهداری آسان.",
                ".hero-btn-primary span": "دیدن نمونه‌کارها",
                ".hero-btn-secondary span": "شروع همکاری",
                ".tech-heading span:first-child": "فناوری‌های مورد استفاده",
                ".floating-card-copy strong": "دقت در جزئیات",
                ".floating-card-copy small": "از طراحی تا پیاده‌سازی",
                ".development-label": "توسعه وب",
                ".hero-scroll-cue strong": "برای دیدن ادامه، پایین بروید",
                ".portrait-fallback strong": "تصویر پرتره پیدا نشد",
                ".portrait-fallback small": "مسیر تصویر assets/images/profile/hero-portrait-crop.webp را بررسی کنید",
                ".skills-eyebrow span:nth-child(2)": "ابزارهایی که با آن‌ها کار می‌کنم",
                ".skills-description": "این زبان‌ها و ابزارها را برای طراحی رابط کاربری، برنامه‌نویسی سمت سرور و مدیریت روند توسعه به کار می‌برم.",
                ".skill-category-index": ["01 / FRONTEND", "02 / BACKEND", "03 / TOOLS"],
                ".skill-category-card h3": ["توسعه رابط کاربری", "توسعه سمت سرور", "ابزارهای توسعه"],
                ".skill-category-description": ["طراحی و پیاده‌سازی بخش‌هایی که کاربران می‌بینند و با آن‌ها کار می‌کنند.", "پیاده‌سازی منطق برنامه و پردازش درخواست‌های کاربران.", "مدیریت نسخه‌ها، نگهداری کد و انتشار پروژه‌ها."],
                ".skill-item-content small": ["ساختاردهی محتوای صفحات وب", "طراحی ظاهر و واکنش‌گرایی سایت", "افزودن تعامل و منطق به صفحات", "ساخت رابط کاربری با کامپوننت‌ها", "پیاده‌سازی سریع رابط‌های واکنش‌گرا", "اجرای JavaScript در سمت سرور", "مدیریت نسخه و ثبت تغییرات کد", "میزبانی مخزن و مدیریت پروژه‌ها"],
                ".skill-card-footer span:first-child": ["رابط کاربری", "سمت سرور", "ابزارهای توسعه"],
                ".backend-visual-top span": "مسیر پردازش درخواست",
                ".backend-flow span:first-child": "Frontend",
                ".backend-flow-caption": "درخواست کاربر به سرور می‌رسد و پس از پردازش، پاسخ بازگردانده می‌شود.",
                ".skills-bottom-line span:first-child": "طراحی، توسعه، انتشار",
                ".about-pro-stay-content strong": "پایبندی به مسیر",
                ".about-pro-stay-content span": "پیشرفت با نظم و استمرار",
                ".about-pro-name-card > strong": "پرهام یگانه",
                ".about-pro-name-card > span": "توسعه‌دهنده وب",
                ".about-pro-visual-caption span:nth-child(2)": "درباره من",
                ".about-pro-eyebrow span:nth-child(2)": "درباره من",
                ".about-pro-intro": { html: 'من <strong>پرهام یگانه</strong> هستم؛ توسعه‌دهنده وب. از طراحی رابط کاربری تا پیاده‌سازی بخش‌های سمت سرور، وب‌سایت را به‌صورت یکپارچه توسعه می‌دهم.' },
                ".about-pro-description p": [
                    { html: 'در بخش <bdi dir="ltr">Frontend</bdi>، ظاهر وب‌سایت، چیدمان صفحات و تجربه کاربری را پیاده‌سازی می‌کنم. در بخش <bdi dir="ltr">Backend</bdi> نیز با <bdi dir="ltr">Node.js</bdi> منطق برنامه و قابلیت‌های موردنیاز را توسعه می‌دهم.' },
                    { html: 'دارای مدرک <strong>کاردانی تربیت بدنی</strong> هستم. ورزش به من نظم، پشتکار و استمرار را آموخته است؛ اصولی که در مسیر توسعه وب و انجام پروژه‌ها نیز به آن‌ها پایبندم.' },
                    "در هر پروژه به جزئیات، سرعت و پایداری توجه می‌کنم تا وب‌سایت در کنار ظاهر مناسب، برای کاربران هم ساده و قابل‌اعتماد باشد."
                ],
                ".about-pro-info-content > span": ["تحصیلات", "حوزه کاری"],
                ".about-pro-info-content strong": ["کاردانی تربیت بدنی", "توسعه وب فول‌استک"],
                ".about-pro-info-content small": ["رشته تحصیلی", { html: '<bdi dir="ltr">Frontend · Backend · Node.js</bdi>' }],
                ".about-pro-values-heading > span:first-child": "اصولی که در کار به آن‌ها پایبندم",
                ".about-pro-values-list > span": [
                    { html: '<svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-check"></use></svg>نظم' },
                    { html: '<svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-check"></use></svg>استمرار' },
                    { html: '<svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-check"></use></svg>رشد' }
                ],
                ".about-pro-cta span": "در تماس باشیم",
                ".featured-projects-heading .section-eyebrow": "چند نمونه از کارهایم",
                ".featured-projects-heading h2": { html: 'نمونه‌کارهای <span>منتخب.</span>' },
                ".featured-projects-heading p": "در این بخش چند نمونه از پروژه‌هایی را می‌بینید که طراحی و توسعه داده‌ام؛ هرکدام با هدف و نیاز متفاوتی ساخته شده‌اند.",
                ".featured-projects-all-link": { html: 'دیدن همه نمونه‌کارها <svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-external"></use></svg>' },
                ".featured-projects-bottom span:first-child": "پروژه‌های تازه، فرصت‌های تازه برای ساختن.",
                ".featured-projects-bottom a": { html: 'دیدن همه پروژه‌ها <svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-arrow-right"></use></svg>' },
                ".home-contact-section .contact-page-lead": "برای طراحی وب‌سایت، توسعه یک ایده یا همکاری در یک پروژه، خوشحال می‌شوم از شما بشنوم.",
                ".home-contact-section .contact-page-meta span:nth-child(2)": "برای گفت‌وگو درباره همکاری آماده‌ام",
                ".home-contact-section .contact-methods-heading .section-eyebrow": "راه‌های تماس مستقیم",
                ".home-contact-section .contact-methods-heading > p": "هر کدام از راه‌های زیر را که راحت‌ترید، انتخاب کنید.",
                ".home-contact-section .contact-method-copy small": ["گفت‌وگو درباره پروژه", "تماس تلفنی", "پیام‌رسان", "شبکه اجتماعی"],
                ".home-contact-section .contact-method-copy strong": [
                    { html: '<bdi dir="ltr">WhatsApp</bdi>' },
                    "تماس مستقیم",
                    { html: '<bdi dir="ltr">Telegram</bdi>' },
                    { html: '<bdi dir="ltr">Instagram</bdi>' }
                ],
                ".home-contact-section .contact-method-copy em": ["برای هماهنگی و گفت‌وگو", "تماس با شماره مستقیم", "ارسال پیام در تلگرام", "دیدن صفحه اینستاگرام"],
                ".home-contact-section .contact-github-copy small": "مخزن‌ها و کد پروژه‌ها",
                ".home-contact-section .contact-github-copy strong": { html: 'پروژه‌هایم در <bdi dir="ltr">GitHub</bdi>' },
                ".home-contact-section .contact-github-copy p": "برای دیدن کدها و روند ساخت نمونه‌کارها، به مخزن‌های من در گیت‌هاب سر بزنید.",
                ".home-contact-section .contact-github-link": { html: 'دیدن <bdi dir="ltr">GitHub</bdi> <svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-external"></use></svg>' },
                ".home-contact-page-link a": { html: 'دیدن صفحه راه‌های ارتباطی <svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-arrow-up-right"></use></svg>' },
            },
            html: {
                ".hero-title-line:nth-child(1)": "از ایده تا",
                ".hero-title-line:nth-child(2)": "طراحی و توسعه",
                ".hero-title-line:nth-child(3)": '<em class="impact-word">وب‌سایت شما.</em>',
                ".development-card > strong": '<bdi dir="ltr">Frontend</bdi> <b>+</b> <bdi dir="ltr">Backend</bdi>',
                ".skills-title": 'مهارت‌ها و <span>فناوری‌ها</span>',
                ".about-pro-title": 'مسیر من در توسعه وب؛<br><span>از ایده تا اجرا.</span>',
                ".home-contact-section .contact-page-eyebrow": '<span></span>راه‌های ارتباطی<span></span>',
                ".home-contact-section .contact-page-title": 'برای شروع همکاری؛<br><span>با هم گفت‌وگو کنیم.</span>',
                ".home-contact-section .contact-methods-heading h2": 'راه ارتباطی <span>موردنظرتان را انتخاب کنید.</span>'
            },
            attributes: {
                ".hero-visual": { "aria-label": "تصویر پرتره پرهام یگانه" },
                ".hero-tech-stack": { "aria-label": "تکنولوژی‌ها و ابزارها" },
                ".skill-item": {
                    "aria-label": [
                        "مستندات HTML5؛ در زبانه جدید باز می‌شود",
                        "مستندات CSS3؛ در زبانه جدید باز می‌شود",
                        "مستندات JavaScript؛ در زبانه جدید باز می‌شود",
                        "مستندات React؛ در زبانه جدید باز می‌شود",
                        "مستندات Bootstrap؛ در زبانه جدید باز می‌شود",
                        "مستندات Node.js؛ در زبانه جدید باز می‌شود",
                        "مستندات Git؛ در زبانه جدید باز می‌شود",
                        "مستندات GitHub؛ در زبانه جدید باز می‌شود"
                    ],
                    "title": [
                        "مستندات HTML5",
                        "مستندات CSS3",
                        "مستندات JavaScript",
                        "مستندات React",
                        "مستندات Bootstrap",
                        "مستندات Node.js",
                        "مستندات Git",
                        "مستندات GitHub"
                    ]
                },
                ".hero-portrait": { alt: "تصویر سیاه‌وسفید پرهام یگانه از بالاتنه" },
                ".about-pro-visual": { "aria-label": "تصویر پرتره پرهام یگانه" },
                ".about-pro-portrait": { alt: "تصویر سیاه‌وسفید پرهام یگانه با کت مشکی" },
                ".home-contact-section": { "aria-label": "راه‌های ارتباط با پرهام یگانه" },
                ".home-contact-section .contact-method--whatsapp": { "aria-label": "ارسال پیام به پرهام در WhatsApp" },
                ".home-contact-section .contact-method:nth-child(2)": { "aria-label": "تماس تلفنی با پرهام" },
                ".home-contact-section .contact-method:nth-child(3)": { "aria-label": "ارسال پیام به پرهام در Telegram" },
                ".home-contact-section .contact-method:nth-child(4)": { "aria-label": "مشاهده صفحه Instagram پرهام" },
                ".contact-card--primary": { "aria-label": "ارسال پیام به پرهام در واتساپ" },
                ".contact-card:nth-child(2)": { "aria-label": "تماس تلفنی با پرهام" },
                ".contact-card:nth-child(3)": { "aria-label": "ارسال پیام به پرهام در تلگرام" },
                ".contact-card:nth-child(4)": { "aria-label": "مشاهده صفحه اینستاگرام پرهام" }
            }
        },
        "projects.html": {
            title: "نمونه‌کارها | پرهام یگانه",
            description: "نمونه‌کارهای طراحی و توسعه وب پرهام یگانه؛ شامل وب‌سایت‌های معرفی کسب‌وکار، فروشگاهی و ورزشی.",
            text: {
                ".skip-link": "رفتن به فهرست نمونه‌کارها",
                ".projects-hero > p": "در این صفحه می‌توانید بخشی از پروژه‌هایی را ببینید که طراحی و توسعه داده‌ام. در هرکدام، ساختار و امکانات وب‌سایت را بر اساس هدف همان پروژه شکل داده‌ام.",
                ".projects-hero__stats > span:nth-of-type(1) small": "تعداد پروژه‌ها",
                ".projects-hero__stats > span:nth-of-type(2) strong": "واکنش‌گرا",
                ".projects-hero__stats > span:nth-of-type(2) small": "رایانه · تبلت · موبایل",
                ".projects-hero__stats > span:nth-of-type(3) strong": "طراحی و توسعه وب",
                ".projects-hero__stats > span:nth-of-type(3) small": "حوزه فعالیت",
                ".projects-list-heading .section-eyebrow": "نمونه‌کارها",
                ".project-filters button[data-project-filter='all']": "همه",
                ".project-filters button[data-project-filter='E-commerce']": "فروشگاهی",
                ".project-filters button[data-project-filter='Hospitality']": "کافه و رستوران",
                ".project-filters button[data-project-filter='Fitness Platform']": "فیتنس",
                ".projects-bottom-cta .section-eyebrow": "برای شروع همکاری",
                ".projects-bottom-cta > div > p": "برای ساخت یک وب‌سایت تازه یا گسترش پروژه فعلی‌تان، می‌توانیم درباره نیازها و مسیر اجرا گفت‌وگو کنیم.",
                ".projects-bottom-cta > a": { html: 'شروع گفت‌وگو <svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-external"></use></svg>' }
            },
            html: {
                ".projects-hero__eyebrow": '<span aria-hidden="true"></span>نمونه‌کارها / طراحی و توسعه وب<span aria-hidden="true"></span>',
                ".projects-hero h1": 'پروژه‌هایی که <span>ساخته‌ام.</span>',
                ".projects-list-heading h2": 'چند نمونه از <span>کارهایم.</span>',
                ".projects-bottom-cta h2": 'برای ایده‌تان <span>وب‌سایت بسازیم.</span>'
            },
            attributes: {
                ".projects-list-section": { "aria-label": "مجموعه پروژه‌ها" },
                ".project-filters": { "aria-label": "فیلتر پروژه‌ها" },
                "[data-project-count]": { "aria-label": "تعداد پروژه‌ها" }
            }
        },
        "project-details.html": {
            title: "جزئیات پروژه | پرهام یگانه",
            description: "مشاهده جزئیات پروژه طراحی و توسعه وب توسط پرهام یگانه.",
            text: {
                ".skip-link": "رفتن به جزئیات پروژه",
                ".project-loading p": "در حال بارگذاری جزئیات پروژه..."
            },
            attributes: {
                "[data-lightbox]": { "aria-label": "نمایش تصویر پروژه" },
                "[data-lightbox-close]": { "aria-label": "بستن نمایش تصویر" }
            }
        },
        "contact.html": {
            title: "ارتباط با پرهام یگانه",
            description: "برای همکاری، طراحی وب‌سایت یا توسعه پروژه با پرهام یگانه در ارتباط باشید.",
            text: {
                ".skip-link": "رفتن به راه‌های ارتباطی",
                
                ".contact-page-lead": "برای طراحی وب‌سایت، همکاری در توسعه یک پروژه یا پرسیدن درباره نمونه‌کارها، از راه دلخواهتان پیام بدهید.",
                ".contact-page-meta span:nth-child(2)": "برای گفت‌وگو درباره همکاری آماده‌ام",
                ".contact-methods-heading .section-eyebrow": "راه‌های تماس مستقیم",
                ".contact-methods-heading > p": "راهی را انتخاب کنید که برایتان راحت‌تر است؛ مستقیماً به همان صفحه یا شماره می‌روید.",
                ".contact-method-copy small": ["گفت‌وگو درباره پروژه", "تماس تلفنی", "پیام‌رسان", "شبکه اجتماعی"],
                ".contact-method-copy strong": [
                    { html: '<bdi dir="ltr">WhatsApp</bdi>' },
                    "تماس تلفنی",
                    { html: '<bdi dir="ltr">Telegram</bdi>' },
                    { html: '<bdi dir="ltr">Instagram</bdi>' }
                ],
                ".contact-method-copy em": ["برای گفت‌وگو درباره پروژه", "تماس با شماره مستقیم", "ارسال پیام در تلگرام", "مشاهده صفحه اینستاگرام"],
                ".contact-github-copy small": "مخزن‌ها و کد پروژه‌ها",
                ".contact-github-copy strong": { html: 'پروژه‌هایم در <bdi dir="ltr">GitHub</bdi>' },
                ".contact-github-copy p": "برای دیدن کدها و آشنایی با روند ساخت نمونه‌کارها، مخزن‌های من در گیت‌هاب را ببینید.",
                ".contact-github-link": { html: 'مشاهده <bdi dir="ltr">GitHub</bdi> <svg class="ui-icon" aria-hidden="true"><use href="assets/icons/sprite.svg#i-external"></use></svg>' }
            },
            html: {
                ".contact-page-eyebrow": '<span></span>راه‌های ارتباطی<span></span>',
                ".contact-page-title": "برای شروع همکاری<br><span>پیام بدهید.</span>",
                ".contact-methods-heading h2": "راه ارتباطی <span>موردنظرتان را انتخاب کنید.</span>"
            },
            attributes: {
                ".contact-method--whatsapp": { "aria-label": "ارسال پیام در WhatsApp" },
                ".contact-method:nth-child(2)": { "aria-label": "تماس تلفنی با پرهام" },
                ".contact-method:nth-child(3)": { "aria-label": "ارسال پیام در Telegram" },
                ".contact-method:nth-child(4)": { "aria-label": "مشاهده صفحه Instagram" },
                ".contact-github-link": { "aria-label": "مشاهده مخزن‌های GitHub پرهام یگانه" }
            }
        },
        "404.html": {
            title: "صفحه پیدا نشد | پرهام یگانه",
            description: "صفحه موردنظر پیدا نشد. به پورتفولیوی پرهام یگانه بازگردید.",
            text: {
                ".error-code": "۴۰۴ / صفحه پیدا نشد",
                ".error-title": "این صفحه وجود ندارد.",
                ".error-link": "بازگشت به صفحه اصلی"
            }
        }
    };

    const dynamicLabels = {
        en: {
            viewCaseStudy: "View Case Study",
            openLiveWebsite: "Open live website",
            sourceCode: "Source Code",
            visitLiveWebsite: "Visit Live Website",
            responsiveDesign: "Responsive Design",
            projectNotFound: "This project could not be found.",
            projectNotFoundEyebrow: "PROJECT NOT FOUND",
            projectNotFoundHelp: "The project link may be incorrect or the project may have been moved.",
            backToProjects: "Back to all projects",
            home: "Home",
            projects: "Projects",
            theStory: "THE STORY",
            projectOverview: "Project Overview.",
            aboutProject: "About the project",
            challenge: "The challenge",
            approach: "Approach & contribution",
            visualWalkthrough: "VISUAL WALKTHROUGH",
            projectGallery: "Project Gallery.",
            selectImage: "Select an image to enlarge",
            whatsIncluded: "WHAT'S INCLUDED",
            keyFeatures: "Key Features.",
            builtWith: "BUILT WITH",
            technologyStack: "Technology Stack.",
            keepExploring: "KEEP EXPLORING",
            moreSelectedWork: "More selected work.",
            allProjects: "All Projects",
            openImage: "Open image"
        },
        fa: {
            viewCaseStudy: "مشاهده جزئیات پروژه",
            openLiveWebsite: "مشاهده وب‌سایت زنده",
            sourceCode: "مشاهده کد منبع",
            visitLiveWebsite: "مشاهده وب‌سایت",
            responsiveDesign: "طراحی واکنش‌گرا",
            projectNotFound: "پروژه موردنظر پیدا نشد.",
            projectNotFoundEyebrow: "پروژه پیدا نشد",
            projectNotFoundHelp: "ممکن است لینک پروژه اشتباه باشد یا پروژه جابه‌جا شده باشد.",
            backToProjects: "بازگشت به همه پروژه‌ها",
            home: "خانه",
            projects: "نمونه‌کارها",
            theStory: "داستان پروژه",
            projectOverview: "معرفی پروژه.",
            aboutProject: "درباره پروژه",
            challenge: "چالش پروژه",
            approach: "راهکار و نقش من",
            visualWalkthrough: "مرور تصویری",
            projectGallery: "گالری پروژه.",
            selectImage: "برای بزرگ‌نمایی، تصویر را انتخاب کنید",
            whatsIncluded: "امکانات پروژه",
            keyFeatures: "ویژگی‌های کلیدی.",
            builtWith: "تکنولوژی‌های استفاده‌شده",
            technologyStack: "فناوری‌های پروژه.",
            keepExploring: "پروژه‌های دیگر",
            moreSelectedWork: "نمونه‌کارهای منتخب بیشتر.",
            allProjects: "همه پروژه‌ها",
            openImage: "بازکردن تصویر"
        }
    };

    const safeStorage = {
        get() {
            try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
        },
        set(value) {
            try { localStorage.setItem(STORAGE_KEY, value); } catch { /* Storage may be unavailable. */ }
        }
    };

    let currentLanguage = supportedLanguages.includes(safeStorage.get()) ? safeStorage.get() : "en";

    const currentPage = () => {
        const path = window.location.pathname.split("/").pop() || "index.html";
        return pageTranslations[path] ? path : "index.html";
    };

    function setValue(selector, value) {
        const elements = [...document.querySelectorAll(selector)];
        if (!elements.length) return;
        const values = Array.isArray(value) ? value : elements.map(() => value);
        elements.forEach((element, index) => {
            const item = values[index];
            if (item === undefined) return;
            if (item && typeof item === "object" && "html" in item) element.innerHTML = item.html;
            else if (item && typeof item === "object" && "attr" in item) element.setAttribute(item.attr[0], item.attr[1]);
            else element.textContent = item;
        });
    }

    function setAttributes(map) {
        Object.entries(map || {}).forEach(([selector, attrs]) => {
            const elements = [...document.querySelectorAll(selector)];
            elements.forEach((element, index) => {
                Object.entries(attrs).forEach(([name, value]) => {
                    const resolvedValue = Array.isArray(value) ? value[index] : value;
                    if (resolvedValue !== undefined) element.setAttribute(name, resolvedValue);
                });
            });
        });
    }

    function applyStaticTranslations() {
        const page = pageTranslations[currentPage()];
        const isPersian = currentLanguage === "fa";

        document.documentElement.lang = currentLanguage;
        document.documentElement.dir = isPersian ? "rtl" : "ltr";
        document.body.classList.toggle("is-persian", isPersian);
        document.body.classList.toggle("is-rtl", isPersian);

        const englishTitle = document.documentElement.dataset.enTitle || document.title;
        const description = document.querySelector('meta[name="description"]');
        if (isPersian) {
            document.title = page?.title || "پرهام یگانه";
            if (description && page?.description) description.content = page.description;
            Object.entries(commonText).forEach(([selector, value]) => setValue(selector, value));
            Object.entries(page?.text || {}).forEach(([selector, value]) => setValue(selector, value));
            Object.entries(page?.html || {}).forEach(([selector, value]) => setValue(selector, { html: value }));
            setAttributes(page?.attributes);
            setValue(".language-toggle [data-language-code]", "FA");
            document.querySelectorAll("[data-language-option]").forEach(button => {
                button.setAttribute("aria-pressed", String(button.dataset.languageOption === "fa"));
            });
        } else {
            // English labels are restored from data-en snapshots captured on first load.
            document.querySelectorAll("[data-en-text]").forEach(element => {
                element.textContent = element.dataset.enText;
            });
            document.querySelectorAll("[data-en-html]").forEach(element => {
                element.innerHTML = element.dataset.enHtml;
            });
            document.querySelectorAll("[data-en-aria-label]").forEach(element => {
                element.setAttribute("aria-label", element.dataset.enAriaLabel);
            });
            document.querySelectorAll("[data-en-alt]").forEach(element => {
                element.setAttribute("alt", element.dataset.enAlt);
            });
            document.querySelectorAll("[data-en-title]").forEach(element => {
                element.setAttribute("title", element.dataset.enTitle);
            });
            document.querySelectorAll("[data-language-option]").forEach(button => {
                button.setAttribute("aria-pressed", String(button.dataset.languageOption === "en"));
            });
            const current = document.querySelector(".language-current > span");
            if (current) current.textContent = "English";
            const code = document.querySelector(".language-toggle [data-language-code]");
            if (code) code.textContent = "EN";
            document.title = englishTitle;
            if (description && description.dataset.enDescription) {
                description.content = description.dataset.enDescription;
            }
        }

        document.querySelectorAll("[data-current-year]").forEach(element => {
            element.textContent = String(new Date().getFullYear());
        });
        const toggle = document.querySelector("#language-toggle");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
        const navToggle = document.querySelector("#menu-toggle");
        if (navToggle) {
            const navIsOpen = navToggle.getAttribute("aria-expanded") === "true";
            navToggle.setAttribute("aria-label", isPersian
                ? (navIsOpen ? "بستن منو" : "باز کردن منو")
                : (navIsOpen ? "Close navigation" : "Open navigation"));
        }
        const menu = document.querySelector("#language-menu");
        if (menu) menu.hidden = true;
    }

    function captureEnglishDefaults() {
        if (!document.documentElement.dataset.enTitle) {
            document.documentElement.dataset.enTitle = document.title;
        }
        const selectors = [
            ".skip-link", ".brand-content small", ".primary-nav .nav-link span",
            ".site-footer-brand small", ".site-footer-copy", ".hero-eyebrow span:nth-child(2)",
            ".hero-description", ".hero-btn-primary span", ".hero-btn-secondary span",
            ".tech-heading span:first-child", ".floating-card-copy strong", ".floating-card-copy small",
            ".development-label", ".hero-scroll-cue strong", ".skills-eyebrow span:nth-child(2)",
            ".skill-category-description", ".skill-item-content small", ".skill-card-footer span:first-child",
            ".backend-visual-top span", ".backend-flow span:first-child", ".backend-flow-caption",
            ".skills-bottom-line span:first-child", ".about-pro-stay-content strong", ".about-pro-stay-content span",
            ".about-pro-name-card > strong", ".about-pro-name-card > span", ".about-pro-visual-caption span:nth-child(2)",
            ".about-pro-eyebrow span:nth-child(2)", ".about-pro-info-content > span",
            ".about-pro-info-content strong", ".about-pro-info-content small", ".about-pro-values-heading > span:first-child",
            ".about-pro-cta span", ".featured-projects-heading .section-eyebrow", ".featured-projects-heading p",
            ".featured-projects-bottom span:first-child", ".contact-description", ".contact-card-copy small",
            ".contact-card-copy strong", ".contact-bottom-line span:first-child", ".contact-bottom-line span:last-child",
            ".projects-hero__eyebrow", ".projects-hero > p", ".projects-hero__stats > span:nth-of-type(1) small", ".projects-hero__stats > span:nth-of-type(2) strong",
            ".projects-hero__stats > span:nth-of-type(2) small", ".projects-hero__stats > span:nth-of-type(3) strong",
            ".projects-hero__stats > span:nth-of-type(3) small", ".projects-list-heading .section-eyebrow",
            ".project-filters button", ".projects-bottom-cta .section-eyebrow", ".projects-bottom-cta > div > p",
            ".project-loading p", ".contact-page-lead", ".contact-page-meta span:nth-child(2)", ".contact-methods-heading .section-eyebrow", ".contact-methods-heading > p", ".contact-method-copy small", ".contact-method-copy em", ".contact-github-copy small", ".contact-github-copy p", ".home-contact-page-link a", ".error-code", ".error-title", ".error-link"
        ];
        selectors.forEach(selector => document.querySelectorAll(selector).forEach(element => {
            if (!element.hasAttribute("data-en-text")) element.dataset.enText = element.textContent;
        }));

        const htmlSelectors = [".brand-content strong", ".site-footer-brand strong", ".about-pro-description p", ".contact-method-copy strong", ".contact-github-copy strong", ".contact-github-link", ".home-contact-page-link a", ".contact-page-eyebrow", ".hero-title-line", ".skills-title", ".about-pro-intro", ".about-pro-title",
            ".contact-eyebrow", ".contact-title", ".contact-page-title", ".contact-methods-heading h2", ".featured-projects-heading h2", ".featured-projects-all-link",
            ".featured-projects-bottom a", ".projects-hero__eyebrow", ".projects-hero h1", ".projects-list-heading h2", ".projects-bottom-cta h2",
            ".projects-bottom-cta > a", ".development-card > strong", ".about-pro-values-list > span", ".site-footer-copyright"];
        htmlSelectors.forEach(selector => document.querySelectorAll(selector).forEach(element => {
            if (!element.hasAttribute("data-en-html")) element.dataset.enHtml = element.innerHTML;
        }));

        document.querySelectorAll("[aria-label]").forEach(element => {
            if (!element.hasAttribute("data-en-aria-label")) element.dataset.enAriaLabel = element.getAttribute("aria-label");
        });
        document.querySelectorAll("[alt]").forEach(element => {
            if (!element.hasAttribute("data-en-alt")) element.dataset.enAlt = element.getAttribute("alt");
        });
        document.querySelectorAll("[title]").forEach(element => {
            if (!element.hasAttribute("data-en-title")) element.dataset.enTitle = element.getAttribute("title");
        });

        const meta = document.querySelector('meta[name="description"]');
        if (meta && !meta.dataset.enDescription) meta.dataset.enDescription = meta.content;
    }

    function getProject(project) {
        if (!project || currentLanguage !== "fa") return project;
        const translation = projectTranslations[project.slug];
        if (!translation) return project;
        const merged = { ...project, ...translation };
        if (translation.galleryAlt && Array.isArray(project.gallery)) {
            merged.gallery = project.gallery.map((image, index) => ({
                ...image,
                alt: translation.galleryAlt[index] || image.alt
            }));
        }
        return merged;
    }

    function t(key) {
        return (dynamicLabels[currentLanguage] || dynamicLabels.en)[key] || dynamicLabels.en[key] || key;
    }

    function setLanguage(language) {
        if (!supportedLanguages.includes(language)) return;
        currentLanguage = language;
        safeStorage.set(language);
        applyStaticTranslations();
        document.dispatchEvent(new CustomEvent("portfolio:languagechange", {
            detail: { language: currentLanguage }
        }));
    }

    function initLanguageMenu() {
        const menu = document.querySelector("#language-menu");
        const toggle = document.querySelector("#language-toggle");
        if (!menu || !toggle) return;

        document.querySelectorAll(".language-current").forEach(el => { el.hidden = true; });

        menu.innerHTML = `
            <button class="language-option" type="button" data-language-option="en" aria-pressed="true">
                <span>English</span><small>EN</small>
            </button>
            <button class="language-option" type="button" data-language-option="fa" aria-pressed="false">
                <span lang="fa">فارسی</span><small>FA</small>
            </button>
        `;

        menu.addEventListener("click", event => {
            const option = event.target.closest("[data-language-option]");
            if (!option) return;
            setLanguage(option.dataset.languageOption);
        });
    }

    captureEnglishDefaults();
    initLanguageMenu();
    applyStaticTranslations();

    window.PortfolioI18n = {
        get language() { return currentLanguage; },
        setLanguage,
        getProject,
        t
    };
})();
