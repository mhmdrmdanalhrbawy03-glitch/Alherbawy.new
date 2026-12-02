مؤسسة الحرباوي — حزمة إصلاح وربط Supabase

1) نوع المشروع
هذا المشروع موقع HTML/CSS/JavaScript ثابت، وليس مشروع Next.js/TypeScript.
الاتصال الحالي يستخدم مكتبة supabase-js v2 من CDN عبر ملفات:
- supabase-config.js
- supabase-client.js

لذلك لم نضف @supabase/ssr أو middleware.ts أو page.tsx أو .env.local؛ هذه تخص تطبيق Next.js ولا تعمل داخل الموقع الثابت. لا تشغّل npm install أو npx skills لهذا المشروع بصورته الحالية.

2) ربط Supabase
تم تحديث supabase-config.js إلى مشروع Supabase الذي أرسلته:
URL: https://vdoiztnlnvznriblzqsd.supabase.co
ويستخدم Publishable Key الذي أرسلته. هذا المفتاح مخصص للواجهة العامة، لكن يجب حماية البيانات بسياسات RLS صحيحة.
لا تضع service_role key في أي ملف منشور.

3) ملفات إصلاح الواجهة
- إصلاح language.js الذي كان يحتوي على بداية تالفة وفواصل أسطر داخل Regex.
- تحديث مراجع الشعار من logo.webp غير الموجود إلى logo.png الموجود بالحزمة.

4) SQL والأمان
أضفنا orders-customer-update-guard.sql لمنع العميل من تعديل بيانات الطلب الحساسة بعد إنشائه، والسماح فقط بتحديث payment_reference وreceipt_path وupdated_at أثناء حالة pending_review.
شغّل ملفات SQL فقط بعد مراجعة مخطط قاعدة البيانات الفعلي. هذا المشروع القديم يفترض وجود جداول مثل orders وprofiles ودالة public.is_admin()؛ لا يمكن ضمان توافقه مع مشروع Supabase جديد وفارغ دون معرفة المخطط الفعلي.

ترتيب التنفيذ المقترح إذا كانت الجداول الأساسية موجودة:
1. customer-accounts-upgrade.sql (لإنشاء public.is_admin() والحقول المطلوبة).
2. customer-account-controls-upgrade.sql.
3. orders-customer-update-guard.sql.
4. راجع سياسات orders وpayment_methods وstorage في Supabase قبل فتح الموقع للجمهور.

تحذير مهم:
supabase-schema.sql وsupabase-upgrades.sql وملفات shop-upgrade*.sql ليست ملفات تأسيس آمنة لمشروع فارغ؛ بعضها يبدأ بـ ALTER TABLE على جداول مفترضة الوجود. لا تشغّلها على قاعدة بيانات إنتاج قبل أخذ Backup ومراجعة الجداول والسياسات الحالية.

5) إعدادات Supabase المطلوبة من لوحة التحكم
- فعّل Email/Password في Authentication إذا كنت تستخدم تسجيل البريد وكلمة المرور.
- اضبط Site URL وRedirect URLs على نطاق الموقع المنشور.
- تأكد من وجود الجداول والحقول التي تستخدمها ملفات JavaScript.
- فعّل RLS على الجداول، وراجع السياسات قبل النشر.
- أنشئ Storage bucket باسم payment-receipts، خاص (Private)، وحدد سياسات الرفع والقراءة حسب user_id.
- أنشئ/راجع وسائل الدفع في payment_methods.

6) الاختبار بعد النشر
اختبر إنشاء حساب وتسجيل الدخول، تحميل المنتجات، تحميل وسائل الدفع، إنشاء طلب، رفع إيصال، عرض طلبات العميل، وتحديث الطلب من لوحة الإدارة.
