# راهنمای افزودن فونت‌ها به پروژه (Local Fonts)

در CSS پروژه، خانواده انگلیسی اصلی به حالت قبل برگردانده شده است: **Fredoka** برای متن و تیترها و **Bungee** برای نشان/لوگوتایپ؛ فارسی با **Vazirmatn** نمایش داده می‌شود.

## ساختار پوشه‌ها

این پوشه‌ها را در همین مسیر بساز یا از ساختار ZIP استفاده کن:

```text
assets/
└── fonts/
    ├── fredoka/
    │   └── Fredoka-Variable.ttf
    ├── bungee/
    │   └── Bungee-Regular.ttf
    └── vazirmatn/
        └── Vazirmatn-Variable.woff2
```

## گام ۱ — دانلود Fredoka (فونت انگلیسی اصلی)

1. صفحه رسمی Fredoka را باز کن: https://fonts.google.com/specimen/Fredoka
2. روی **Download family** بزن و ZIP را Extract کن.
3. فایل Variable با نامی شبیه `Fredoka[wdth,wght].ttf` را پیدا کن.
4. آن را در `assets/fonts/fredoka/` کپی کن و نامش را دقیقاً `Fredoka-Variable.ttf` بگذار.
5. اگر داخل ZIP فایل `OFL.txt` بود، آن را هم در همان پوشه نگه دار.

## گام ۲ — دانلود Bungee (فونت نشان PY)

1. صفحه رسمی Bungee را باز کن: https://fonts.google.com/specimen/Bungee
2. **Download family** را بزن و ZIP را Extract کن.
3. فایل `Bungee-Regular.ttf` را در `assets/fonts/bungee/` قرار بده.
4. فایل مجوز `OFL.txt` را هم کنار آن نگه دار.

## گام ۳ — دانلود Vazirmatn (فونت فارسی)

1. مخزن رسمی فونت را باز کن: https://github.com/rastikerdar/vazirmatn
2. از **Code → Download ZIP** یا بخش Releases نسخه رسمی را دریافت کن.
3. در فایل‌ها به مسیر `fonts/webfonts/` برو.
4. فایل متغیر `Vazirmatn[wght].woff2` را پیدا کن.
5. آن را در `assets/fonts/vazirmatn/` کپی کن و نامش را `Vazirmatn-Variable.woff2` بگذار.
6. مجوز SIL Open Font License همراه توزیع فونت را نگه دار.

## گام ۴ — بررسی مسیرها

در پایان باید هر سه فایل دقیقاً در مسیرهای بالا باشند. نام و پسوند فایل‌ها مهم است؛ اگر نام متفاوتی انتخاب کردی، باید همان نام را در `assets/css/fonts-local.css` نیز عوض کنی.

## گام ۵ — تست بارگذاری فونت

1. پروژه را با Live Server اجرا کن.
2. در Chrome کلید F12 را بزن و وارد تب **Network** شو.
3. فیلتر **Font** را انتخاب کن و صفحه را با Ctrl+Shift+R رفرش کن.
4. باید درخواست‌های Fredoka، Bungee و Vazirmatn با وضعیت 200 دیده شوند.
5. اگر 404 دیدی، مسیر یا نام فایل را بررسی کن.

`fonts-local.css` از قبل برای همین سه مسیر تنظیم شده و نیازی به افزودن CDN یا تغییر HTML نیست.

---

# آیکون‌ها (Local SVG Sprite)

آیکون‌های فعلی پروژه از قبل محلی هستند و به Font Awesome، Bootstrap Icons یا CDN وابسته نیستند. فایل اصلی آن‌ها این است:

```text
assets/icons/sprite.svg
```

در HTML نمونه استفاده به این شکل است:

```html
<svg class="ui-icon" aria-hidden="true">
  <use href="assets/icons/sprite.svg#i-github"></use>
</svg>
```

برای افزودن آیکون جدید:

1. فایل SVG تک‌رنگ و مجاز خودت را تهیه کن.
2. محتوای مسیرهای SVG آن را در یک `<symbol>` با شناسه یکتا داخل `assets/icons/sprite.svg` قرار بده.
3. در HTML با `<use href="assets/icons/sprite.svg#ID"></use>` فراخوانی کن.
4. کلاس `ui-icon` را نگه دار تا اندازه، ضخامت و رنگ با `currentColor` از CSS کنترل شود.

نمونه: اگر شناسه `i-linkedin` باشد، مرجع آن `assets/icons/sprite.svg#i-linkedin` است. هیچ فایل فونت آیکون یا CDN لازم نیست.

## مجوزها

Fredoka، Bungee و Vazirmatn بر پایه SIL Open Font License توزیع می‌شوند؛ فایل مجوز هر خانواده را همراه فایل فونت در پروژه نگه دار. منبع و شرایط مجوز را از مخزن رسمی همان خانواده بررسی کن.
