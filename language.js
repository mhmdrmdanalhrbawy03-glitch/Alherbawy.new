(()=>{'use strict';
const dict={'الرئيسية':'Home','من نحن':'About us','المنتجات':'Products','تصفح المنتجات':'Browse products','معرض الصور':'Gallery','اتصل بنا':'Contact us','حسابي':'My account','حساب العميل':'Customer account','طلباتي':'My orders','عرض طلباتي':'My orders','سلة التسوق':'Shopping cart','اطلب عرض سعر':'Request a quote','إدارة':'Management','بحث':'Search','ابحث عن منتج':'Search for a product','إضافة للسلة':'Add to cart','أضف إلى السلة':'Add to cart','عرض التفاصيل':'View details','إرسال':'Send','إرسال الطلب':'Submit order','الاسم الكامل':'Full name','رقم الهاتف':'Phone number','البريد الإلكتروني':'Email address','كلمة المرور':'Password','تسجيل الدخول':'Sign in','إنشاء حساب جديد':'Create account','إنشاء الحساب':'Create account','تسجيل الخروج':'Sign out','حفظ البيانات':'Save details','تغيير كلمة المرور':'Change password','تواصل معنا':'Contact us','العنوان':'Address','مواعيد العمل':'Working hours','الأسئلة الشائعة':'Frequently asked questions','السابق':'Previous','التالي':'Next','السعر':'Price','الكمية':'Quantity','الإجمالي':'Total','حالة الطلب':'Order status','تفاصيل الطلب':'Order details','مؤسسة الحرباوي':'Alherbawy Establishment','بإدارة أ/ رمضان الحرباوي':'Managed by Mr. Ramadan Al-Harbawy','قصتنا':'Our Story','تواصل الآن':'Contact Now','المزيد':'Read More','شاهد المنتجات':'View Products'};
const key='alherbawy-language';
let lang=localStorage.getItem(key)||'ar';
const clean=s=>String(s).replace(/[\u200e\u200f\u00a0\u200d\ufeff]/g,' ').replace(/\s+/g,' ').trim();
function apply(){
 document.documentElement.lang=lang;
 document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-lang-toggle]').forEach(x=>x.textContent=lang==='ar'?'English':'العربية');
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>{
  if(!n.parentElement||['SCRIPT','STYLE','NOSCRIPT','IFRAME'].includes(n.parentElement.tagName))return NodeFilter.FILTER_REJECT;
  return NodeFilter.FILTER_ACCEPT;
 }});
 let n;while((n=walker.nextNode())){const v=clean(n.nodeValue);if(v&&dict[v]){if(lang==='en')n.nodeValue=dict[v];else n.nodeValue=v;}}
 document.querySelectorAll('input[placeholder],textarea[placeholder]').forEach(el=>{
  if(lang==='en'&&dict[el.placeholder]){el.dataset.arPlaceholder=el.placeholder;el.placeholder=dict[el.placeholder];}
  else if(lang==='ar'&&el.dataset.arPlaceholder){el.placeholder=el.dataset.arPlaceholder;}
 });
}
function add(){
 if(document.getElementById('languageToggle'))return;
 const b=document.createElement('button');b.id='languageToggle';b.type='button';b.setAttribute('data-lang-toggle','');
 b.textContent=lang==='ar'?'English':'العربية';
 b.style.cssText='position:fixed;top:12px;left:12px;z-index:99999;background:#171717;color:#f4d477;border:1px solid #c9a33a;border-radius:30px;padding:8px 15px;font-size:12px;font-weight:bold;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.2)';
 b.addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';localStorage.setItem(key,lang);location.reload();});
 document.body.appendChild(b);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{add();apply();});else{add();apply();}
})();
