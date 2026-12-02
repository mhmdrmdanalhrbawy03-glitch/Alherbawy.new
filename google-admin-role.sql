-- امنح صلاحية المدير لحساب موثوق بعد تسجيل دخوله مرة واحدة.
-- استبدل UUID_GOES_HERE بمعرّف المستخدم من Authentication > Users.
-- لا تشغّل هذا الأمر قبل التأكد من هوية الحساب.

update public.profiles
set role = 'admin'
where id = 'UUID_GOES_HERE'::uuid;

-- تحقق من النتيجة:
select id, email, role
from public.profiles
where id = 'UUID_GOES_HERE'::uuid;
