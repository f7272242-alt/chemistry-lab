# تبدیل Chemistry Lab به APK اندروید

این پوشه برای آماده‌سازی نسخه اندروید با Capacitor تنظیم شده است. کدهای اصلی React حفظ شده‌اند.

## پیش‌نیازها در ویندوز
- Node.js نسخه 20 یا بالاتر
- Android Studio نسخه پایدار
- Android SDK نصب‌شده از داخل Android Studio

## ساخت پروژه اندروید
1. ZIP را Extract کن.
2. وارد پوشه `chemistry-lab-main` شو.
3. در همان پوشه، روی نوار آدرس File Explorer کلیک کن، `cmd` بنویس و Enter بزن.
4. این دستورها را به‌ترتیب اجرا کن:

```bash
npm install
npm run build:android
npx cap add android
npx cap sync android
npx cap open android
```

اگر دستور `npx cap add android` گفت پوشه android از قبل وجود دارد، آن را دوباره اجرا نکن و فقط این دو دستور را بزن:

```bash
npx cap sync android
npx cap open android
```

## ساخت APK در Android Studio
1. صبر کن Gradle Sync تمام شود.
2. از منوی **Build** گزینه **Build Bundle(s) / APK(s)** و سپس **Build APK(s)** را انتخاب کن.
3. بعد از پایان ساخت، روی **locate** بزن تا فایل APK را پیدا کنی.
4. فایل APK را به گوشی منتقل و نصب کن. ممکن است اندروید برای نصب فایل خارج از فروشگاه، اجازهٔ نصب از همان برنامهٔ مدیریت فایل را بخواهد.

## نکات مهم
- برای APK نیازی به کلید API هوش مصنوعی یا سرور Node نیست؛ این موارد فقط در صورت استفاده از قابلیت‌های آنلاین لازم‌اند.
- نسخهٔ اندروید از فایل‌های داخل خود APK اجرا می‌شود؛ بنابراین آدرس GitHub Pages برای اجرای خود اپ لازم نیست.
- برای به‌روزرسانی محتوای اپ پس از تغییر کد، دوباره `npm run build:android` و سپس `npx cap sync android` را اجرا کن و APK جدید بساز.
- شناسهٔ برنامه: `com.chemistrylab.app`
- نام نمایشی: `Chemistry Lab`

اگر Android Studio یا SDK نصب نباشد، مرحلهٔ ساخت APK انجام نمی‌شود. نصب آن‌ها از داخل Android Studio لازم است.
