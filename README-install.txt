AutoMine — إصلاح قابلية التثبيت على Android / Chrome

ارفع جميع الملفات التالية إلى جذر مستودع GitHub Pages نفسه (داخل مجلد Carhelp):
- index.html (استبدل الملف الحالي)
- manifest.webmanifest
- sw.js
- icon-192.png
- icon-512.png
- automine-original-mark.png

مهم: لا ترفع index.html وحده. يجب أن تكون ملفات manifest وsw والأيقونات في المجلد نفسه بجانبه.

بعد النشر انتظر اكتمال GitHub Pages، ثم افتح https://salehjbrr-crypto.github.io/Carhelp/ في Chrome على Galaxy، وأعد تحميل الصفحة. إذا كان Chrome يحتفظ بنسخة قديمة، افتح إعدادات الموقع في Chrome وامسح بيانات الموقع ثم افتحه مجدداً. عند استيفاء شروط Chrome سيظهر خيار تثبيت AutoMine في قائمة Chrome، وسيظهر زر التثبيت داخل الصفحة بعد إرسال Chrome لحدث beforeinstallprompt.

ملاحظة: لا يمكن ضمان ظهور نافذة التثبيت فوراً على كل جهاز؛ Chrome يقرر ذلك بعد فحص manifest وservice worker وسلوك التصفح.
