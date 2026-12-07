(function(){
'use strict';
const C=window.APP_CONFIG,KEY=C.supabaseAnonKey,URL_=C.supabaseUrl,TZ='Africa/Cairo';
const $app=document.getElementById('app');
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(_){return null}},set(k,v){localStorage.setItem(k,JSON.stringify(v))},del(k){localStorage.removeItem(k)}};
const CO='صناع السعادة';
const LOGO='<img src="mark.png" alt="">';
const NAME='حضور';
const LANG_UI=true;
let LANG=LS.get('att_lang')||'ar';
const LOC=function(){return LANG==='en'?'en-GB':'ar-EG-u-nu-latn'};
/* ---------- time ---------- */
const fT=new Intl.DateTimeFormat('en-US',{timeZone:TZ,hour:'numeric',minute:'2-digit',hour12:true});
const fD=new Intl.DateTimeFormat('en-CA',{timeZone:TZ,year:'numeric',month:'2-digit',day:'2-digit'});
const fDW=new Intl.DateTimeFormat(LOC(),{timeZone:TZ,weekday:'long',day:'numeric',month:'long'});
function tm(iso){if(!iso)return'';return fT.format(new Date(iso)).replace('AM','ص').replace('PM','م')}
function dayOf(iso){return fD.format(new Date(iso))}
function today(){return fD.format(new Date())}
function addDays(d,n){const x=new Date(d+'T12:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)}
const APPV=164;
function fdS(d){try{return new Intl.DateTimeFormat(LOC(),{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(d+'T12:00:00Z'))}catch(_){return d}}
function hmW(h){const t=Math.round((+h||0)*60),H=Math.floor(t/60),M=t%60;return H+' ساعة'+(M?' و'+M+' دقيقة':'')}
const dayWk=new Intl.DateTimeFormat(LOC(),{timeZone:'UTC',weekday:'short'}),dayMo=new Intl.DateTimeFormat(LOC(),{timeZone:'UTC',month:'short'});
function parseDayInput(v){v=String(v||'').trim();if(!v)return null;let y,mo,d,m=v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);if(m){y=+m[1];mo=+m[2];d=+m[3]}else{m=v.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);if(!m)return null;d=+m[1];mo=+m[2];y=+m[3]}if(mo<1||mo>12||d<1||d>31||y<2020||y>2100)return null;const x=new Date(Date.UTC(y,mo-1,d));if(x.getUTCMonth()!==mo-1||x.getUTCDate()!==d)return null;return y+'-'+String(mo).padStart(2,'0')+'-'+String(d).padStart(2,'0')}
function dateErr(el,df,dt){const fv=df.value.trim(),tv=dt.value.trim();if(!fv||!tv){el.textContent='اكتب التاريخين بالصيغة يوم/شهر/سنة، مثال 1/11/2026';return null}const f=parseDayInput(fv),t=parseDayInput(tv);if(!f||!t){el.textContent='التاريخ مش مفهوم. اكتبه يوم/شهر/سنة مثل 1/11/2026 أو 2026-11-01';return null}el.textContent='';return[f,t]}
/* ---------- api ---------- */
const EN={"الرئيسية":"Home",
"الملخص":"Summary",
"الموظفون":"Employees",
"الموظفين":"Employees",
"الإعدادات":"Settings",
"صناع السعادة":"Sanaa Al-Saada",
"الحساب":"Account",
"مسجّل الدخول كـ":"Signed in as",
"تسجيل الخروج":"Sign out",
"المظهر":"Appearance",
"فاتح":"Light",
"غامق":"Dark",
"تلقائي":"Auto",
"التطبيق":"App",
"تثبيت التطبيق على التليفون":"Install app on phone",
"مثبّت بالفعل ✓":"Already installed ✓",
"اللغة":"Language",
"عربي":"Arabic",
"مرحبا":"Welcome",
"رئيس مجلس الإدارة":"Chairman",
"مدير منطقة":"Area manager",
"مدير فرع":"Branch manager",
"مدير الفروع":"Branches manager",
"محاسب":"Accountant",
"إدارة الكاميرات":"Cameras admin",
"مالك":"Owner",
"طلبات الإجازة":"Leave requests",
"مفيش طلبات جديدة":"No new requests",
"حاضرون الآن":"Present now",
"متأخرون":"Late",
"لم يسجل بعد":"Not checked in",
"في إجازة":"On leave",
"فتح شاشة تسجيل الحضور":"Open check-in screen",
"الفروع":"Branches",
"قوة الفرع":"Staff",
"الآن":"Now",
"اليوم":"Today",
"الفرع":"Branch",
"الموظف":"Employee",
"كل الفروع":"All branches",
"كل الموظفين":"All employees",
"اختر الفرع":"Select branch",
"اختر":"Select",
"إغلاق":"Close",
"إضافة فرع":"Add branch",
"اسم الفرع":"Branch name",
"إضافة":"Add",
"إلغاء":"Cancel",
"إعادة تسمية":"Rename",
"حذف":"Delete",
"حذف الفرع":"Delete branch",
"حفظ":"Save",
"حفظ الاسم":"Save name",
"مناطق مديري المناطق":"Area managers",
"فرع":"branches",
"نقل فرع لمنطقة تانية":"Move branch to another area",
"تبديل فرعين":"Swap two branches",
"نقل الفرع":"Move branch",
"الفرع الأول":"First branch",
"الفرع التاني":"Second branch",
"الفرع الجديد":"New branch",
"الفرع الأساسي":"Home branch",
"الوظيفة":"Job",
"اختر الوظيفة":"Select job",
"أخرى":"Other",
"ساعات العمل المطلوبة يوميًا":"Required hours per day",
"ساعة":"h",
"اسم الموظف":"Employee name",
"رقم التليفون":"Phone number",
"كود الموظف":"Employee code",
"موظف جديد":"New employee",
"إضافة عدة أسماء":"Add multiple names",
"عرض فقط":"View only",
"لا يوجد موظفون في هذا الفرع بعد.":"No employees in this branch yet.",
"تقرير شهري":"Monthly report",
"الشهر":"Month",
"تحميل Excel":"Download Excel",
"تحميل PDF":"Download PDF",
"تصدير Excel":"Export Excel",
"من":"From",
"إلى":"To",
"٧ أيام":"7 days",
"هذا الشهر":"This month",
"الشهر الماضي":"Last month",
"ملخص الساعات":"Hours summary",
"ميعاد الحضور":"Check-in time",
"سماح (دقيقة)":"Grace (min)",
"ملخص الحضور الشهري":"Monthly attendance summary",
"نقل لفرع آخر":"Move to another branch",
"حذف الموظف نهائيا":"Delete employee permanently",
"إيقاف الموظف (ترك العمل)":"Deactivate employee",
"إعادة تفعيل":"Reactivate",
"حضور":"In",
"انصراف":"Out",
"حضر":"In",
"انصرف":"Out",
"سجل الفرع":"Branch log",
"التسجيل":"Check in",
"دخول المدير":"Manager login",
"خروج":"Exit",
"اختار اسمك علشان تسجل":"Pick your name to check in",
"تم":"Done",
"جاري التحميل…":"Loading…",
"تعذر التحميل":"Could not load",
"تعذر الحفظ":"Could not save",
"تعذر الحذف":"Could not delete",
"تعذر النقل":"Could not move",
"تم الحفظ":"Saved",
"تم الحذف":"Deleted",
"تم النقل":"Moved",
"تمت الإضافة":"Added",
"تم تغيير الاسم":"Name changed",
"تم حذف الفرع":"Branch deleted",
"متأكد إنك عايز تخرج؟":"Are you sure you want to sign out?",
"جاري التجهيز...":"Preparing...",
"من الثلاثاء، 1 ديسمبر لحد النهارده":"from Tuesday 1 December until today",
"الفترة":"Period",
"اختر الشهر":"Select month",
"اختر المدير":"Select manager",
"الوقت":"Time",
"اختر الوقت":"Select time",
"الوقت الصحيح":"Correct time",
"حفظ التعديل":"Save change",
"إضافة تسجيل يدوي":"Add a manual record",
"لا توجد تسجيلات":"No records",
"ميعاد الحضور":"Check-in time",
"حضور الآن":"Check in",
"انصراف الآن":"Check out",
"سيلز":"Sales",
"سيلز أول":"Senior sales",
"سيلز تاني":"Junior sales",
"محاسب":"Accountant",
"كاشير":"Cashier",
"مدير فرع":"Branch manager",
"حضر":"Present",
"يوم":"days",
"ساعة":"hours",
"دقيقة":"minutes",
"من":"of",
"إلى":"to",
"إجازة":"leave",
"غياب":"absence",
"تأخير":"late",
"مطلوب":"required",
"قوة الشركة":"Company headcount","قوة الفرع":"Branch strength","قوة المنطقة":"Area headcount","قوة":"Strength",
"قوة المنطقة":"Area headcount",
"قوة الفرع":"Branch headcount",
"إجمالي الموظفين المسجلين":"Total registered employees",
"إجمالي موظفي فروع منطقتك":"Total employees in your area branches",
"إجمالي موظفي فرعك":"Total employees in your branch",
"حاضرون الآن":"In now",
"متأخرون":"Late",
"لم يسجل بعد":"Not checked in",
"في إجازة":"On leave",
"الفروع":"Branches",
"الرئيسية":"Home",
"الملخص":"Summary",
"الموظفين":"Employees",
"الموظفون":"Staff",
"الإعدادات":"Settings",
"التسجيل":"Check-in",
"سجل الفرع":"Branch log",
"خروج":"Sign out",
"رجوع":"Back",
"إغلاق":"Close",
"حفظ":"Save",
"حذف":"Delete",
"تأكيد":"Confirm",
"إلغاء":"Cancel",
"الاسم":"Name",
"الإيميل":"Email",
"البريد الإلكتروني":"Email",
"كلمة المرور":"Password",
"دخول":"Sign in",
"دخول المدير":"Manager sign-in",
"اسم الفرع":"Branch name",
"إضافة فرع":"Add branch",
"إعادة تسمية":"Rename",
"إعادة تسمية الفرع":"Rename branch",
"الاسم الجديد":"New name",
"حفظ الاسم":"Save name",
"حذف الفرع":"Delete branch",
"تعذر الإضافة":"Could not add",
"تعذر الحفظ":"Could not save",
"تعذر الحذف":"Could not delete",
"تمت إضافة الفرع":"Branch added",
"تغيير اسم الفرع من":"Change branch name from",
"إضافة موظف":"Add employee",
"تعديل بيانات الموظف":"Edit employee details",
"بيانات الموظف":"Employee details",
"اكتب الاسم":"Enter the name",
"اكتب اسم الفرع":"Enter the branch name",
"اكتب الوظيفة":"Enter the job",
"اكتب إيميل صحيح":"Enter a valid email",
"الوظيفة":"Job",
"الفرع":"Branch",
"الفرع الثاني":"Second branch",
"الصلاحية":"Role",
"الحالة":"Status",
"الحضور":"Check-in",
"الانصراف":"Check-out",
"حضور اليوم":"Checked in today",
"انصراف اليوم":"Checked out today",
"لم يسجل اليوم":"Not checked in today",
"لم يسجل اليوم بعد":"Not checked in yet today",
"لم يسجلوا":"Not checked in",
"لم يسجلوا اليوم":"Not checked in today",
"انصرفوا":"Checked out",
"سجلوا":"Checked in",
"موظف":"employee",
"موظفين":"employees",
"موظف من فرع":"Employee from branch",
"موظف من فرع آخر":"Employee from another branch",
"موظف من فرع آخر؟ اضغط هنا":"Employee from another branch? Tap here",
"عدد الموظفين":"Number of employees",
"ساعات العمل":"Work hours",
"ساعات الشغل":"Work hours",
"الساعات":"Hours",
"الساعات المطلوبة":"Required hours",
"إجمالي الساعات":"Total hours",
"المطلوب":"Required",
"المطلوب اليومي":"Daily required",
"المطلوب يوميًا":"Daily required",
"الفرق":"Difference",
"الفرق (زيادة/نقص)":"Difference (over/under)",
"زيادة عن التارجت":"Over target",
"عجز عن التارجت":"Under target",
"زيادة عن المطلوب":"Over required",
"نقص عن المطلوب":"Under required",
"التارجت الشهري":"Monthly target",
"التارجت":"Target",
"الحضور الفعلي":"Actual attendance",
"الفعلي":"Actual",
"زيادة":"Over",
"عجز":"Under",
"ناقص":"Missing",
"أيام العمل":"Work days",
"أيام الحضور":"Days attended",
"أيام إجازة":"Leave days",
"أيام غياب":"Absence days",
"أيام التأخير":"Late days",
"دقائق التأخير":"Late minutes",
"أيام كاملة":"Full days",
"أيام الشهر":"Days in month",
"أيام عمل مسجلة":"Recorded work days",
"التاريخ":"Date",
"ملاحظات":"Notes",
"الإجمالي":"Total",
"غياب":"Absence",
"غياب:":"Absence:",
"إجازة":"Leave",
"إجازة معتمدة":"Approved leave",
"بدون تسجيل":"No record",
"بدون حضور":"No check-in",
"بدون وظيفة":"No job",
"يوم حضور":"Day present",
"يوم تسجيل ناقص":"Incomplete day",
"يوم ناقص (مش داخل في الحساب)":"Missing day (not counted)",
"ناقص انصراف":"Missing check-out",
"تأخير":"Late",
"تأخير (دقيقة)":"Late (minutes)",
"معدل":"Average",
"مخصص":"Custom",
"يوم":"day",
"ساعة":"hour",
"دقيقة":"minute",
"ساعات":"hours",
"ساعة:دقيقة":"h:mm",
"تقرير شهري":"Monthly report",
"تقرير الحضور الشهري":"Monthly attendance report",
"الشهر":"Month",
"الشهر الماضي":"Last month",
"هذا الشهر":"This month",
"تحميل Excel":"Download Excel",
"تحميل PDF":"Download PDF",
"تصدير Excel":"Export Excel",
"تصدير":"Export",
"طباعة /":"Print /",
"تحميل":"Download",
"ملخص الساعات":"Hours summary",
"ملخصي الشهري":"My monthly summary",
"شيت لكل موظف":"A sheet per employee",
"ملف واحد فيه ملخص":"One file with a summary",
"اختر الشهر الأول":"Select the first month",
"من":"From",
"إلى":"To",
"لـ":"to",
"في":"in",
"فيه":"has",
"أو":"or",
"أمس":"Yesterday",
"الأحد":"Sunday",
"الاثنين":"Monday",
"الثلاثاء":"Tuesday",
"الأربعاء":"Wednesday",
"الخميس":"Thursday",
"الجمعة":"Friday",
"السبت":"Saturday",
"يناير":"January",
"فبراير":"February",
"مارس":"March",
"أبريل":"April",
"مايو":"May",
"يونيو":"June",
"يوليو":"July",
"أغسطس":"August",
"سبتمبر":"September",
"أكتوبر":"October",
"نوفمبر":"November",
"ديسمبر":"December",
"اليوم":"Today",
"آخر استخدام":"Last used",
"آخر ٧ أيام":"Last 7 days",
"٧ أيام":"7 days",
"لحد النهارده":"Until today",
"من تليفون فرع":"From a branch phone",
"من فرع":"From branch",
"سجل اليوم":"Today's log",
"تسجيلات اليوم":"Today's records",
"لا توجد تسجيلات في هذه الفترة":"No records in this period",
"لا توجد تسجيلات":"No records",
"مفيش تسجيلات في الشهر ده":"No records this month",
"مفيش تسجيل":"No record",
"لا توجد بيانات":"No data",
"لا توجد نتائج":"No results",
"مفيش نتائج":"No results",
"لا يوجد اتصال بالإنترنت":"No internet connection",
"لا يوجد اتصال":"No connection",
"إعادة المحاولة":"Try again",
"جاري التحميل":"Loading",
"جارٍ التحميل":"Loading",
"جاري التجهيز":"Preparing",
"جاري الحفظ":"Saving",
"جاري التسجيل":"Recording",
"جاري تشغيل الكاميرا":"Starting camera",
"تعذر تحميل البيانات":"Could not load data",
"تعذر التحميل. تأكد من الاتصال بالإنترنت":"Could not load. Check your connection",
"تعذر الدخول، تأكد من الاتصال":"Could not sign in, check your connection",
"البريد أو كلمة المرور غير صحيحة":"Wrong email or password",
"هذا الحساب غير مصرح له بدخول المدير":"This account is not allowed into manager screens",
"تعذر تحميل بيانات الفرع، حاول مرة أخرى":"Could not load the branch data, try again",
"طلب إجازة":"Leave request",
"يوم الإجازة":"Leave day",
"إرسال الطلب":"Send request",
"تم إرسال الطلب":"Request sent",
"طلباتك":"Your requests",
"بانتظار الموافقة":"Pending approval",
"تمت الموافقة":"Approved",
"تم الرفض":"Rejected",
"موافقة":"Approve",
"رفض":"Reject",
"الطلبات السابقة":"Previous requests",
"طلبات إجازة جديدة":"New leave requests",
"حسابك مش مصرح له بالموافقة":"Your account is not allowed to approve",
"اتسجلت موافقتك، بانتظار الموافقة التانية":"Your approval is recorded, waiting for the second approval",
"الإشعارات":"Notifications",
"غير مقروءة":"unread",
"لا توجد إشعارات اليوم":"No notifications today",
"الوضع الليلي":"Dark mode",
"تثبيت التطبيق":"Install app",
"تثبيت":"Install",
"ثبّت التطبيق على التليفون":"Install the app on the phone",
"التطبيق مثبّت بالفعل":"App already installed",
"مثبّت بالفعل":"Already installed",
"الإصدار":"Version",
"التطبيق":"App",
"المظهر":"Appearance",
"فاتح":"Light",
"غامق":"Dark",
"تلقائي":"Auto",
"اللغة":"Language",
"عربي":"Arabic",
"الحساب":"Account",
"تسجيل الخروج":"Sign out",
"مسجّل الدخول كـ":"Signed in as",
"أنت":"you",
"ده حسابك. مينفعش تغيّر صلاحيتك أو تمسح نفسك":"This is your account. You cannot change your own role or delete yourself",
"غيّر الصلاحية أو امسح المستخدم":"Change the role or delete the user",
"حذف المستخدم":"Delete user",
"إضافة مستخدم":"Add user",
"مستخدم جديد":"New user",
"المستخدمون والصلاحيات":"Users and permissions",
"اكتب الإيميل واختار الصلاحية":"Enter the email and pick the role",
"اعمل حساب للإيميل ده":"Create an account for this email",
"الإيميل موجود بالفعل أو تعذر الحفظ":"The email already exists or the save failed",
"مدير المنطقة":"Area manager",
"مدير فروع":"Branches manager",
"مديرو المناطق":"Area managers",
"فروع مدير المنطقة":"The area manager's branches",
"تبديل":"Swap",
"تبديل فرعين بين مديرين":"Swap two branches between managers",
"تم التبديل":"Swapped",
"تعذر التبديل":"Could not swap",
"نقل":"Move",
"نقل فرع إلى منطقة أخرى":"Move a branch to another area",
"تم نقل الفرع":"Branch moved",
"سجل النقل":"Move log",
"اختر فرعين مختلفين":"Pick two different branches",
"الفرعان يتبادلان مديرَي المنطقة":"The two branches swap their area managers",
"اختار فرع واحد على الأقل لمدير المنطقة":"Pick at least one branch for the area manager",
"الطلب ده مش من فروعك":"This request is not from your branches",
"التعديلات":"Edits",
"تعديل التسجيلات":"Edit records",
"تعديل وقت":"Edit time",
"حفظ التعديل":"Save change",
"تم حفظ التعديل":"Change saved",
"إضافة تسجيل يدوي":"Add a manual record",
"ميعاد الحضور":"Check-in time",
"ميعاد الانصراف":"Check-out time",
"حضور الآن":"Check in now",
"انصراف الآن":"Check out now",
"اختر الوقت":"Select time",
"الوقت الصحيح":"Correct time",
"اكتب الوقت صح":"Enter a valid time",
"اضغط هنا لتحديد الوقت":"Tap here to set the time",
"اضغط على المربع الأزرق واختار الساعة":"Tap the blue box and pick the hour",
"اضغط على يوم بدون تسجيل لتحويله غياب أو إجازة":"Tap a day with no record to mark it absence or leave",
"اليوم ده متسجل له إجازة أو غياب":"This day is already marked leave or absence",
"التاريخ اتغير، بحدّث البيانات الأول":"The date changed, refreshing the data first",
"التاريخ مش مفهوم. اكتبه يوم/شهر/سنة مثل 1/11/2026 أو 2026-11-01":"Unclear date. Use day/month/year like 1/11/2026 or 2026-11-01",
"اكتب التاريخين بالصيغة يوم/شهر/سنة، مثال 1/11/2026":"Enter both dates as day/month/year, e.g. 1/11/2026",
"اختار يوم من النهارده لحد ٦٠ يوم":"Pick a day from today up to 60 days",
"ابحث باسم الموظف":"Search by employee name",
"اكتب رقم الموظف أو الاسم":"Type the employee number or name",
"ابحث":"Search",
"اختار اسمك علشان تسجل":"Pick your name to check in",
"اختار اسمك علشان تسجل انصرافك":"Pick your name to check out",
"تم تسجيل":"Recorded",
"تم تسجيل الانصراف":"Check-out recorded",
"تم تسجيل الحضور":"Check-in recorded",
"لا يوجد حاضرون الآن يحتاجون تسجيل انصراف":"Nobody is checked in right now",
"لم يسجل ولا مرة":"Never checked in",
"متوقف":"Stopped",
"موقوف":"Suspended",
"إيقاف":"Stop",
"له سجل حضور مسجل. استخدم إيقاف الموظف علشان تفضل تقاريره":"Has attendance history. Use suspend to keep the reports",
"موظف. لو حذفته الموظفين هيفضلوا بدون فرع. متأكد؟":"employees. If you delete it they will be left without a branch. Are you sure?",
"حذف هذا التسجيل؟ لا يمكن التراجع":"Delete this record? This cannot be undone",
"نهائيا؟ لا يمكن التراجع عن الحذف":"permanently? This cannot be undone",
"هيختفي من شاشة الفرع وتفضل كل تسجيلاته في التقارير":"will disappear from the branch screen and all their records stay in the reports",
"مش هيقدر يدخل تاني":"cannot sign in again",
"قفل":"Lock",
"فك الربط":"Unlink",
"فك ربط التليفون":"Unlink the phone",
"تم فك الربط":"Unlinked",
"تعذر فك الربط":"Could not unlink",
"ربط تليفون الفرع":"Link the branch phone",
"ربط التليفون بالفرع":"Link the phone to the branch",
"تليفونات فروعك المربوطة":"Your branches' linked phones",
"تليفون":"Phone",
"جهاز":"Device",
"سجّل من فرع":"Registered from branch",
"فرع التسجيل":"Registering branch",
"فرع واحد":"One branch",
"فرعان":"Two branches",
"فرعًا":"branches",
"فروع":"branches",
"على رأس العمل":"On duty",
"على الآيفون التثبيت بيشغل من متصفح":"On iPhone install works from the browser",
"ابعت تذكير لشاشة الفرع":"Send a reminder to the branch screen",
"اتبعت الساعة":"The hour was recorded",
"اتبعت لشاشة الفرع":"Sent to the branch screen",
"مطلوب منك تسجل حضورك:":"You need to check in:",
"تسجيل محفوظ على التليفون في انتظار الرفع":"Record saved on the phone, waiting to upload",
"اتحفظ على التليفون وهيتبعت لما النت يرجع":"Saved on the phone, it will be sent when the internet returns",
"لا يوجد اتصال بالنت. التسجيل شغال وهيترفع لما النت يرجع":"No internet. Recording still works and will upload later",
"تسجيل تعذر رفعه، بلّغ المدير":"A record failed to upload, tell the manager",
"تعذر حفظ التسجيل على التليفون. حاول مرة أخرى":"Could not save the record on the phone. Try again",
"تعذر التسجيل، حدّث الصفحة وحاول مرة أخرى":"Could not record, refresh the page and try again",
"تم تسجيل نفس العملية قبل أقل من دقيقة":"The same action was recorded less than a minute ago",
"تمت إضافة":"Added",
"اتضاف":"Added",
"اتضاف موظف واحد":"One employee added",
"مفيش أسماء جديدة تتضاف. كل الأسماء موجودة في الفرع بالفعل":"No new names to add. All of them are already in the branch",
"مفيش أسماء اتضافت. صحّح اللي فوق وجرّب تاني":"No names added. Fix the rows above and try again",
"اكتب اسم واحد على الأقل":"Enter at least one name",
"اكتب الأسماء هنا، كل اسم في سطر":"Enter the names here, one per line",
"اكتب أو الصق الأسماء":"Type or paste the names",
"كل اسم في سطر":"One name per line",
"اضغط":"Tap",
"اضغط هنا":"Tap here",
"فوق على اليمين":"Top right",
"فوق في المتصفح":"At the top of the browser",
"في أسفل الشاشة":"At the bottom of the screen",
"وبعدها اتبع الخطوات":"then follow the steps",
"١) اضغط زرار المشاركة":"1) Tap the share button",
"١) اضغط على النقط التلاتة":"1) Tap the three dots",
"٢) اختار":"2) Choose",
"٢) انزل واختار":"2) Scroll down and choose",
"٣) اضغط":"3) Tap",
"إضافة إلى الشاشة الرئيسية":"Add to home screen",
"سيتولد تلقائيًا إن تركته فاضي":"Generated automatically if left empty",
"كود":"Code",
"الكود مطلوب":"Code is required",
"الكود لازم يكون مختلف لكل موظف":"The code must be different for each employee",
"الكود مستخدم لموظف آخر":"The code is used by another employee",
"الاسم أطول من 40 حرف (":"Name is longer than 40 characters (",
"موجود بالفعل في الفرع (":"already in the branch (",
"تعذرت الإضافة (":"Could not add (",
"اختر":"Choose",
"اختيار":"Choose",
"تمام":"OK",
"تم، شفت الرسالة":"Done, I saw the message",
"بس. انسخ رابط الصفحة وافتحه في":"only. Copy the page link and open it in",
"بيانات قليلة":"Sparse data",
"مفيش فرع مربوط بحسابك":"No branch is linked to your account",
"مفيش موظفين في الفرع":"No employees in the branch",
"لا يوجد موظفون في هذا الفرع بعد":"No employees in this branch yet",
"عرض فقط":"View only",
"مرحبا":"Welcome"};
function applyLang(){try{document.documentElement.lang=(LANG==='en'?'en':'ar');document.documentElement.dir=(LANG==='en'?'ltr':'rtl');if(LANG==='en')document.documentElement.classList.add('en')}catch(_){}}
function trText(t){if(LANG!=='en'||!t)return t;const k=String(t).trim();if(!k)return t;const v=EN[k];if(v)return String(t).replace(k,v);let out=String(t).split(/(\s+)/).map(function(x){const w=x.trim();if(!w)return x;const e=EN[w];if(e)return x.replace(w,e);return x}).join('');for(const kk in EN){if(kk.length>=4&&out.indexOf(kk)>-1)out=out.split(kk).join(EN[kk])}return out}
function translateDOM(root){if(LANG!=='en'||!root)return;try{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);const ns=[];while(w.nextNode())ns.push(w.currentNode);for(let i=0;i<ns.length;i++){const n=ns[i];const p=n.parentNode;if(!p)continue;const tag=p.nodeName;if(tag==='SCRIPT'||tag==='STYLE')continue;const v=trText(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v}root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(function(el){['placeholder','title','aria-label'].forEach(function(a){const v=el.getAttribute(a);if(v){const nv=trText(v);if(nv!==v)el.setAttribute(a,nv)}})})}catch(_){}}
function watchLang(){if(LANG!=='en')return;try{const mo=new MutationObserver(function(){translateDOM(document.body)});mo.observe(document.body,{childList:true,subtree:true});translateDOM(document.body)}catch(_){}}
applyLang();
let AUTH=LS.get('att_auth');
async function api(path,opt){opt=opt||{};const h={apikey:KEY,'Content-Type':'application/json'};
 if(opt.auth&&AUTH&&AUTH.access_token){await ensureTok();h.Authorization='Bearer '+AUTH.access_token}
 if(opt.prefer)h.Prefer=opt.prefer;
 const r=await fetch(URL_+path,{method:opt.method||'GET',headers:h,body:opt.body?JSON.stringify(opt.body):undefined});
 const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch(_){}
 if(!r.ok){const e=new Error((j&&(j.message||j.msg||j.error_description))||('HTTP '+r.status));e.status=r.status;throw e}
 return j}
const rpc=(n,b,auth)=>api('/rest/v1/rpc/'+n,{method:'POST',body:b||{},auth});
async function ensureTok(){if(AUTH&&AUTH.exp&&Date.now()>AUTH.exp&&AUTH.refresh_token){try{const j=await api('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token:AUTH.refresh_token}});saveAuth(j)}catch(e){AUTH=null;LS.del('att_auth');throw e}}}
function saveAuth(j){AUTH={access_token:j.access_token,refresh_token:j.refresh_token,email:(j.user&&j.user.email)||(AUTH&&AUTH.email)||'',exp:Date.now()+((j.expires_in||3600)-90)*1000};LS.set('att_auth',AUTH)}
/* ---------- ui helpers ---------- */
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2800)}
let _lk=0,_sy=0,_pg=[],_skipPop=0;
function lockScroll(){if(_lk++)return;_sy=window.scrollY||document.documentElement.scrollTop||0;const b=document.body,h=document.documentElement;
 b.style.position='fixed';b.style.top=(-_sy)+'px';b.style.left='0';b.style.right='0';b.style.width='100%';b.style.overflow='hidden';h.style.overflow='hidden';
 _pg=[].slice.call(document.querySelectorAll('.pgx')).map(el=>({el:el,y:el.scrollTop}));_pg.forEach(o=>{o.el.style.overflow='hidden'})}
function unlockScroll(force){if(_lk>0)_lk--;if(_lk&&!force)return;_lk=0;const b=document.body,h=document.documentElement;
 b.style.position='';b.style.top='';b.style.left='';b.style.right='';b.style.width='';b.style.overflow='';h.style.overflow='';
 _pg.forEach(o=>{o.el.style.overflow='';o.el.scrollTop=o.y});_pg=[];window.scrollTo(0,_sy)}
function sheet(html,onMount){const bg=document.createElement('div');bg.className='sheet-bg';bg.innerHTML='<button class="sx" aria-label="إغلاق">×</button><div class="sheet">'+html+'</div>';
 bg.addEventListener('click',e=>{if(e.target===bg)close()});document.body.appendChild(bg);lockScroll();
 const _sx=bg.querySelector('.sx');if(_sx)_sx.onclick=function(){close()};
 try{history.pushState({sh:1},'')}catch(_){}
 function close(noHist){unlockScroll();bg.remove();if(!noHist&&history.state&&history.state.sh){_skipPop++;try{history.back()}catch(_){}}}
 bg.close=close;if(onMount)onMount(bg,close);return bg}
function confirmBox(msg,okTxt){return new Promise(res=>{sheet('<h3>تأكيد</h3><div class="sub">'+esc(msg)+'</div><button class="btn rd" id="cy">'+esc(okTxt||'تأكيد')+'</button><div style="height:10px"></div><button class="btn gh" id="cn">إلغاء</button>',(bg,close)=>{bg.querySelector('#cy').onclick=()=>{close();res(true)};bg.querySelector('#cn').onclick=()=>{close();res(false)}})})}
const initial=n=>(String(n).trim()[0]||'؟');

/* ---- install (add to home screen) ---- */
let DEFER=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();DEFER=e;addInstallBanner()});window.addEventListener('appinstalled',()=>{DEFER=null;const b=document.getElementById('ib');if(b)b.remove()});
const isStandalone=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const IC_SHARE='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#0E7A52" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle"><path d="M12 15V3M8 7l4-4 4 4M6 11H5a1 1 0 00-1 1v8a1 1 0 001 1h14a1 1 0 001-1v-8a1 1 0 00-1-1h-1"/></svg>';
async function doInstall(){
 if(isStandalone()){toast('التطبيق مثبّت بالفعل');return}
 if(DEFER){const d=DEFER;DEFER=null;try{d.prompt();await d.userChoice}catch(_){}const b=document.getElementById('ib');if(b)b.remove();return}
 const ios=isIOS(),safari=/Safari/.test(navigator.userAgent)&&!/CriOS|FxiOS|EdgiOS|OPiOS/.test(navigator.userAgent);
 let steps;
 if(ios&&!safari)steps='<div class="info" style="padding:14px;line-height:1.9">على الآيفون التثبيت بيشتغل من متصفح <b>Safari</b> بس. انسخ رابط الصفحة وافتحه في Safari وبعدها اتبع الخطوات.</div>';
 else if(ios)steps='<div class="grp"><div class="gr" style="cursor:default;line-height:1.8">١) اضغط زرار المشاركة '+IC_SHARE+' في أسفل الشاشة</div><div class="gr" style="cursor:default;line-height:1.8">٢) انزل واختار <b>"إضافة إلى الشاشة الرئيسية"</b> (Add to Home Screen)</div><div class="gr" style="cursor:default;line-height:1.8">٣) اضغط <b>"إضافة"</b> (Add) فوق على اليمين</div></div>';
 else steps='<div class="grp"><div class="gr" style="cursor:default;line-height:1.8">١) اضغط على النقط التلاتة <b>⋮</b> فوق في المتصفح</div><div class="gr" style="cursor:default;line-height:1.8">٢) اختار <b>"تثبيت التطبيق"</b> أو <b>"إضافة إلى الشاشة الرئيسية"</b></div><div class="gr" style="cursor:default;line-height:1.8">٣) اضغط <b>"تثبيت"</b></div></div>';
 sheet('<div class="bigav" style="background:none"><img src="icon-v14-192.png" style="width:76px;height:76px;border-radius:19px"></div><h3>تثبيت التطبيق على التليفون</h3>'+steps+'<button class="btn gh" id="ok" style="margin-top:12px">تمام</button>',(bg,c)=>bg.querySelector('#ok').onclick=c)}
function addInstallBanner(){if(isStandalone()||LS.get('att_inst_x')||document.getElementById('ib'))return;const w=document.querySelector('.wrap');if(!w||document.querySelector('.hero'))return;
 const d=document.createElement('div');d.id='ib';d.className='info';d.style.cssText='padding:12px 14px;display:flex;gap:12px;align-items:center;margin-bottom:12px';
 d.innerHTML='<img src="icon-v14-192.png" style="width:44px;height:44px;border-radius:11px;flex:none"><div style="flex:1;font-size:14px;line-height:1.5"><b>ثبّت التطبيق على التليفون</b></div><button class="btn sm" id="ibb">تثبيت</button><button class="ico" id="ibx" aria-label="إغلاق" style="font-size:13px">✕</button>';
 w.insertBefore(d,w.firstChild);d.querySelector('#ibb').onclick=doInstall;d.querySelector('#ibx').onclick=()=>{LS.set('att_inst_x',1);d.remove()}}
/* ---- branch device binding (v99) ---- */
const newDevTok=()=>{try{return crypto.randomUUID()}catch(_){return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==='x'?r:(r&3|8)).toString(16)})}};
const devLabel=()=>{const ua=navigator.userAgent||'';const p=ua.match(/Android|iPhone|iPad|Windows|Macintosh|Linux/);const b=ua.match(/(Edg|OPR|Chrome|Firefox|Safari)\//);return((p?p[0]:'جهاز')+(b?' · '+b[1]:'')).slice(0,80)};
function devClear(){LS.del('att_code');LS.del('att_branch');LS.del('att_oc');LS.del('att_dev');K.code=null;K.branch=null}
let _bindP=null;
async function devBind(){if(!K.code)return;if(_bindP)return _bindP;const code=K.code;_bindP=(async()=>{const t=newDevTok();try{const r=await rpc('att_dev_bind',{p_code:code,p_token:t,p_label:devLabel()});if(r&&r.ok)LS.set('att_dev',{code:code,token:t})}catch(_){}})();try{return await _bindP}finally{_bindP=null}}
let _devAt=0;
async function devCheck(){if(!K.code)return true;const d=LS.get('att_dev');
 if(!d||d.code!==K.code){await devBind();_devAt=Date.now();return true}
 if(Date.now()-_devAt<60000)return true;_devAt=Date.now();
 try{const r=await rpc('att_dev_check',{p_code:K.code,p_token:d.token});
  if(r&&r.ok)return true;
  if(r&&r.err==='revoked'){devClear();return false}
  if(r&&r.err==='unknown'){await devBind();return true}
  return true}catch(_){return true}}
/* ======================= KIOSK ======================= */
let K={tab:'home',code:LS.get('att_code'),branch:LS.get('att_branch'),emps:[],base:[],q:'',busy:false,off:+LS.get('att_off')||0};
let clockT=null;
const IC_GEAR='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>';

/* ---- offline-first outbox (v15) ---- */
const OB={db:null,open(){if(this.p)return this.p;this.p=new Promise((res,rej)=>{try{const q=indexedDB.open('att-outbox',1);q.onupgradeneeded=()=>q.result.createObjectStore('q',{keyPath:'cid'});q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}catch(e){rej(e)}});return this.p},
 async tx(m,f){const db=await this.open();return new Promise((res,rej)=>{const t=db.transaction('q',m);const st=t.objectStore('q');const r=f(st);t.oncomplete=()=>res(r&&r.result);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})},
 put(o){return this.tx('readwrite',s=>s.put(o))},del(k){return this.tx('readwrite',s=>s.delete(k))},all(){return this.tx('readonly',s=>s.getAll()).then(a=>a||[])}};
const cairoDay=d=>new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo'}).format(d);
const newCid=()=>crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==='x'?r:(r&3|8)).toString(16)});
let PEND=[],SYNCING=false;
async function loadPend(){try{PEND=await OB.all()}catch(_){}applyPend();updPend()}
function applyPend(){const base=K.base||[];const today=cairoDay(new Date());const pb=K.phb||{};
 K.emps=base.map(e=>{const l=PEND.filter(p=>p.emp===e.id&&p.st!=='f'&&p.type!=='leave'&&cairoDay(new Date(p.at))===today).sort((a,b)=>a.at<b.at?1:-1)[0];const o=l?Object.assign({},e,{last_kind:l.kind,last_at:l.at}):Object.assign({},e);if(pb[e.id])o.photo_b64=pb[e.id];return o})}
function updPend(){const w=document.querySelector('.wrap');if(!w||!document.getElementById('scan'))return;let d=document.getElementById('pd');
 const n=PEND.filter(p=>p.st!=='f').length,f=PEND.filter(p=>p.st==='f').length,off=navigator.onLine===false;
 if(!n&&!f&&!off){if(d)d.remove();return}
 if(!d){d=document.createElement('div');d.id='pd';w.insertBefore(d,w.firstChild)}
 d.style.cssText='border-radius:14px;padding:10px 14px;margin-bottom:10px;font-size:14px;line-height:1.6;display:flex;gap:8px;align-items:center;'+(f?'background:#FBEBE9;color:#C6302A':n?'background:#EDF1F7;color:#3E5C8A':'background:#E6F3EC;color:#0B3B2C');
 d.innerHTML=(f?'⚠ '+f+' تسجيل تعذر رفعه، بلّغ المدير. ':'')+(n?'⏳ '+n+' تسجيل محفوظ على التليفون في انتظار الرفع'+(off?' (لا يوجد اتصال)':''):(off&&!f?'لا يوجد اتصال بالنت. التسجيل شغال وهيترفع لما النت يرجع.':''))}
async function syncItem(it){if(it.lock)return{pending:true};it.lock=1;
 try{
  if(it.type==='leave'){const r=await rpc('att_request_leave',{p_code:it.code,p_employee:it.emp,p_day:it.day});if(r&&r.ok){try{await OB.del(it.cid)}catch(_){}PEND=PEND.filter(p=>p.cid!==it.cid);return{ok:true}}if(r&&r.err==='already'){try{await OB.del(it.cid)}catch(_){}PEND=PEND.filter(p=>p.cid!==it.cid);return{ok:true,dup:true}}return{pending:true}}
  if(it.blob&&!it.phDone){try{const h={apikey:KEY,'Content-Type':'image/jpeg','x-upsert':'false'};const r=await fetch(URL_+'/storage/v1/object/att-photos/'+it.pn,{method:'POST',headers:h,body:it.blob});
    if(r.ok||r.status===400||r.status===409||r.status===413){if(!r.ok&&r.status===413)it.pn=null;it.phDone=true}else throw new Error('ph'+r.status)}catch(e){throw e}}
  const r=await rpc('att_punch_sync',{p_code:it.code,p_employee:it.emp,p_kind:it.kind,p_at:it.at,p_cid:it.cid,p_lat:it.lat,p_lng:it.lng,p_acc:it.acc,p_photo:it.blob?it.pn:null});
  if(r&&r.ok){try{await OB.del(it.cid)}catch(_){}PEND=PEND.filter(p=>p.cid!==it.cid);return{ok:true,dup:!!r.dup,at:r.at||it.at}}
  if(r&&['emp','code','old','bad'].includes(r.error)){it.st='f';it.err=r.error;try{const c=Object.assign({},it);delete c.lock;await OB.put(c)}catch(_){}return{fail:r.error}}
  return{pending:true}}
 catch(e){return{pending:true}}
 finally{it.lock=0}}
async function flushOut(){if(SYNCING)return;SYNCING=true;try{if(navigator.onLine===false)return;await loadPendQuiet();for(const it of PEND.slice().filter(p=>p.st!=='f').sort((a,b)=>a.at<b.at?-1:1)){const r=await syncItem(it);if(r.pending)break}}finally{SYNCING=false;applyPend();updPend();if(document.getElementById('list'))drawList()}}
async function loadPendQuiet(){try{const a=await OB.all();const lk=new Map(PEND.map(p=>[p.cid,p]));PEND=a.map(x=>lk.get(x.cid)||x)}catch(_){}}
async function submitPunch(o){
 const now=Date.now()+(K.off||0);
 const dupL=PEND.find(p=>p.emp===o.id&&p.kind===o.kind&&p.st!=='f'&&Math.abs(new Date(p.at)-now)<60000);if(dupL)return{ok:true,dup:true};
 const it={cid:newCid(),code:K.code,emp:o.id,name:o.name,kind:o.kind,at:new Date(now).toISOString(),lat:null,lng:null,acc:null,blob:o.blob||null,pn:o.blob?rndName(o.prefix):null,st:'p'};
 let saved=true;try{await OB.put(it)}catch(_){saved=false}
 PEND.push(it);applyPend();updPend();
 const r=await Promise.race([syncItem(it),new Promise(res=>setTimeout(()=>res({pending:true}),7000))]);
 if(r.ok){applyPend();updPend();return{ok:true,dup:r.dup,kind:o.kind,name:o.name,at:r.at}}
 if(r.fail){updPend();return{ok:false,error:r.fail}}
 if(!saved&&navigator.onLine===false){PEND=PEND.filter(p=>p.cid!==it.cid);applyPend();updPend();throw new Error('nostore')}
 return{ok:true,pending:true,kind:o.kind,name:o.name,at:it.at}}
if(!window.__attSync){window.__attSync=1;window.addEventListener('online',()=>{updPend();flushOut()});window.addEventListener('offline',updPend);document.addEventListener('visibilitychange',()=>{if(!document.hidden)flushOut()});setInterval(()=>{if(PEND.length)flushOut()},20000);if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}
async function kiosk(fromMgr){
 if(AUTH&&!fromMgr&&ROLE&&ROLE!=='branch'){return manager()}
 if(clockT){clearInterval(clockT);clockT=null}
 if(!K.code){return linkScreen()}
 const pc=LS.get('att_phb');if(pc&&pc.code===K.code)K.phb=pc.m;
 $app.innerHTML='<div class="top">'+(AUTH?'<button id="mkb" class="bk" aria-label="رجوع">›</button>':(K.tab&&K.tab!=='in'?'<button id="bk" class="bk" aria-label="رجوع">›</button>':''))+'<div class="brand"><span class="lg">'+LOGO+'</span><div><div class="co">'+CO+'</div><h1 id="bn">'+esc(K.branch||'')+'</h1></div></div></div><div class="wrap" id="kw">'+(K.tab==='rep'?'<div id="list"><div class="empty">جاري التحميل…</div></div></div>'+KTABS()+'<div hidden>':'')+'<div class="clock"><div><span id="dt"></span><div style="font-size:13px;opacity:.8;margin-top:2px">'+esc(K.tab==='out'?'اختار اسمك علشان تسجل انصرافك':'اختار اسمك علشان تسجل')+'</div></div><b id="clk"></b></div><div class="kq"><input id="kq" type="search" autocomplete="off" placeholder="اكتب رقم الموظف أو الاسم" value="'+esc(K.q||'')+'"></div><div id="list"><div class="empty">جاري التحميل…</div></div><div class="mlink"><a href="#/m">دخول المدير</a></div><div id="unlw"></div></div>'+(K.tab==='rep'?'</div>':KTABS());
 const _mkb=document.getElementById('mkb');if(_mkb)_mkb.onclick=function(){const _s=document.querySelector('.sheet-bg');if(_s&&_s.close){_s.close();return}try{window.__mgrView=1}catch(_){}manager()};
 const tick=()=>{const c=document.getElementById('clk');if(!c){clearInterval(clockT);return}const tt=tm(new Date().toISOString()).split(' ');c.innerHTML=tt[0]+' <i style="font-size:16px;font-style:normal;opacity:.85">'+(tt[1]||'')+'</i>';document.getElementById('dt').textContent=fDW.format(new Date())};
 tick();clockT=setInterval(tick,15000);kioskMsg();setInterval(kioskMsg,20000);
 {const kq=document.getElementById('kq');if(kq){kq.oninput=()=>{K.q=kq.value;drawList()}}}kBind();
 const bk2=document.getElementById('bk');if(bk2)bk2.onclick=()=>{const _s=document.querySelector('.sheet-bg');if(_s&&_s.close){_s.close();return}K.tab='in';K.q='';kiosk()};kioskUnlink();
 
 await loadEmps();loadKioskPhotos();
}
async function loadEmps(){
 if(!(await devCheck())){return linkScreen('التليفون ده اتفك ربطه من الإدارة. اكتب كود الفرع من جديد علشان تربطه تاني.')}
 const c=LS.get('att_oc');
 if(c&&c.code===K.code&&c.r&&!K.cshown){K.cshown=1;const stale=c.day!==cairoDay(new Date());K.base=(c.r.employees||[]).map(e=>stale?Object.assign({},e,{last_kind:null,last_at:null}):e);K.branch=c.r.branch.name;const bn=document.getElementById('bn');if(bn)bn.textContent=K.branch;applyPend();drawList();updPend()}
 try{const r=await rpc('att_open',{p_code:K.code});
  if(!r){LS.del('att_code');LS.del('att_oc');K.code=null;toast('كود الفرع لم يعد صالحًا');return linkScreen()}
  K.branch=r.branch.name;LS.set('att_branch',K.branch);const bn=document.getElementById('bn');if(bn)bn.textContent=K.branch;
  if(r.now){const o=new Date(r.now)-Date.now();if(isFinite(o)){K.off=o;LS.set('att_off',o)}}
  try{LS.set('att_oc',{code:K.code,day:cairoDay(new Date()),r:r})}catch(_){}
  K.base=r.employees||[];await loadPendQuiet();applyPend();drawList();updPend();flushOut()}
 catch(e){await loadPendQuiet();applyPend();if(K.base&&K.base.length){drawList();updPend()}else{const l=document.getElementById('list');if(l)l.innerHTML='<div class="empty">لا يوجد اتصال بالإنترنت<br><br><button class="btn sm" id="rt">إعادة المحاولة</button></div>';const b=document.getElementById('rt');if(b)b.onclick=loadEmps}}}
async function loadKioskPhotos(){if(!K.code)return;try{const r=await rpc('att_kiosk_photos',{p_code:K.code});if(r&&r.length!==undefined){const m={};r.forEach(x=>{if(x&&x.b64)m[x.id]=x.b64});K.phb=m;try{LS.set('att_phb',{code:K.code,m:m})}catch(_){}applyPend();drawList()}}catch(_){}}
const ICOUT='<path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3"/>',ICPWR='<path d="M18.36 6.64a9 9 0 11-12.73 0M12 2v10"/>';
const KTABS=()=>'<div class="tabs noprint"><div><button data-kt="home" data-t="home" class="'+(K.tab==='home'?'on':'')+'">'+svg(IC.home)+'التسجيل</button><button data-kt="rep" data-t="rep" class="'+(K.tab==='rep'?'on':'')+'">'+svg(IC.rep)+'سجل الفرع</button><button data-kt="exit" data-t="exit">'+svg(ICPWR)+'خروج</button></div></div>';
function kBind(){document.querySelectorAll('.tabs [data-kt]').forEach(b=>b.onclick=()=>{if(b.dataset.kt==='exit')return kioskExit();if(K.tab===b.dataset.kt)return;K.tab=b.dataset.kt;kiosk()})}
function drawLog(){const l=document.getElementById('list');if(!l)return;
 const E=K.emps;const inN=E.filter(e=>e.last_kind==='in').length,outN=E.filter(e=>e.last_kind==='out').length,noN=E.filter(e=>!e.last_kind).length;
 const card=e=>{const k=e.last_kind;const st=k==='in'?'<span class="pill in" style="font-size:10px;padding:1px 7px">حضر '+tm(e.last_at)+'</span>':k==='out'?'<span class="pill out" style="font-size:10px;padding:1px 7px">انصرف '+tm(e.last_at)+'</span>':'<span class="pill" style="font-size:10px;padding:1px 7px">لم يسجل اليوم</span>';
  return '<button class="etile" data-lg="'+e.id+'">'+avHtml(e,'av')+'<span class="enm">'+esc(e.name)+'</span><span class="ecd">'+esc(String(e.code||''))+'</span>'+st+'</button>'};
 l.innerHTML='<div class="hint" style="margin-top:0">'+fDW.format(new Date())+'</div><div class="sum"><div class="big1"><b>'+E.length+'</b><span>قوة الفرع</span></div><div><b style="color:var(--gr2)">'+inN+'</b><span>حاضرون الآن</span></div><div><b style="color:var(--rd)">'+outN+'</b><span>انصرفوا</span></div><div><b>'+noN+'</b><span>لم يسجلوا اليوم</span></div></div><div class="sectl">سجل اليوم</div>'+(E.length?'<div class="egrid">'+E.map(card).join('')+'</div>':'<div class="empty">لا يوجد موظفون في هذا الفرع بعد.</div>');
 l.querySelectorAll('[data-lg]').forEach(b=>b.onclick=()=>{const e=K.emps.find(x=>x.id===b.dataset.lg);if(e)mySheet(e)})}
function drawList(){if(K.tab==='rep')return drawLog();const l=document.getElementById('list');if(!l)return;const q=K.q.trim();
 const src=K.tab==='out'?K.emps.filter(e=>e.last_kind==='in'):K.emps;
 const a=src.filter(e=>!q||e.name.includes(q)||String(e.code||'').includes(q));
 if(!K.emps.length){l.innerHTML='<div class="empty">لا يوجد موظفون في هذا الفرع بعد.</div>';return}
 if(!a.length){l.innerHTML='<div class="empty">'+(K.tab==='out'?'لا يوجد حاضرون الآن يحتاجون تسجيل انصراف':'لا توجد نتائج')+'</div>';return}
 l.innerHTML='<div class="egrid">'+a.map(e=>{const k=e.last_kind;const st=k==='in'?'<span class="pill in" style="font-size:10px;padding:1px 7px">حضر</span>':k==='out'?'<span class="pill out" style="font-size:10px;padding:1px 7px">انصرف</span>':'';
  return '<button class="etile" data-id="'+e.id+'">'+avHtml(e,'av')+'<span class="enm">'+esc(e.name)+'</span><span class="ecd">'+esc(String(e.code||''))+'</span>'+st+'</button>'}).join('')+'</div>'; l.querySelectorAll('.etile[data-id]').forEach(b=>b.onclick=()=>empPage(b.dataset.id,null,{out:K.tab==='out'}));
 drawFoot()}
function drawFoot(){return;const l=document.getElementById('list');if(!l||document.getElementById('vb'))return;const d=document.createElement('div');d.innerHTML='<button class="btn gh" id="vb">موظف من فرع آخر؟ اضغط هنا</button>';l.appendChild(d);document.getElementById('vb').onclick=visitorSheet}
function visitorSheet(){sheet('<h3>موظف من فرع آخر</h3><input id="vq" placeholder="اكتب اسمك" autocomplete="off"><div id="vr" style="margin-top:12px"></div>',(bg,close)=>{let t=null;const q=bg.querySelector('#vq');q.oninput=()=>{clearTimeout(t);t=setTimeout(async()=>{const v=q.value.trim();const o=bg.querySelector('#vr');if(v.length<2){o.innerHTML='';return}try{const r=await rpc('att_find',{p_code:K.code,p_q:v});o.innerHTML=r&&r.length?'<div class="egrid">'+r.map(e=>'<button class="etile" data-i="'+e.id+'"><span class="av">'+esc(initial(e.name))+'</span><span class="enm">'+esc(e.name)+'</span><span class="ecd">فرع '+esc(e.branch)+'</span></button>').join('')+'</div>':'<div class="empty" style="padding:16px">لا توجد نتائج</div>';o.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const e=r.find(x=>x.id===b.dataset.i);close();empPage(e.id,e,{})})}catch(_){o.innerHTML='<div class="empty" style="padding:16px">لا يوجد اتصال</div>'}},300)}})}
function empSheet(id,vis,ver){if(!ver)return;const e=vis||K.emps.find(x=>x.id===id);if(!e)return;const lk=e.last_kind;
 const sub=vis?'موظف من فرع '+esc(vis.branch):lk==='in'?'حضور اليوم '+tm(e.last_at):lk==='out'?'انصراف اليوم '+tm(e.last_at):'لم تسجل اليوم بعد';
 const forceOut=!!ver.out;
 const inFirst=!forceOut&&lk!=='in';
 const icIn='<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"/>', icOut='<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>';
 const av=e.photo?'<img src="'+e.photo+'" alt="">':esc(initial(e.name));
 sheet('<div class="emp"><div class="emp-h"><div class="bigav">'+av+'</div><h3>'+esc(e.name)+'</h3>'+(e.job?'<div class="jrow">'+jobPill(e.job)+'</div>':'')+'<div class="sub">'+sub+'</div></div><div class="emp-tiles"><button class="emp-tl in" data-k="in">'+svg(icIn)+'<span>حضور</span></button><button class="emp-tl out" data-k="out">'+svg(icOut)+'<span>انصراف</span></button></div><button class="btn gh" id="cx">إلغاء</button></div>',(bg,close)=>{
  bg.querySelector('#cx').onclick=function(){close()};
  bg.querySelectorAll('[data-k]').forEach(b=>b.onclick=async()=>{if(K.busy)return;K.busy=true;const orig=b.innerHTML;b.innerHTML='جاري التسجيل…';bg.querySelectorAll('button').forEach(x=>x.disabled=true);
   try{const pb=ver.blob||await quietPhoto();const r=await submitPunch({id:id,name:e.name,kind:b.dataset.k,blob:pb,prefix:'m'});
    if(r&&r.ok&&r.dup){toast('تم تسجيل نفس العملية قبل أقل من دقيقة');close()}
    else if(r&&r.ok){close();if(navigator.vibrate)navigator.vibrate(40);done(r)}
    else{toast('تعذر التسجيل، حدّث الصفحة وحاول مرة أخرى');close();loadEmps()}}
   catch(_){toast('تعذر حفظ التسجيل على التليفون. حاول مرة أخرى');b.innerHTML=orig;bg.querySelectorAll('button').forEach(x=>x.disabled=false)}
   K.busy=false})})}
function empPage(id,vis,ver){if(!ver)return;const e=vis||K.emps.find(x=>x.id===id);if(!e)return;const lk=e.last_kind;
 const sub=vis?'موظف من فرع '+esc(vis.branch):lk==='in'?'حضور اليوم '+tm(e.last_at):lk==='out'?'انصراف اليوم '+tm(e.last_at):'لم تسجل اليوم بعد';
 const av=e.photo?'<img src="'+e.photo+'" alt="">':esc(initial(e.name));
 const icIn='<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"/>', icOut='<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>';
 const back='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
 const html='<div class="pgx-h"><button class="pgx-b" id="pback" aria-label="رجوع">'+back+'</button><span class="pgx-br">'+esc(vis&&vis.branch?vis.branch:(K.branch||''))+'</span></div>'
  +'<div class="clk"><div class="clk-t"><span id="ch">--:--</span><span class="clk-s" id="cs">--</span><span class="clk-p" id="cp"></span></div><div class="clk-d" id="cd"></div></div>'
  +'<div class="pcard"><div class="pgx-id"><div class="bigav">'+av+'</div><h3>'+esc(e.name)+'</h3>'+(e.job?'<div class="jrow">'+jobPill(e.job)+'</div>':'')+'<div class="sub">'+sub+'</div></div>'
  +'<div class="ios"><button class="ios-a in" data-k="in"><span class="ios-i">'+svg(icIn)+'</span><span class="ios-l">حضور</span></button><button class="ios-a out" data-k="out"><span class="ios-i">'+svg(icOut)+'</span><span class="ios-l">انصراف</span></button></div>'
  +'</div>';
 const el=document.createElement('div');el.className='pgx';el.innerHTML=html;document.body.appendChild(el);
 const q=s=>String(s).padStart(2,'0');
 const days=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
 const tick=()=>{const n=new Date();const h=n.getHours();const ch=el.querySelector('#ch');if(!ch)return;ch.textContent=(h%12||12)+':'+q(n.getMinutes());el.querySelector('#cs').textContent=q(n.getSeconds());el.querySelector('#cp').textContent=h<12?'ص':'م';el.querySelector('#cd').textContent=days[n.getDay()]+' '+n.getDate()+' '+arM[n.getMonth()]};
 tick();const tm2=setInterval(tick,1000);
 const close=()=>{clearInterval(tm2);el.remove()};
 el.querySelector('#pback').onclick=function(){close()};
 el.querySelectorAll('[data-k]').forEach(b=>b.onclick=async()=>{if(K.busy)return;K.busy=true;const orig=b.innerHTML;b.innerHTML='جاري التسجيل…';el.querySelectorAll('button').forEach(x=>x.disabled=true);
  try{const pb=ver.blob||await quietPhoto();const r=await submitPunch({id:id,name:e.name,kind:b.dataset.k,blob:pb,prefix:'m'});
   if(r&&r.ok&&r.dup){toast('تم تسجيل نفس العملية قبل أقل من دقيقة');close()}
   else if(r&&r.ok){close();if(navigator.vibrate)navigator.vibrate(40);done(r)}
   else{toast('تعذر التسجيل، حدّث الصفحة وحاول مرة أخرى');close();loadEmps()}}
  catch(_){toast('تعذر حفظ التسجيل على التليفون. حاول مرة أخرى');b.innerHTML=orig;el.querySelectorAll('button').forEach(x=>x.disabled=false)}
  K.busy=false});
}
function done(r){const i=r.kind==='in';const col=i?'var(--gr)':'var(--rd)';const d=document.createElement('div');d.className='done';
 d.innerHTML='<div class="ck" style="background:'+col+'"><svg viewBox="0 0 52 52" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 27l8 8 16-17"/></svg></div><h2>تم تسجيل '+(i?'الحضور':'الانصراف')+'</h2><div class="nmx">'+esc(r.name)+'</div><div class="tm">'+tm(r.at)+'</div><div class="mt">'+esc(K.branch||'')+' · '+fDW.format(new Date(r.at))+'</div>'+(r.pending?'<div class="mt" style="margin-top:6px;color:#3E5C8A">اتحفظ على التليفون وهيترفع لما النت يرجع</div>':'')+'<div class="bar"><i></i></div>';
 document.body.appendChild(d);let gone=false;const go=()=>{if(gone)return;gone=true;d.remove();loadEmps()};d.onclick=go;setTimeout(go,3500)}
function mySheet(e){
 const t=today();let ym=t.slice(0,7);
 const bg=sheet('');
 const draw=async()=>{const [y,m]=ym.split('-').map(Number);const last=new Date(Date.UTC(y,m,0)).getUTCDate();
  bg.querySelector('.sheet').innerHTML='<div class="empty">جاري التحميل…</div>';
  let r=null;try{r=await rpc('att_my_month',{p_code:K.code,p_employee:e.id,p_month:ym})}catch(_){}
  if(!r){bg.querySelector('.sheet').innerHTML='<div class="empty">تعذر التحميل. تأكد من الاتصال بالإنترنت.</div><button class="btn gh" id="cl" style="margin-top:6px">إغلاق</button>';bg.querySelector('#cl').onclick=function(){bg.close()};return}
  const rows=r.days||[];const reqH=+r.req||0;const LV=new Map((r.leaves||[]).map(x=>[x.day,x.kind||'leave']));
  const by={};rows.forEach(p=>{(by[p.day]=by[p.day]||[]).push(p)});
  let days=0,tot=0,inc=0,lvn=0,abn=0,lateM=0,lateN=0;const cells=[];
  const first=new Date(Date.UTC(y,m-1,1)).getUTCDay();for(let i=0;i<first;i++)cells.push('<i></i>');
  for(let d=1;d<=last;d++){const ds=ym+'-'+String(d).padStart(2,'0');const ps=(by[ds]||[]).slice().sort((a,b)=>a.at<b.at?-1:1);let cls='',ic='';
   if(ps.length){{const fi=ps.find(p=>p.kind==='in');const L=fi?lateOf(r.start,r.grace,fi.at):0;if(L){lateM+=L;lateN++}}let open=null,h=0,pairs=0;ps.forEach(p=>{if(p.kind==='in')open=p;else if(open){h+=(new Date(p.at)-new Date(open.at))/36e5;pairs++;open=null}});
    if(pairs&&!open){cls='ok';ic='✓';days++;tot+=h}else{cls='warn';ic='!';inc++}}
   else if(LV.get(ds)==='leave'){cls='lv';ic='إ';lvn++}else if(LV.get(ds)==='absent'){cls='ab';ic='غ';abn++}else if(ds<t){cls='no';ic='–'}
   cells.push('<b class="cd '+cls+(ds===t?' td':'')+'" data-day="'+ds+'"><span>'+d+'</span><em>'+ic+'</em></b>')}
  const reqT=reqH*(days+abn),diff=tot-reqT;
  const mn=new Intl.DateTimeFormat(LOC(),{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(Date.UTC(y,m-1,1)));
  bg.querySelector('.sheet').innerHTML='<h3>'+esc(e.name)+'</h3>'+(e.job?'<div style="margin-bottom:6px;text-align:center">'+jobPill(e.job)+'</div>':'')+'<div class="sub">ملخصي الشهري · المطلوب اليومي '+hm(reqH)+' ساعة</div><div class="mnav"><button class="ico" id="pv">›</button><b>'+mn+'</b><button class="ico" id="nx">‹</button></div><div class="stats" style="grid-template-columns:repeat(2,1fr)"><div class="st b"><b>'+hm(tot)+'</b><span>ساعاتي</span></div><div class="st p" style="background:#EDF1F7;color:#3E5C8A"><b>'+hm(reqT)+'</b><span>المطلوب ('+(days+abn)+' يوم × '+hm(reqH)+')</span></div><div class="st g"><b>'+days+'</b><span>أيام كاملة</span></div><div class="st '+(diff<0?'o':'g')+'"><b>'+((days+abn)?sg(diff):'—')+'</b><span>الفرق</span></div></div>'+('')+(inc?'<div class="hint" style="text-align:center">في '+inc+' يوم تسجيل ناقص</div>':'')+'<div class="cal"><span>ح</span><span>ن</span><span>ث</span><span>ر</span><span>خ</span><span>ج</span><span>س</span>'+cells.join('')+'</div><div class="hint">'+(lvn?' · إجازات: '+lvn:'')+(abn?' · غياب: '+abn:'')+'</div><button class="btn" id="lq" style="background:#0E7A52;margin-top:6px">طلب إجازة</button><button class="btn gh" id="cl" style="margin-top:8px">إغلاق</button>';
  bg.querySelector('#cl').onclick=function(){bg.close()};bg.querySelector('#lq').onclick=()=>{bg.close();leaveReq(e.id)};
  const sh=n=>{const dt=new Date(Date.UTC(y,m-1+n,1));ym=dt.toISOString().slice(0,7);draw()};bg.querySelector('#pv').onclick=()=>sh(-1);bg.querySelector('#nx').onclick=()=>sh(1)};
 draw()}
async function linkFromUrl(){return;const v=m[1].replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));try{history.replaceState(null,'',location.pathname+location.hash)}catch(_){}if(v===K.code)return;try{const r=await rpc('att_open',{p_code:v});if(!r)return;LS.del('att_oc');K.code=v;K.branch=r.branch.name;LS.set('att_code',v);LS.set('att_branch',K.branch);await devBind()}catch(_){}}
function linkScreen(msg,ok){
 $app.innerHTML='<div class="wrap"><div class="hero"><div class="logo"><img src="logo.jpg" alt=""></div><h2>'+CO+'</h2><p>'+NAME+'</p></div><div class="info"><h4>ربط تليفون الفرع</h4><p class="hint" style="margin:4px 0 10px">اكتب كود الفرع (٨ أرقام). المدير هيعطيك الكود، وبتكتبه مرة واحدة بس على التليفون ده، وبعدها التليفون يفتح على أسماء موظفين فرعك على طول.</p></div>'+(msg?'<div class="hint" style="color:'+(ok?'#0E7A52':'#C6302A')+';font-weight:600;margin-bottom:10px">'+esc(msg)+'</div>':'')+'<label>كود الفرع</label><input id="cd" inputmode="numeric" autocomplete="off" placeholder="٨ أرقام" style="text-align:center;font-size:24px;letter-spacing:4px"><div class="err" id="er"></div><div style="height:6px"></div><button class="btn" id="go">ربط التليفون بالفرع</button><div style="text-align:center;margin-top:14px"><a class="lnk" href="#/m">دخول المدير</a></div></div>';
 const go=async()=>{const v=document.getElementById('cd').value.replace(/[^0-9٠-٩]/g,'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));const er=document.getElementById('er');
  if(v.length!==8){er.textContent='الكود لازم يكون ٨ أرقام';return}
  try{const r=await rpc('att_open',{p_code:v});if(!r){er.textContent='الكود غير صحيح';return}K.code=v;K.tab='home';K.branch=r.branch.name;LS.set('att_code',v);LS.set('att_branch',K.branch);await devBind();kiosk()}catch(_){er.textContent='لا يوجد اتصال بالإنترنت'}};
 document.getElementById('go').onclick=go;document.getElementById('cd').onkeydown=e=>{if(e.key==='Enter')go()}}
async function kioskAuth(){try{const b=await rpc('att_my_branch',{},true);if(b&&b.code){K.code=b.code;K.branch=b.name;K.tab='home';K.q='';try{LS.set('att_code',b.code);LS.set('att_branch',b.name)}catch(_){}return kiosk()}}catch(_){}
 return mLogin('تعذر تحميل بيانات الفرع، حاول مرة أخرى')}
function kioskExit(){AUTH=null;try{LS.del('att_auth')}catch(_){}try{devClear()}catch(_){}M.tab='home';K.tab='in';K.q='';K.code=null;K.branch=null;try{history.replaceState(null,'',location.pathname+'#/m')}catch(_){}mLogin()}
async function kioskUnlink(){if(!AUTH||!AUTH.email)return;let role=null;
 try{const rows=await api('/rest/v1/att_managers?select=role&email=eq.'+encodeURIComponent(AUTH.email),{auth:true});role=rows&&rows[0]&&rows[0].role}catch(_){return}
 if(role!=='owner'&&role!=='branches')return;const w=document.getElementById('unlw');if(!w||document.getElementById('unl'))return;
 w.className='mlink';w.innerHTML='<a href="#" id="unl">فك ربط التليفون</a>';
 w.querySelector('#unl').onclick=async e=>{e.preventDefault();const bn=K.branch||'';
  if(!await confirmBox('فك ربط التليفون من فرع '+bn+'؟','فك الربط'))return;
  const dv=LS.get('att_dev');if(dv&&dv.token){try{await rpc('att_dev_unbind',{p_code:K.code,p_token:dv.token})}catch(_){}}
  devClear();linkScreen('تم فك ربط التليفون من فرع '+bn+'. اربط فرع تاني بالكود تحت أو برابط الفرع.',1)}}
/* ======================= MANAGER ======================= */
let M={tab:'home',branches:[],emps:[],rp:{from:null,to:null,branch:'',q:'t'},rows:[],punches:[],eb:''};
let NAV=[];
function navPush(t){try{if(NAV.length>40)NAV.shift();NAV.push(t||'home');history.pushState({nav:1},'')}catch(_){}}
function navBack(){if(!NAV.length)return false;const t=NAV.pop();M.tab=t||'home';mShell();return true}
const IC={sum:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',home:'<path d="M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>',rep:'<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 8h8M8 12h8M8 16h5"/>',emp:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.5a3 3 0 010 5.6M18 14.5c2 .7 3 2.6 3 5.5"/>',ros:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.5a3 3 0 010 5.6M18 14.5c2 .7 3 2.6 3 5.5"/>',set:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',br:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',cls:'<path d="M20 6L9 17l-5-5"/>'};
const svg=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
const fCM=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',hour:'2-digit',minute:'2-digit',hour12:false});
function lateOf(st,gr,iso){if(!st||!iso)return 0;const a=String(st).split(':');const sm=(+a[0])*60+(+a[1]||0);const b=fCM.format(new Date(iso)).split(':');const im=(+b[0]%24)*60+(+b[1]);const d=im-sm;return d>(+gr||0)?d:0}
function empEndMs(e){const st=String((e&&e.start_time)||'09:00').slice(0,5);const rq=+((e&&e.req_hours)||10);const g=+((e&&e.grace_min)||0);const t=new Date(today()+'T'+st+':00+02:00');return t.getTime()+(rq*60+g)*60000}
function notYet(e){return Date.now()<empEndMs(e)}
function lastEndLabel(){let mx=0;M.emps.filter(e=>e.active).forEach(e=>{const x=empEndMs(e);if(x>mx)mx=x});if(!mx)return'';return tm(new Date(mx).toISOString())}
const hm=h=>{if(h==null)return'—';const m=Math.round(Math.abs(h)*60);return Math.floor(m/60)+':'+String(m%60).padStart(2,'0')};
const sg=h=>'<bdi dir="ltr">'+(h<0?'-':'+')+hm(h)+'</bdi>';
const ST=function(a){return '<div class="bgrid4">'+a.map(function(o){return '<div class="bstat '+o[2]+'"><div class="bb"></div><div class="bn">'+o[0]+'</div>'+(o[3]?'<div class="bu">'+o[3]+'</div>':'')+'<div class="bl">'+o[1]+'</div></div>'}).join('')+'</div>'};
function pkSel(id,items,cur,ph,ttl){var c=null;for(var i=0;i<items.length;i++){if(String(items[i].v)===String(cur==null?'':cur)){c=items[i];break}}return '<button type="button" class="pkb" id="'+id+'" data-v="'+esc(String(cur==null?'':cur))+'" data-ph="'+esc(ph||'اختر')+'" data-ttl="'+esc(ttl||ph||'اختر')+'">'+esc(c?c.label:(ph||'اختر'))+'</button>'}
function pkWire(root,id,items,cb){var b=root.querySelector('#'+id);if(!b)return;b.onclick=function(){pkOpen(b.getAttribute('data-ttl')||b.getAttribute('data-ph')||'اختر',items,b.getAttribute('data-v'),function(v){b.setAttribute('data-v',String(v));var t=b.getAttribute('data-ph')||'اختر';for(var i=0;i<items.length;i++){if(String(items[i].v)===String(v)){t=items[i].label;break}}b.textContent=t;if(cb)cb(v)})}}
function pkVal(root,id){var b=root.querySelector('#'+id);return b?(b.getAttribute('data-v')||''):''}
function fitStatNums(){var ns=document.querySelectorAll('.bstat .bn');for(var i=0;i<ns.length;i++){var n=ns[i];n.style.fontSize='';var host=n.parentNode;if(!host||!host.clientWidth)continue;var box=host.clientWidth-28;var s=parseFloat(getComputedStyle(n).fontSize)||24;var g=0;while(n.scrollWidth>box&&s>10&&g<80){s-=0.5;n.style.fontSize=s+'px';g++}}}
try{window.addEventListener('resize',function(){setTimeout(fitStatNums,60)})}catch(_){}
let ROLE=null,MGR=null;const RO=()=>ROLE==='accounts'||ROLE==='cameras';const CAM=()=>ROLE==='cameras';const canEmp=()=>ROLE==='owner'||ROLE==='branches'||ROLE==='area';
async function manager(){
 if(clockT){clearInterval(clockT);clockT=null}
 if(!AUTH){return mLogin()}
 try{await ensureTok();MGR=await rpc('att_my_mgr',{},true);ROLE=MGR&&MGR.role;if(typeof ROLE!=='string')ROLE=null;const ok=!!ROLE;if(!ok){return mLogin('هذا الحساب غير مصرح له بدخول المدير',true)}if(ROLE==='branch'&&!window.__mgrView){return kioskAuth()}}
 catch(e){if(e.status===401||e.status===400){AUTH=null;LS.del('att_auth');return mLogin()}$app.innerHTML='<div class="wrap"><div class="empty">لا يوجد اتصال بالإنترنت<br><br><button class="btn sm" onclick="location.reload()">إعادة المحاولة</button></div></div>';return}
 if(!M.rp.from){M.rp.from=M.rp.to=today()}
 await loadBase();mShell();pruneOld()}
function mLogin(msg,bad){
 if(bad){AUTH=null;LS.del('att_auth')}
 $app.innerHTML='<div class="wrap"><div class="hero"><div class="logo"><img src="logo.jpg" alt=""></div><h2>'+CO+'</h2><p>دخول المدير</p></div><label>البريد الإلكتروني</label><input id="em" type="email" autocomplete="username" style="direction:ltr;text-align:left"><label>كلمة المرور</label><input id="pw" type="password" autocomplete="current-password" style="direction:ltr;text-align:left"><div class="err" id="er">'+esc(msg||'')+'</div><div style="height:6px"></div><button class="btn" id="go">دخول</button></div>';
 const go=async()=>{const er=document.getElementById('er');er.textContent='';const b=document.getElementById('go');b.disabled=true;
  try{const j=await api('/auth/v1/token?grant_type=password',{method:'POST',body:{email:document.getElementById('em').value.trim(),password:document.getElementById('pw').value}});saveAuth(j);manager()}
  catch(e){er.textContent=e.status===400?'البريد أو كلمة المرور غير صحيحة':'تعذر الدخول، تأكد من الاتصال';b.disabled=false}};
 document.getElementById('go').onclick=go;document.getElementById('pw').onkeydown=e=>{if(e.key==='Enter')go()}}
async function loadBase(){const [b,e,lv]=await Promise.all([api('/rest/v1/att_branches?select=id,name,sort&order=sort',{auth:true}),api('/rest/v1/att_employees?select=*&order=name',{auth:true}),api('/rest/v1/att_leaves?select=employee_id,day,kind&limit=20000',{auth:true}).catch(()=>[])]);M.lv=new Map((lv||[]).map(x=>[x.day+'|'+x.employee_id,x.kind||'leave']));M.branches=b;M.all=e;M.emps=e.filter(x=>x.att!==false);if(!M.eb&&b.length)M.eb=String(b[0].id);await signPhotos(e.map(x=>x.photo))}
const bName=id=>(M.branches.find(b=>b.id===id)||{}).name||'';
function mShell(){setTimeout(fitStatNums,150);
 bellStart();const SETT=['set','الإعدادات'];const T=(ROLE==='area'||ROLE==='branch')?[['home','الرئيسية'],['sum','الملخص'],['emp','الموظفين'],SETT]:(RO()?(CAM()?[['home','الرئيسية'],['sum','الملخص'],['emp','الموظفين'],['cls','التعديلات'],SETT]:[['home','الرئيسية'],['sum','الملخص'],['emp','الموظفين'],SETT]):[['home','الرئيسية'],['sum','الملخص'],['ros','الموظفون'],SETT]);if(M.tab==='rep')M.tab='home';if((RO()||ROLE==='area'||ROLE==='branch')&&(M.tab==='br'||M.tab==='usr'))M.tab='home';if((ROLE==='area'||ROLE==='branch')&&!['home','sum','emp','set'].includes(M.tab))M.tab='home';if(M.tab==='usr'&&ROLE!=='owner')M.tab='set';const hl=(!RO()&&['emp','br','usr'].includes(M.tab))?'set':M.tab;
 $app.innerHTML='<div class="top">'+(M.tab&&M.tab!=='home'?'<button id="bk" class="bk" aria-label="رجوع">›</button>':'')+'<div class="brand"><span class="lg">'+LOGO+'</span><div><div class="co">'+CO+'</div><h1 id="ttl"></h1></div><button id="thm" class="thm" aria-label="الوضع الليلي">☾</button></div></div><div class="wrap" id="body"></div><div class="tabs noprint"><div>'+T.map(t=>'<button data-t="'+t[0]+'" class="'+(hl===t[0]?'on':'')+'">'+svg(IC[t[0]])+t[1]+'</button>').join('')+'</div></div>';
 bellMount();
 {const b0=document.getElementById('body');if(b0)b0.className=(M.tab==='set')?'widegrid':''}
 const bk=document.getElementById('bk');if(bk)bk.onclick=()=>{const _s=document.querySelector('.sheet-bg');if(_s&&_s.close){_s.close();return}if(!navBack()){M.tab='home';mShell()}};
 document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{if(b.dataset.t===M.tab)return;navPush(M.tab);M.tab=b.dataset.t;mShell()});
  document.getElementById('ttl').textContent={home:'الرئيسية',rep:'حضور وانصراف',ros:'الموظفون',emp:'الموظفين',sum:'ملخص الساعات',br:'الفروع',usr:'المستخدمون والصلاحيات',set:'الإعدادات',cls:'تعديل التسجيلات'}[M.tab];
 ({home:homeView,rep:repView,sum:sumView,emp:empView,ros:rosterView,br:brView,usr:usrView,set:setView,cls:clsView})[M.tab]();if(M.tab==='home')addInstallBanner()}
function setView(){const body=document.getElementById('body');body.className='widegrid';const em=(AUTH&&AUTH.email)||'';
 const ADD=(ROLE==='owner')?('<div class="sectl">إضافات (للمالك فقط)</div><div class="grp"><button class="gr" data-go="usr"><span class="av" style="background:var(--pusoft);color:#3E5C8A">👤</span><span class="nm">المستخدمون والصلاحيات</span><span class="chev">›</span></button><button class="gr" data-go="br"><span class="av" style="background:var(--tlsoft);color:#3E5C8A">📍</span><span class="nm">الفروع</span><span class="chev">›</span></button><button class="gr" data-go="emp"><span class="av" style="background:var(--orsoft);color:#3E5C8A">👥</span><span class="nm">الموظفين</span><span class="chev">›</span></button></div>'):((ROLE==='branches')?('<div class="sectl">إضافات</div><div class="grp"><button class="gr" data-go="br"><span class="av" style="background:var(--tlsoft);color:#3E5C8A">📍</span><span class="nm">الفروع</span><span class="chev">›</span></button><button class="gr" data-go="emp"><span class="av" style="background:var(--orsoft);color:#3E5C8A">👥</span><span class="nm">الموظفين</span><span class="chev">›</span></button></div>'):'');
 let _th='light';try{_th=JSON.parse(localStorage.getItem('att_theme')||'"auto"')}catch(_){}
 const THEME='<div class="sectl">المظهر</div><div class="grp" style="padding:12px 14px"><div class="seg" style="margin:0;width:100%">'+[['light','فاتح'],['dark','غامق'],['auto','تلقائي']].map(o=>'<button data-th="'+o[0]+'" class="'+(_th===o[0]?'on':'')+'">'+o[1]+'</button>').join('')+'</div></div>';
 const ACC='<div class="sectl">الحساب</div><div class="grp"><div class="gr" style="cursor:default"><span class="nm" style="font-size:15px">مسجّل الدخول كـ'+(mname(em)?'<span style="display:block;font-size:15px;font-weight:700;color:var(--tx)">'+esc(mname(em))+'</span>':'')+'<span style="display:block;font-size:13px;color:var(--mut);font-weight:400;direction:ltr;text-align:right">'+esc(em)+'</span></span><span class="pill '+(ROLE==='owner'?'in':'')+'">'+esc(RN[ROLE]||'')+'</span></div></div><button class="btn rd" id="s3" style="margin:6px 0 16px">تسجيل الخروج</button>';
 const LANGSEG=LANG_UI?'<div class="sectl">اللغة</div><div class="grp" style="padding:12px 14px"><div class="seg" style="margin:0;width:100%">'+[['ar','عربي'],['en','English']].map(o=>'<button data-lg="'+o[0]+'" class="'+(LANG===o[0]?'on':'')+'">'+o[1]+'</button>').join('')+'</div></div>':'';
 body.innerHTML=ACC+ADD+THEME+LANGSEG+'<div class="sectl">التطبيق</div><div class="grp"><button class="gr" id="s1"><span class="av" style="background:var(--blsoft)">⬇</span><span class="nm">تثبيت التطبيق على التليفون<span style="display:block;font-size:12px;color:var(--mut);font-weight:400">'+(isStandalone()?'مثبّت بالفعل ✓':'')+'</span></span><span class="chev">›</span></button></div><div class="hint" style="text-align:center">صناع السعادة · الإصدار '+APPV+'</div>';
 {const kids=[...body.children];let cur=null;kids.forEach(k=>{if(k.classList&&k.classList.contains('sectl')){cur=document.createElement('div');cur.className='sect';body.insertBefore(cur,k);cur.appendChild(k)}else if(cur&&k.classList&&k.classList.contains('grp')){cur.appendChild(k)}else{cur=null}})}
 body.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{navPush(M.tab);M.tab=b.dataset.go;mShell()});
 if(bellAllowed()){const ns=document.createElement('div');ns.className='grp';ns.innerHTML=bellSwitch();body.insertBefore(ns,body.firstChild);bellBind(ns)}
 document.getElementById('s1').onclick=doInstall;
 body.querySelectorAll('[data-lg]').forEach(b=>b.onclick=()=>{const v=b.dataset.lg;if(v===LANG)return;LS.set('att_lang',v);LANG=v;location.reload()});
 body.querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>{localStorage.setItem('att_theme',JSON.stringify(b.dataset.th));applyTheme();setView()});
 document.getElementById('s3').onclick=async()=>{if(await confirmBox('متأكد إنك عايز تخرج؟','خروج')){AUTH=null;MGR=null;ROLE=null;LS.del('att_auth');M.tab='home';[...document.querySelectorAll('.sheet')].forEach(function(x){const p=x.parentElement;if(p&&p!==document.body)p.remove();else x.remove()});if(LS.get('att_code')){if(location.hash!=='#/')location.hash='#/';else route()}else manager()}}}

/* ---- cameras: day close ---- */
let CLS={br:null,day:null,data:null};
const hmC=iso=>{if(!iso)return'—';return new Intl.DateTimeFormat('en-GB',{timeZone:TZ,hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(iso))};
function clsBranches(){const b=(MGR&&Array.isArray(MGR.branch_ids))?MGR.branch_ids.map(Number):[];return b.length?M.branches.filter(x=>b.indexOf(x.id)>=0):M.branches}
const clsDayTxt=d=>fDW.format(new Date(d+'T12:00:00'));
async function clsView(){
 const body=document.getElementById('body');if(!CLS.day)CLS.day=today();
 const brs=clsBranches();if(!CLS.br&&brs.length)CLS.br=brs[0].id;
 if(!CLS.br){body.innerHTML='<div class="empty">مفيش فرع مربوط بحسابك</div>';return}
 body.innerHTML='<div class="empty">جاري التحميل…</div>';
 let d;try{d=await rpc('att_day_punches',{p_branch:CLS.br,p_day:CLS.day},true)}catch(_){body.innerHTML='<div class="empty">تعذر تحميل البيانات</div>';return}
 if(!d)d={};CLS.data=d;
 const rows=(d.punches||[]).map(e=>{
  const fx=+e.fixes||0;
  const ed=k=>{const pid=k==='in'?e.in_id:e.out_id;return pid?'<button class="ico" data-ed="'+k+'" data-eid="'+e.id+'">✎</button>':''};
  return '<div class="etile" style="cursor:default"><span class="av">'+esc(initial(e.name))+'</span><span class="enm">'+esc(e.name)+(fx?' <i style="font-style:normal;font-size:11px;color:#3E5C8A">معدل</i>':'')+'</span><span class="ecd">حضور '+hmC(e.in_at)+'</span><span class="ecd">انصراف '+hmC(e.out_at)+'</span><span style="display:flex;gap:6px">'+ed('in')+ed('out')+'</span></div>'}).join('');
 const fxRows=(d.fixes||[]).map(f=>'<div class="etile" style="cursor:default"><span class="av" style="background:#EDF1F7">✎</span><span class="enm">'+esc(f.employee_name)+'</span><span class="ecd">'+(f.old_kind==='in'?'حضور':'انصراف')+' '+hmC(f.old_at)+' ← '+(f.new_kind==='in'?'حضور':'انصراف')+' '+hmC(f.new_at)+'</span><span class="ecd" style="direction:ltr">'+esc(f.by_email||'')+'</span><span class="ecd">'+tm(f.created_at)+'</span></div>').join('');
 const sel=brs.length>1?'<label>الفرع</label>'+pkSel('cbs',brs.map(function(b){return {v:String(b.id),label:b.name}}),CLS.br,'اختر الفرع','الفرع'):'';
 const banner='';
 const mrows=(d.punches||[]).filter(e=>!e.in_at);
 const missBlock=mrows.length?'<div class="sectl">مسجلوش النهارده ('+mrows.length+')</div><div class="egrid">'+mrows.map(e=>'<div class="etile" style="cursor:default"><span class="av" style="background:#FBEBE9;color:#C6302A">'+esc(initial(e.name))+'</span><span class="enm">'+esc(e.name)+'</span><span class="ecd">لسه ماسجلش</span></div>').join('')+'</div><button class="btn" id="crm">ابعت تذكير لشاشة الفرع</button>'+(CLS.rem?'<div class="hint" style="text-align:center">اتبعت الساعة '+tm(CLS.rem.at)+' لـ '+CLS.rem.n+' موظف</div>':''):'';

 body.innerHTML=sel+'<div style="display:flex;align-items:center;justify-content:space-between;margin:12px 0 10px"><button class="ico" id="cpv">›</button><b style="font-size:15px">'+clsDayTxt(CLS.day)+'</b><button class="ico" id="cnx">‹</button></div>'+banner+
  '<div class="sectl">تسجيلات اليوم</div><div class="egrid">'+(rows||'<div class="empty">مفيش موظفين في الفرع</div>')+'</div>'+
  (fxRows?'<div class="sectl">التعديلات</div><div class="egrid">'+fxRows+'</div>':'')+missBlock;
 const sh=n=>{const dt=new Date(CLS.day+'T12:00:00');dt.setDate(dt.getDate()+n);CLS.day=cairoDay(dt);clsView()};
 body.querySelector('#cpv').onclick=()=>sh(-1);body.querySelector('#cnx').onclick=()=>sh(1);
 const s2=body.querySelector('#cbs');if(s2)pkWire(body,'cbs',brs.map(function(b){return {v:String(b.id),label:b.name}}),function(v){CLS.br=+v;clsView()});
 body.querySelectorAll('[data-ed]').forEach(b=>b.onclick=()=>clsEdit(b.dataset.eid,b.dataset.ed));
 const crm=body.querySelector('#crm');if(crm)crm.onclick=async()=>{const names=mrows.map(e=>e.name);try{const r=await rpc('att_cam_send_reminder',{p_branch:CLS.br,p_names:names.join('، ')},true);if(!r||!r.ok){toast('تعذر الإرسال');return}CLS.rem={at:new Date().toISOString(),n:names.length};toast('اتبعت لشاشة الفرع');clsView()}catch(_){toast('تعذر الإرسال')}};

}
function clsEdit(eid,kind){
 const e=((CLS.data&&CLS.data.punches)||[]).find(x=>x.id===eid);if(!e)return;
 const pid=kind==='in'?e.in_id:e.out_id;if(!pid)return;
 const cur=hmC(kind==='in'?e.in_at:e.out_at);
 sheet('<h3>تعديل وقت '+(kind==='in'?'الحضور':'الانصراف')+'</h3><div class="sub">'+esc(e.name)+' · '+clsDayTxt(CLS.day)+'</div><label>الوقت الصحيح</label><input id="ct" type="hidden" value="'+cur+'"><button type="button" class="pkb" id="ctb">'+cur+'</button><div class="err" id="ce"></div><button class="btn" id="cs">حفظ التعديل</button><button class="btn gh" id="cc2" style="margin-top:8px">إلغاء</button>',(bg,close)=>{
  bg.querySelector('#cc2').onclick=function(){close()};
  (function(){var b=bg.querySelector('#ctb');b.onclick=function(){pkOpen('الوقت الصحيح',TIMOITS(bg.querySelector('#ct').value),bg.querySelector('#ct').value,function(v){bg.querySelector('#ct').value=v;b.textContent=v})}})();
  bg.querySelector('#cs').onclick=async()=>{const t=bg.querySelector('#ct').value,er=bg.querySelector('#ce');if(!/^[0-9]{1,2}:[0-9]{2}$/.test(t)){er.textContent='اكتب الوقت صح';return}const b=bg.querySelector('#cs');b.disabled=true;
   try{await rpc('att_cam_fix_punch',{p_punch:pid,p_day:CLS.day,p_time:t,p_kind:kind},true);close();toast('تم حفظ التعديل');clsView()}catch(_){er.textContent='تعذر الحفظ';b.disabled=false}};
 });
}


/* ---- punch bell (cameras) ---- */
let BELL={t:null,rows:[],busy:false};
function bellEnabled(){return LS.get('att_notify_'+((AUTH&&AUTH.email)||''))!==false}
function bellSwitch(){return '<button class="notify-switch" role="switch" aria-checked="'+bellEnabled()+'"><span>الإشعارات</span><i class="'+(bellEnabled()?'enabled':'')+'"></i></button>'}
function bellBind(root){root.querySelectorAll('.notify-switch').forEach(b=>b.onclick=()=>{const on=!bellEnabled();LS.set('att_notify_'+AUTH.email,on);if(!on){const w=document.getElementById('bellwrap');if(w)w.remove()}root.querySelectorAll('.notify-switch').forEach(x=>{x.setAttribute('aria-checked',String(on));x.querySelector('i').className=on?'enabled':''});bellBadge()})}
function bellKey(){return 'att_bell_read_'+((AUTH&&AUTH.email)||'')}
function bellAllowed(){return !!AUTH&&(CAM()||ROLE==='owner'||ROLE==='branches'||ROLE==='area')}
function bellMount(){if(!bellAllowed())return;const hd=document.querySelector('.top');if(!hd)return;
 let b=document.getElementById('nbell');if(!b){b=document.createElement('button');b.id='nbell';b.className='nbell';b.setAttribute('aria-label','الإشعارات');b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></svg><span id="nbadge" hidden></span>';hd.appendChild(b);b.onclick=bellOpen}
 bellBadge()}
function bellBadge(){const b=document.getElementById('nbadge');if(!b)return;const n=BELL.rows.filter(x=>+x.id>(+LS.get(bellKey())||0)).length;b.textContent=n>99?'99+':String(n);b.hidden=!n||!bellEnabled();const el=document.getElementById('nbell');if(el)el.setAttribute('aria-label','الإشعارات، '+n+' غير مقروءة')}
function bellOpen(){if(!bellAllowed())return;const seen=+LS.get(bellKey())||0;const rows=BELL.rows.slice().sort((a,b)=>+b.id-+a.id);
 sheet('<h3>الإشعارات</h3>'+bellSwitch()+(rows.length?'<div class="notice-list">'+rows.map(x=>'<div class="notice-row'+(+x.id>seen?' unread':'')+'"><span class="pill '+(x.kind==='in'?'in':'out')+'">'+(x.kind==='in'?'حضور':'انصراف')+'</span><div><b>'+esc(x.employee_name)+'</b><div class="notice-meta">'+esc(bName(x.branch_id))+' · '+tm(x.at)+'</div></div>'+ (+x.id>seen?'<i></i>':'')+'</div>').join('')+'</div>':'<div class="empty">لا توجد إشعارات اليوم</div>')+'<button class="btn gh" id="nclose" style="margin-top:16px">إغلاق</button>',(bg,close)=>{bellBind(bg);bg.querySelector('#nclose').onclick=function(){close()}});
 if(rows.length)LS.set(bellKey(),Math.max(...rows.map(x=>+x.id)));bellBadge()}
function bellStart(){if(!bellAllowed())return;if(BELL.t)return;
 const run=async()=>{if(!bellAllowed()||BELL.busy||document.hidden)return;BELL.busy=true;try{const email=AUTH.email;const p=await rpc('att_report',{p_from:today(),p_to:today(),p_branch:null},true)||[];if(!AUTH||AUTH.email!==email)return;
 const key='att_bell_delivered_'+email;const seen=+LS.get(key)||0;BELL.rows=p;bellMount();
 const fresh=p.filter(x=>+x.id>seen).sort((a,b)=>+a.id-+b.id);if(bellEnabled())fresh.slice(-3).forEach(bellShow);if(fresh.length)LS.set(key,+fresh[fresh.length-1].id);
 }catch(_){}finally{BELL.busy=false}};
 run();BELL.t=setInterval(run,12000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)run()})}
function bellShow(x){
 if(!bellEnabled())return;bellSound();bellCard(x)}
function bellSound(){try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const a=new AC();
 const o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);o.type='sine';o.frequency.value=880;
 g.gain.setValueAtTime(0.0001,a.currentTime);g.gain.exponentialRampToValueAtTime(0.3,a.currentTime+0.02);g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+0.5);
 o.start();o.stop(a.currentTime+0.55);setTimeout(()=>{try{a.close()}catch(_){}},800)}catch(_){}}
function bellCard(x){const on=x.kind==='in';const bn=bName(x.branch_id);
 let w=document.getElementById('bellwrap');
 if(!w){w=document.createElement('div');w.id='bellwrap';w.className='bellwrap';
  const hd=document.querySelector('.top');
  if(hd&&hd.parentNode){hd.parentNode.insertBefore(w,hd.nextSibling);w.style.top=(hd.offsetHeight||0)+'px'}
  else{document.body.appendChild(w);w.style.position='fixed';w.style.left='0';w.style.right='0';w.style.top='8px'}}
 const c=document.createElement('div');c.className='bellc'+(on?'':' out');
 c.innerHTML='<div class="bellav">'+esc(initial(x.employee_name||''))+'</div><div class="belltx"><div class="bellnm">'+esc(x.employee_name||'')+'</div><div class="bellsub"><span class="pill '+(on?'in':'out')+'">'+(on?'حضور':'انصراف')+'</span><span class="t">'+tm(x.at)+'</span>'+(bn?'<span>'+esc(bn)+'</span>':'')+'</div></div><button class="bellx" aria-label="قفل">✕</button>';
 const bx=c.querySelector('.bellx');bx.onclick=()=>{c.remove();if(!w.children.length)w.remove()};
 w.appendChild(c);while(w.children.length>4)w.children[0].remove()}

/* ---- kiosk reminder banner ---- */
async function kioskMsg(){if(!K.code)return;
 try{const r=await rpc('att_kiosk_alert',{p_code:K.code});if(!r||!r.ok||!r.msg)return;
  const m=r.msg;const key='att_msg_'+K.code;const seen=+LS.get(key)||0;if(+m.id<=seen)return;
  const w=document.getElementById('kw');if(!w)return;let d=document.getElementById('kmb');
  if(!d){d=document.createElement('div');d.id='kmb';w.insertBefore(d,w.firstChild)}
  d.style.cssText='background:#FBEBE9;color:#C6302A;border-radius:16px;padding:14px 16px;margin-bottom:10px;font-size:15px;line-height:1.8;font-weight:600';
  d.innerHTML='<div>مطلوب منك تسجل حضورك:</div><div style="font-size:17px;margin-top:4px">'+esc(m.names||'')+'</div><div style="font-size:12px;font-weight:400;margin-top:6px;opacity:.75">من '+esc(m.by||'')+' · '+tm(m.at)+'</div><button class="btn sm gh" id="kmx" style="margin-top:8px;background:#fff">تم، شفت الرسالة</button>';
  const b=document.getElementById('kmx');if(b)b.onclick=()=>{LS.set(key,m.id);d.remove()}
 }catch(_){}}
/* ---- home ---- */
const GREET={owner:'مرحبا دكتور علي ذكاء',cameras:'مرحبا إدارة الكاميرات',branches:'مرحبا مدير الفروع',area:'مرحبا مدير المناطق',branch:'مرحبا مدير الفرع',accounts:'مرحبا المحاسب'};
const MNAME={'daiemdaawa+branches@gmail.com':'أستاذ محمد كمال','daiemdaawa+area@gmail.com':'أستاذ تامر','daiemdaawa+omar@gmail.com':'أستاذ عمر','daiemdaawa+khaled@gmail.com':'أستاذ خالد'};
const mname=e=>MNAME[String(e||'').toLowerCase()]||'';
const greetHTML=()=>{const nm=mname(AUTH&&AUTH.email);if(!nm&&!GREET[ROLE])return '';
 const role=ROLE==='owner'?'رئيس مجلس الإدارة':(RN[ROLE]||'');
 const name=nm||String(GREET[ROLE]).replace('مرحبا ','');
 const face='<div class="gwave" aria-hidden="true"><svg viewBox="0 0 48 48" width="48" height="48"><circle cx="24" cy="24" r="22" fill="rgba(255,255,255,.13)"/><circle cx="17.5" cy="20" r="2.5" fill="#fff"/><circle cx="30.5" cy="20" r="2.5" fill="#fff"/><path class="gsmile" d="M15.5 27.5c2.4 3.9 5.2 5.9 8.5 5.9s6.1-2 8.5-5.9" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg></div>';
 return '<div class="greet">'+face+'<div class="greet-body">'+(role?'<span class="grole">'+esc(role)+'</span>':'')+'<div class="greet-hi">مرحبا</div><div class="greet-name">'+esc(name)+'</div></div></div>'};
async function homeView(){
 const body=document.getElementById('body');body.className='';body.innerHTML='<div class="empty">جاري التحميل…</div>';
 let p;try{p=await rpc('att_report',{p_from:today(),p_to:today(),p_branch:null},true)||[]}catch(_){body.innerHTML='<div class="empty">تعذر تحميل البيانات</div>';return}
 const _sids=((ROLE==='area'||ROLE==='branch')&&MGR&&MGR.branch_ids&&MGR.branch_ids.length)?MGR.branch_ids.map(String):null;
 const act=M.emps.filter(e=>e.active&&(!_sids||_sids.indexOf(String(e.branch_id))>-1)),last=new Map(),seen=new Set();
 p.forEach(x=>{last.set(x.employee_id,x.kind);if(x.kind==='in')seen.add(x.employee_id)});
 const nowIn=e=>last.get(e.id)==='in',did=e=>seen.has(e.id);
 const tot=act.length,now=act.filter(nowIn).length,day=act.filter(did).length;
 const tdy=today(),lvS=new Set();if(M.lv)M.lv.forEach((k,key)=>{const q=key.split('|');if(q[0]===tdy&&k==='leave')lvS.add(q[1])});
 const fIn=new Map();p.forEach(x=>{if(x.kind!=='in')return;const c=fIn.get(x.employee_id);if(!c||new Date(x.at)<new Date(c))fIn.set(x.employee_id,x.at)});
 const lateN=act.filter(e=>{const f=fIn.get(e.id);return f&&e.start_time?lateOf(e.start_time,e.grace_min,f)>0:false}).length;
 const lvN=act.filter(e=>lvS.has(e.id)).length,pendN=act.filter(e=>!did(e)&&!lvS.has(e.id)).length;
 const _hl=ROLE==='area'?'قوة المنطقة':(ROLE==='branch'?'قوة الفرع':'قوة الشركة');
 body.innerHTML=greetHTML()+'<div class="hint" style="margin-top:0">'+fDW.format(new Date())+'</div>'+ST([[tot,_hl,'g sg'],[now,'حاضرون الآن','g'],[lateN,'متأخرون','o'],[pendN,'لم يسجل بعد','b'],[lvN,'في إجازة','b']])+'<div class="sectl">الفروع</div><div class="bgrid">'+M.branches.map(b=>{const be=act.filter(e=>e.branch_id===b.id);const n=be.filter(nowIn).length,d=be.filter(did).length;return '<button class="bcard" data-b="'+b.id+'"><span class="bn" dir="auto">'+esc(b.name)+'</span><span class="bs"><span>قوة الفرع</span> '+be.length+'</span><span class="bp"><span class="pill in">الآن '+n+'</span><span class="pill">اليوم '+d+'</span></span></button>'}).join('')+'</div>';
 body.querySelectorAll('[data-b]').forEach(x=>x.onclick=()=>{const b=x.dataset.b;smQ('t');M.sm.branch=b;M.sm.emp='';M.tab='sum';mShell()});reqBanner(body);if(ROLE==='area')areaDevices(body);
 if(ROLE==='branch'||(ROLE==='area'&&MGR&&MGR.branch_ids&&MGR.branch_ids.length===1)){(async()=>{try{const _b=await rpc('att_my_branch',{},true);if(_b&&_b.name){const _g0=body.querySelector('.greet-name');if(_g0)_g0.textContent=_b.name;const _g1=body.querySelector('.grole');if(_g1)_g1.textContent='مدير فرع';const _r0=body.querySelector('.grole');if(_r0)_r0.textContent='مدير فرع'}if(!_b||!_b.code)return;const _btn=document.createElement('button');_btn.className='btn';_btn.style.marginBottom='14px';_btn.textContent='فتح شاشة تسجيل الحضور · '+_b.name;_btn.onclick=()=>{K.code=String(_b.code);K.branch=_b.name;kiosk(true)};const _s=[].slice.call(body.querySelectorAll('.sectl')).filter(function(x){return x.textContent.trim()==='الفروع'})[0];if(_s)body.insertBefore(_btn,_s);else{const _g=body.querySelector('.greet');if(_g&&_g.parentNode===body)body.insertBefore(_btn,_g.nextSibling);else body.insertBefore(_btn,body.firstChild)}}catch(_){}})()}
 killSplash()}
async function areaDevices(body){return;let ds=[];try{const r=await rpc('att_dev_list',{p_branch:null},true);if(r&&r.ok)ds=(r.devices||[]).filter(d=>!d.revoked_at)}catch(_){return}
 if(!ds.length||!body)return;
 const w=document.createElement('div');w.innerHTML='<div class="sectl">تليفونات فروعك المربوطة</div><div class="grp" style="padding:10px 12px">'+ds.map(d=>'<div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid var(--line)"><span style="flex:1;font-size:14px">'+esc(bName(d.branch_id))+' · '+esc(d.label||'تليفون')+'<span style="display:block;font-size:12px;color:var(--mut)">آخر استخدام '+tm(d.last_seen)+'</span></span><button class="btn sm gh" data-dv="'+d.token+'">فك الربط</button></div>').join('')+'</div>';
 body.appendChild(w);
 w.querySelectorAll('[data-dv]').forEach(x=>x.onclick=async()=>{if(!await confirmBox('فك ربط التليفون ده؟ هيحتاج يكتب كود الفرع من جديد.','فك الربط'))return;try{const r=await rpc('att_dev_revoke',{p_token:x.dataset.dv},true);if(!r||!r.ok){toast('تعذر فك الربط');return}toast('تم فك ربط التليفون');mShell()}catch(_){toast('تعذر فك الربط')}})}
function pkOpen(title,items,cur,cb){const bg=sheet('<h3>'+esc(title)+'</h3><div class="pkl">'+items.map(it=>'<button class="pki'+(String(it.v)===String(cur||'')?' on':'')+'" data-v="'+esc(String(it.v))+'">'+esc(it.label)+'</button>').join('')+'</div><button class="btn gh" id="pkc" style="margin-top:10px">إغلاق</button>');bg.querySelector('#pkc').onclick=function(){bg.close()};bg.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const v=b.dataset.v;bg.close();cb(v)})}
function dpOpen(title,cur,cb){let p=String(cur||today()).split('-'),y=+p[0],m=+p[1];const bg=sheet('<h3>'+esc(title)+'</h3><div id="dph"></div><button class="btn gh" id="dpc" style="margin-top:10px">إغلاق</button>');bg.querySelector('#dpc').onclick=function(){bg.close()};
 const draw=()=>{const first=new Date(Date.UTC(y,m-1,1)),start=(first.getUTCDay()+1)%7,days=new Date(Date.UTC(y,m,0)).getUTCDate();const mo=new Intl.DateTimeFormat(LOC(),{month:'long',year:'numeric',timeZone:'UTC'}).format(first);const cells=[];
  for(let i=0;i<start;i++)cells.push('<span></span>');
  for(let d=1;d<=days;d++){const ds=y+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0');cells.push('<button class="dpd'+(ds===cur?' on':'')+'" data-d="'+ds+'">'+d+'</button>')}
  bg.querySelector('#dph').innerHTML='<div class="dpn"><button class="ico" data-n="-1">‹</button><b>'+mo+'</b><button class="ico" data-n="1">›</button></div><div class="dpg"><span>ح</span><span>ن</span><span>ث</span><span>ر</span><span>خ</span><span>ج</span><span>س</span>'+cells.join('')+'</div>';
  bg.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{m+=+b.dataset.n;if(m<1){m=12;y--}else if(m>12){m=1;y++}draw()});
  bg.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const d=b.dataset.d;bg.close();cb(d)})};draw()}
async function reqBanner(body){let q=[];try{q=await api('/rest/v1/att_leave_requests?select=id,employee_id,day,status,br_ok,ar_ok,created_at&order=created_at.desc&limit=40',{auth:true})||[]}catch(_){return}
 if((ROLE==='area'||ROLE==='branch')&&MGR&&MGR.branch_ids)q=q.filter(x=>{const e=M.all.find(z=>z.id===x.employee_id);return e&&MGR.branch_ids.includes(e.branch_id)});
 const pend=q.filter(x=>x.status==='pending');
 const d=document.createElement('button');
 if(pend.length){d.style.cssText='display:flex;align-items:center;justify-content:space-between;width:100%;border:0;border-radius:18px;padding:16px 18px;margin-bottom:14px;background:var(--orsoft);color:var(--or);font:inherit;font-size:17px;font-weight:700;cursor:pointer';
  d.innerHTML='<span>طلبات إجازة جديدة</span><span style="background:#0E7A52;color:#fff;border-radius:999px;min-width:30px;padding:2px 10px;text-align:center">'+pend.length+'</span>'}
 else{d.style.cssText='display:flex;align-items:center;width:100%;border:0;border-radius:14px;padding:14px 16px;margin-bottom:14px;background:var(--card);color:var(--tx);font:inherit;font-size:16px;font-weight:500;cursor:pointer;text-align:right';
  d.innerHTML='<span style="flex:1">طلبات الإجازة</span><span class="pill">مفيش طلبات جديدة</span><span class="chev" style="color:#D9D9D2;font-size:20px;transform:scaleX(-1)">›</span>'}
 const g=body.querySelector('.greet');if(g&&g.parentNode===body){body.insertBefore(d,g.nextSibling)}else{body.insertBefore(d,body.firstChild)}d.onclick=()=>reqSheet(q)}
function reqSheet(q){const fd=d=>new Intl.DateTimeFormat(LOC(),{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'}).format(new Date(d+'T12:00:00Z'));
 const stx={pending:['بانتظار الموافقة','#3E5C8A'],approved:['تمت الموافقة','#0E7A52'],rejected:['تم الرفض','#C6302A']};
 let bg;const draw=()=>{const pend=q.map((x,i)=>({x,i})).filter(o=>o.x.status==='pending'),hist=q.filter(x=>x.status!=='pending');
  const prow=o=>{const x=o.x,i=o.i;const e=M.all.find(z=>z.id===x.employee_id)||{name:'موظف',branch_id:0};return '<div class="etile" style="cursor:default"><span class="av">'+esc(initial(e.name))+'</span><span class="enm">'+esc(e.name)+'</span><span class="ecd">'+esc(bName(e.branch_id))+'</span><span class="ecd">'+fd(x.day)+'</span>'+(x.br_ok||x.ar_ok?'<span class="ecd">'+(x.br_ok?'مدير الفروع ✓':'')+(x.ar_ok?' مدير المنطقة ✓':'')+'</span>':'')+((RO()||ROLE==='owner')?'':'<span style="display:flex;gap:6px"><button class="btn sm" data-ok="'+i+'" style="background:#0E7A52;width:auto;font-size:12px;padding:6px 10px">موافقة</button><button class="btn sm rd" data-no="'+i+'" style="width:auto;font-size:12px;padding:6px 10px">رفض</button></span>')+'</div>'};
  const hrow=x=>{const e=M.all.find(z=>z.id===x.employee_id)||{name:'موظف',branch_id:0};const st=stx[x.status]||[x.status,'#7A7C72'];return '<div class="etile" style="cursor:default"><span class="av">'+esc(initial(e.name))+'</span><span class="enm">'+esc(e.name)+'</span><span class="ecd">'+esc(bName(e.branch_id))+'</span><span class="ecd">'+fd(x.day)+'</span><span class="pill" style="color:'+st[1]+';font-size:11px;padding:2px 8px">'+st[0]+'</span></div>'};
  bg.querySelector('.sheet').innerHTML='<h3>طلبات الإجازة</h3><div class="sub">'+(RO()?'عرض فقط':'')+'</div>'+(pend.length?'<div class="egrid">'+pend.map(prow).join('')+'</div>':(hist.length?'':'<div class="empty" style="padding:8px 6px 14px;font-size:14px;line-height:1.6">مفيش طلبات جديدة</div>'))+(hist.length?'<div class="sectl">الطلبات السابقة</div><div class="egrid">'+hist.map(hrow).join('')+'</div>':'')+'<div class="err" id="er"></div><button class="btn gh" id="rc" style="margin-top:8px">إغلاق</button>';
  bg.querySelector('#rc').onclick=()=>{bg.close();homeView()};
  const act=async(i,ok)=>{const x=q[i];try{const r=await rpc('att_decide_leave',{p_id:x.id,p_ok:ok},true);
    if(!r||!r.ok){bg.querySelector('#er').textContent=r&&r.err==='scope'?'الطلب ده مش من فروعك':r&&r.err==='role'?'حسابك مش مصرح له بالموافقة':'تعذر الحفظ';return}
    q.splice(i,1);if(r.status==='approved')await loadBase();else if(ok&&r.status==='pending_one')toast('اتسجلت موافقتك، بانتظار الموافقة التانية');draw()}catch(_){bg.querySelector('#er').textContent='تعذر الحفظ'}};
  bg.querySelectorAll('[data-ok]').forEach(b=>b.onclick=()=>act(+b.dataset.ok,true));bg.querySelectorAll('[data-no]').forEach(b=>b.onclick=()=>act(+b.dataset.no,false))};
 bg=sheet('');draw()}

/* ---- owner roster (commitment) ---- */
function rosterView(){
 const body=document.getElementById('body');if(!body)return;
 const from=today().slice(0,8)+'01',to=today();
 body.innerHTML='<div class="empty">جاري التحميل…</div>';
 rpc('att_report',{p_from:addDays(from,-1),p_to:addDays(to,1),p_branch:null},true).then(p=>{
  p=p||[];
  const sv=[M.rp,M.punches,M.rows];M.rp={from:from,to:to,branch:''};M.punches=p;buildRows();const rows=M.rows.slice();[M.rp,M.punches,M.rows]=sv;
  const bd=new Map(),per=new Map();
  rows.forEach(w=>{if(!w.ps.length)return;const st=bd.get(w.bid)||new Set();st.add(w.day);bd.set(w.bid,st);const a=per.get(w.eid)||{d:0,l:0};a.d++;if(w.late)a.l++;per.set(w.eid,a)});
  const emps=M.emps.filter(e=>e.active);
  const elapsed=+today().slice(8,10);const calc=e=>{const a=per.get(e.id)||{d:0,l:0};if(elapsed<3)return{low:1,open:elapsed,d:a.d,l:a.l};return{low:0,open:elapsed,d:a.d,l:a.l,v:Math.max(0,Math.min(100,Math.round(((a.d-0.5*a.l)/elapsed)*100)))}};
  const head='<div style="background:var(--card);border-radius:16px;padding:14px 16px;margin-bottom:12px"><div style="font-size:12px;color:var(--mut)">الفترة</div><b style="font-size:15px">من '+fDW.format(new Date(from+'T12:00:00'))+' لحد النهارده</b></div>';
  const draw=q=>{
   const list=emps.filter(e=>!q||e.name.indexOf(q)>=0).sort((a,b)=>{const sb=id=>(M.branches.find(x=>x.id===id)||{sort:99}).sort;return sb(a.branch_id)-sb(b.branch_id)||a.name.localeCompare(b.name,'ar')});
   body.innerHTML=head+'<div class="kq" style="margin:0 0 10px"><input id="rq" type="search" placeholder="ابحث باسم الموظف" value="'+esc(q||'')+'"></div>'+(list.length?'<div class="egrid">'+list.map(e=>{const c=calc(e);
    const pill=c.low?'<span class="pill" style="background:#F4F4F1;color:#7A7C72">بيانات قليلة</span>':(c.d===0?'<span class="pill" style="background:#FBEBE9;color:#C6302A;font-weight:700">لم يسجل ولا مرة</span>':'<span class="pill" style="background:'+(c.v>=90?'#E6F3EC':c.v>=70?'#EDF1F7':'#FBEBE9')+';color:'+(c.v>=90?'#0E7A52':c.v>=70?'#3E5C8A':'#C6302A')+';font-weight:700"><bdi>'+c.v+'%</bdi></span>');
    return '<div class="etile" style="cursor:default">'+avHtml(e,'av')+'<span class="enm">'+esc(e.name)+'</span><span class="ecd">'+esc(e.job||'بدون وظيفة')+'</span><span class="ecd">'+esc(bName(e.branch_id))+'</span><span class="ecd">حضر '+c.d+' من '+c.open+' يوم</span>'+pill+'</div>'}).join('')+'</div>':'<div class="empty">مفيش نتائج</div>');
   const i=body.querySelector('#rq');if(i){i.oninput=()=>{const v=i.value;const pos=i.selectionStart;draw(v);const ni=document.getElementById('rq');if(ni){ni.focus();try{ni.setSelectionRange(pos,pos)}catch(_){}}}};
  };
  draw('');
 }).catch(()=>{body.innerHTML='<div class="empty">تعذر تحميل البيانات</div>'});
}
/* ---- report ---- */
const PN={t:'اليوم',y:'أمس',w:'آخر ٧ أيام',c:'مخصص'};
function setQ(q){const t=today();M.rp.q=q;if(q==='t')M.rp.from=M.rp.to=t;else if(q==='y')M.rp.from=M.rp.to=addDays(t,-1);else if(q==='w'){M.rp.from=addDays(t,-6);M.rp.to=t}}
async function repView(){
 const r=M.rp;const body=document.getElementById('body');
 body.innerHTML='<div class="seg noprint">'+['t','y','w','c'].map(q=>'<button data-q="'+q+'" class="'+(r.q===q?'on':'')+'">'+PN[q]+'</button>').join('')+'</div><div class="row noprint"><div><label style="margin-top:0">من</label><input type="hidden" id="df" value="'+r.from+'"><button type="button" class="pkb" id="dfb">'+fd(r.from)+'</button></div><div><label style="margin-top:0">إلى</label><input type="hidden" id="dt" value="'+r.to+'"><button type="button" class="pkb" id="dtb">'+fd(r.to)+'</button></div></div><label class="noprint">الفرع</label><div class="noprint">'+pkSel('bs',[{v:'',label:'كل الفروع'}].concat(M.branches.map(function(b){return {v:String(b.id),label:b.name}})),r.branch||'','كل الفروع','الفرع')+'</div><div class="err noprint" id="derr"></div><div id="res"><div class="empty">جاري التحميل…</div></div>';
 const re=()=>{const ft=dateErr(document.getElementById('derr'),document.getElementById('df'),document.getElementById('dt'));if(!ft)return;r.from=ft[0];r.to=ft[1];if(r.to<r.from)r.to=r.from;r.branch=pkVal(body,'bs');r.q='c';repView()};
 ['df','dt'].forEach(function(i){var b=document.getElementById(i+'b');if(b)b.onclick=function(){dpOpen(i==='df'?'من':'إلى',document.getElementById(i).value,function(d){document.getElementById(i).value=d;b.textContent=fd(d);re()})}});
 pkWire(body,'bs',[{v:'',label:'كل الفروع'}].concat(M.branches.map(function(b){return {v:String(b.id),label:b.name}})),function(v){r.branch=v;repView()});
 body.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{if(b.dataset.q==='c'){r.q='c';repView();return}setQ(b.dataset.q);repView()});
 let p;try{p=await rpc('att_report',{p_from:addDays(r.from,-1),p_to:addDays(r.to,1),p_branch:r.branch?+r.branch:null},true)}catch(e){document.getElementById('res').innerHTML='<div class="empty">تعذر تحميل البيانات</div>';return}
 M.punches=p||[];buildRows();drawRep()}
function buildRows(){const r=M.rp,map=new Map(),byEmp=new Map();
 const inR=d=>d>=r.from&&d<=r.to;
 const ensure=p=>{const k=p.day+'|'+p.employee_id;if(!map.has(k)){const e=M.emps.find(x=>x.id===p.employee_id);map.set(k,{day:p.day,eid:p.employee_id,name:p.employee_name,bid:e?e.branch_id:(p.home_branch_id||p.branch_id),req:e?+e.req_hours:10,ps:[],hours:0,pairs:0,open:false})}return map.get(k)};
 M.punches.forEach(x=>{if(!byEmp.has(x.employee_id))byEmp.set(x.employee_id,[]);byEmp.get(x.employee_id).push(x)});
 byEmp.forEach(arr=>{arr.sort((a,b)=>a.at<b.at?-1:1);let open=null;
  arr.forEach(p=>{if(inR(p.day))ensure(p).ps.push(p);
   if(p.kind==='in'){if(open&&inR(open.day))ensure(open).open=true;open=p}
   else if(open){const hrs=(new Date(p.at)-new Date(open.at))/3600000;if(inR(open.day)){const w=ensure(open);w.hours+=hrs;w.pairs++}open=null}});
  if(open&&inR(open.day))ensure(open).open=true});
 if(r.from===r.to){M.emps.filter(e=>e.active&&(!r.branch||String(e.branch_id)===r.branch)).forEach(e=>{const k=r.from+'|'+e.id;if(!map.has(k))map.set(k,{day:r.from,eid:e.id,name:e.name,bid:e.branch_id,req:+e.req_hours,ps:[],hours:0,pairs:0,open:false})})}
 const sort=id=>(M.branches.find(b=>b.id===id)||{sort:99}).sort;
 M.rows=[...map.values()].sort((a,b)=>a.day<b.day?-1:a.day>b.day?1:sort(a.bid)-sort(b.bid)||a.name.localeCompare(b.name,'ar'));
 M.rows.forEach(w=>{{const lk=M.lv&&M.lv.get(w.day+'|'+w.eid);w.leave=lk==='leave';w.absent=lk==='absent'}const ins=w.ps.filter(p=>p.kind==='in'),outs=w.ps.filter(p=>p.kind==='out');w.fin=ins.length?ins[0].at:null;w.lout=outs.length?outs[outs.length-1].at:null;w.diff=w.pairs?w.hours-w.req:null;w.flags=[];{w.pending=!w.ps.length&&!w.leave&&!w.absent&&w.day===today()}
  if(w.open)w.flags.push('ناقص انصراف');
  {const em=M.emps.find(x=>x.id===w.eid);w.late=em&&em.start_time&&w.fin?lateOf(em.start_time,em.grace_min,w.fin):0;}const ob=w.ps.find(p=>p.branch_id!==w.bid);if(ob)w.flags.push('سجّل من فرع '+bName(ob.branch_id))})}
function drawRep(){const r=M.rp,res=document.getElementById('res');if(!res)return;
 const sus=0;const pres=M.rows.filter(w=>w.ps.length).length,abs=M.rows.filter(w=>!w.ps.length&&!w.leave&&!w.pending).length;const multi=r.from!==r.to;
 const th=M.rows.reduce((a,w)=>a+w.hours,0);
 const lateTot=M.rows.reduce((x,w)=>x+(w.late||0),0),lateN=M.rows.filter(w=>w.late).length;let h='<div class="sum" style="margin-top:14px"><div><b>'+pres+'</b><span>'+(multi?'أيام عمل مسجلة':'سجلوا')+'</span></div>'+(multi?'<div><b>'+hm(th)+'</b><span>إجمالي الساعات</span></div>':'<div><b>'+abs+'</b><span>لم يسجلوا</span></div>')+'</div>';
 h+='<div class="row noprint" style="margin-bottom:14px"><button class="btn sm gh" id="xl">تصدير Excel</button><button class="btn sm gh" id="pr">طباعة / PDF</button></div>';
 if(!M.rows.length)h+='<div class="empty">لا توجد تسجيلات في هذه الفترة</div>';
 else h+='<div class="tbl"><div class="tr th" style="grid-template-columns:1.5fr 1fr 1fr 1fr"><span>الموظف</span><span>حضور</span><span>انصراف</span><span>الساعات</span></div>'+M.rows.map((w,i)=>'<div class="tr" data-i="'+i+'" style="grid-template-columns:1.5fr 1fr 1fr 1fr"><span class="n">'+esc(w.name)+'<span class="b">'+esc(bName(w.bid))+(multi?' · <bdi>'+w.day+'</bdi>':'')+'</span>'+(w.flags.length?'<span class="b" style="color:var(--rd)">'+esc(w.flags.join(' · '))+'</span>':'')+'</span><span class="t in '+(w.fin?'':'no')+'">'+(w.fin?tm(w.fin):(w.leave?'<span class="lvb">إجازة</span>':w.pending?'<span class="lvb" style="background:#EEF1F4;color:#7A7C72">لم يسجل بعد</span>':w.absent?'<span class="lvb" style="background:#FBEBE9;color:#C6302A">غياب</span>':(RO()?'—':'<span class="addc" data-a="in">＋ حضور</span>')))+'</span><span class="t out '+(w.lout?'':'no')+'">'+(w.lout?tm(w.lout):((w.leave||w.absent)&&!w.fin?'':(RO()?'—':'<span class="addc" data-a="out">＋ انصراف</span>')))+'</span><span class="t '+(w.pairs?'':'no')+'">'+(w.pairs?hm(w.hours)+'<span class="b" style="color:'+(w.diff<0?'var(--rd)':'var(--gr2)')+'">'+sg(w.diff)+'</span>':'—')+'</span></div>').join('')+'</div>';
 res.innerHTML=h;
 res.querySelectorAll('.tr[data-i]').forEach(t=>t.onclick=()=>rowSheet(M.rows[+t.dataset.i]));
 res.querySelectorAll('.addc').forEach(c=>c.onclick=e=>{e.stopPropagation();const w=M.rows[+c.closest('.tr').dataset.i];const bg=sheet('');manualForm(bg,w,c.dataset.a)});
 const syncR=()=>{const ft=dateErr(document.getElementById('derr'),document.getElementById('df'),document.getElementById('dt'));if(!ft)return false;if(ft[0]!==r.from||ft[1]!==r.to){toast('التاريخ اتغير، بحدّث البيانات الأول');re();return false}return true};
 const x=document.getElementById('xl');if(x)x.onclick=()=>{if(syncR())exportXlsx()};const p=document.getElementById('pr');if(p)p.onclick=()=>{if(syncR())window.print()}}
function phTxt(p){return ''}
function flagTxt(p){const b=M.branches.find(x=>x.id===p.branch_id)||{};if(p.flag!=='manual'&&p.photo!==undefined)return phTxt(p)+flagTxt2(p);return flagTxt2(p)}
function flagTxt2(p){
 if(p.flag==='manual')return'<span class="pill">يدوي</span>';
 return ''}
  function manualForm(bg,w,kind){if(RO())return;
 const chips=k=>(k==='in'?['07:00','08:00','09:00','10:00']:['17:00','18:00','19:00','20:00','21:00']).map(t=>'<button type="button" class="tq" data-t="'+t+'">'+tm('2026-01-01T'+t+':00+02:00').replace(/^0/,'')+'</button>').join('');
 const dr=()=>{bg.querySelector('.sheet').innerHTML='<h3>إضافة '+(kind==='in'?'حضور':'انصراف')+' يدوي</h3><div class="sub">'+esc(w.name)+' · <bdi>'+w.day+'</bdi></div><div class="seg" id="kd"><button type="button" data-k="in" class="'+(kind==='in'?'on':'')+'">حضور</button><button type="button" data-k="out" class="'+(kind==='out'?'on':'')+'">انصراف</button></div><label>الساعة</label><div class="tpick"><span>اضغط هنا لتحديد الوقت</span><b id="tv">--:--</b><input type="hidden" id="mt"><button type="button" class="pkb" id="mtb">اختر الوقت</button></div><div class="hint" style="margin:6px 0">أو اختار وقت سريع:</div><div class="tqs">'+chips(kind)+'<button type="button" class="tq" data-t="now">الآن</button></div><div class="err" id="me"></div><button class="btn" id="ms">حفظ</button>';
  const MQ=sel=>bg.querySelector(sel);
  const show=()=>{const mt=MQ('#mt'),tv=MQ('#tv'),b=MQ('#mtb');if(!mt||!tv)return;tv.textContent=mt.value?tm('2026-01-01T'+mt.value+':00+02:00'):'--:--';tv.classList.toggle('set',!!mt.value);if(b)b.textContent=mt.value||'اختر الوقت'};
  const wireMt=()=>{const mt=MQ('#mt'),b=MQ('#mtb');if(!mt||!b)return;mt.oninput=mt.onchange=show;b.onclick=function(){pkOpen('الوقت',TIMOITS(mt.value),mt.value,function(v){mt.value=v;show()})}};
  wireMt();
  bg.querySelectorAll('.tq').forEach(b=>b.onclick=()=>{const mt=MQ('#mt');if(!mt)return;if(b.dataset.t==='now'){const n=new Date(new Date().toLocaleString('en-US',{timeZone:'Africa/Cairo'}));mt.value=String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0')}else mt.value=b.dataset.t;show()});
  bg.querySelectorAll('#kd button').forEach(b=>b.onclick=()=>{kind=b.dataset.k;const v=MQ('#mt').value;dr();MQ('#mt').value=v;wireMt();show()});
  bg.querySelector('#ms').onclick=async()=>{const t=MQ('#mt').value;if(!t){bg.querySelector('#me').textContent='اضغط على المربع الأزرق واختار الساعة';return}
   try{await rpc('att_add_punch',{p_employee:w.eid,p_day:w.day,p_time:t,p_kind:kind},true);bg.close();toast('تمت الإضافة');repView()}catch(_){bg.querySelector('#me').textContent='تعذر الحفظ'}}};
 dr()}
function rowSheet(w){
 const draw=(bg)=>{bg.querySelector('.sheet').innerHTML='<h3>'+esc(w.name)+'</h3><div class="sub">'+esc(bName(w.bid))+' · <bdi>'+w.day+'</bdi> · المطلوب '+hm(w.req)+' ساعة'+(w.pairs?' · الفعلي '+hm(w.hours)+' ('+sg(w.diff)+')':'')+'</div>'+(w.ps.length?'<div class="grp">'+w.ps.map(p=>'<div class="gr" style="cursor:default;flex-wrap:wrap">'+''+'<span class="k pl" style="border:0;padding:0"><span class="k '+p.kind+'">'+(p.kind==='in'?'حضور':'انصراف')+'</span></span><span class="t" style="flex:1">'+tm(p.at)+'</span><button class="btn sm rd" data-d="'+p.id+'">حذف</button><div style="flex-basis:100%;font-size:13px;color:var(--mut)">'+(p.branch_id!==w.bid?'من تليفون فرع '+esc(bName(p.branch_id))+' · ':'')+flagTxt(p)+'</div></div>').join('')+'</div>':'<div class="empty" style="padding:14px">لا توجد تسجيلات</div>')+'<button class="btn gh" id="am">إضافة تسجيل يدوي</button><div style="height:8px"></div><button class="btn gh" id="cl" style="background:var(--soft);color:var(--tx)">إغلاق</button>';
  bg.querySelector('#cl').onclick=function(){bg.close()};
  bg.querySelectorAll('[data-d]').forEach(b=>b.onclick=async()=>{if(!await confirmBox('حذف هذا التسجيل؟ لا يمكن التراجع.','حذف'))return;try{await api('/rest/v1/att_punches?id=eq.'+b.dataset.d,{method:'DELETE',auth:true});toast('تم الحذف');bg.close();await repView()}catch(_){toast('تعذر الحذف')}});
  if(RO()){bg.querySelectorAll('[data-d]').forEach(x=>x.remove());const am=bg.querySelector('#am');if(am)am.remove();return}bg.querySelector('#am').onclick=()=>manualForm(bg,w,'in')};
 const bg=sheet('');const go=()=>draw(bg);signPhotos((w.ps||[]).map(p=>p.photo)).then(go).catch(go)}

/* ---- accounts summary ---- */
M.sm={q:'m',from:null,to:null,branch:'',emp:'',rows:[]};
function smQ(q){const t=today(),s=M.sm;s.q=q;if(q==='t')s.from=s.to=t;else if(q==='w'){s.from=addDays(t,-6);s.to=t}else if(q==='m'){s.from=t.slice(0,8)+'01';s.to=t}else if(q==='p'){const d=new Date(t.slice(0,8)+'01T12:00:00Z');d.setUTCDate(0);const e=d.toISOString().slice(0,10);s.from=e.slice(0,8)+'01';s.to=e}}
const SQN={t:'اليوم',w:'٧ أيام',m:'هذا الشهر',p:'الشهر الماضي'};
async function sumView(){setTimeout(fitStatNums,120);
 const s=M.sm;if(!s.from)smQ('m');const body=document.getElementById('body');
 const emps=M.emps.filter(e=>!s.branch||String(e.branch_id)===s.branch);
 if(s.emp&&!emps.some(e=>e.id===s.emp))s.emp='';
 body.innerHTML='<div class="seg noprint">'+['t','w','m','p'].map(q=>'<button data-q="'+q+'" class="'+(s.q===q?'on':'')+'">'+SQN[q]+'</button>').join('')+'</div><div class="row"><div><label style="margin-top:0">من</label><button class="pkb" id="dfb">'+fdS(s.from)+'</button><input type="date" id="df" value="'+s.from+'" style="display:none"></div><div><label style="margin-top:0">إلى</label><button class="pkb" id="dtb">'+fdS(s.to)+'</button><input type="date" id="dt" value="'+s.to+'" style="display:none"></div></div><label>الفرع</label><button class="pkb" id="bsb">'+esc(s.branch?((M.branches.find(b=>String(b.id)===String(s.branch))||{}).name||'كل الفروع'):'كل الفروع')+'</button><select id="bs" style="display:none"><option value="">كل الفروع</option>'+M.branches.map(b=>'<option value="'+b.id+'" '+(String(b.id)===s.branch?'selected':'')+'>'+esc(b.name)+'</option>').join('')+'</select><label>الموظف</label><button class="pkb" id="esb">'+esc(s.emp?((emps.find(e=>e.id===s.emp)||{}).name||'كل الموظفين'):'كل الموظفين')+'</button><select id="es" style="display:none"><option value="">كل الموظفين</option>'+emps.map(e=>'<option value="'+e.id+'" '+(e.id===s.emp?'selected':'')+'>'+esc(e.name)+'</option>').join('')+'</select><div class="err" id="derr"></div><div id="sres"><div class="empty">جاري التحميل…</div></div>';
 const re=()=>{const ft=dateErr(document.getElementById('derr'),document.getElementById('df'),document.getElementById('dt'));if(!ft)return;s.from=ft[0];s.to=ft[1];if(s.to<s.from)s.to=s.from;s.branch=document.getElementById('bs').value;s.emp=document.getElementById('es').value;s.q='c';sumView()};
 ['df','dt','bs','es'].forEach(i=>document.getElementById(i).onchange=re);
 document.getElementById('dfb').onclick=()=>dpOpen('من',s.from,d=>{document.getElementById('df').value=d;re()});
 document.getElementById('dtb').onclick=()=>dpOpen('إلى',s.to,d=>{document.getElementById('dt').value=d;re()});
 document.getElementById('bsb').onclick=()=>pkOpen('الفرع',[{v:'',label:'كل الفروع'}].concat(M.branches.map(b=>({v:String(b.id),label:b.name}))),s.branch,v=>{document.getElementById('bs').value=v;re()});
 document.getElementById('esb').onclick=()=>pkOpen('الموظف',[{v:'',label:'كل الموظفين'}].concat(emps.map(e=>({v:e.id,label:e.name}))),s.emp,v=>{document.getElementById('es').value=v;re()});
 body.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{smQ(b.dataset.q);sumView()});
 let p;try{p=await rpc('att_report',{p_from:addDays(s.from,-1),p_to:addDays(s.to,1),p_branch:s.branch?+s.branch:null},true)||[]}catch(_){document.getElementById('sres').innerHTML='<div class="empty">تعذر تحميل البيانات</div>';return}
 const sv=[M.rp,M.punches,M.rows];M.rp={from:s.from,to:s.to,branch:s.branch};M.punches=p;buildRows();const rows=M.rows.slice();[M.rp,M.punches,M.rows]=sv;
 s.rows=rows;const agg=new Map();
 emps.filter(e=>!s.emp||e.id===s.emp).forEach(e=>agg.set(e.id,{e,days:0,h:0,req:0,n:0,lm:0,ln:0}));
 rows.forEach(w=>{if(!w.ps.length)return;let a=agg.get(w.eid);if(!a){if(s.emp)return;const e=M.emps.find(x=>x.id===w.eid)||{id:w.eid,name:w.name,branch_id:w.bid};a={e,days:0,h:0,req:0,n:0,lm:0,ln:0};agg.set(w.eid,a)}a.n++;if(w.pairs){a.days++;a.h+=w.hours;a.req+=w.req}if(w.late){a.lm+=w.late;a.ln++}});
 M.lv&&M.lv.forEach((k,key)=>{if(k!=='absent')return;const [d,id]=key.split('|');if(d<s.from||d>s.to)return;const a=agg.get(id);if(!a||rows.some(w=>w.eid===id&&w.day===d&&w.pairs))return;a.req+=(+a.e.req_hours||0)});
 const list=[...agg.values()].filter(a=>a.e.active!==false||a.n).sort((a,b)=>{const sb=id=>(M.branches.find(x=>x.id===id)||{sort:99}).sort;return sb(a.e.branch_id)-sb(b.e.branch_id)||a.e.name.localeCompare(b.e.name,'ar')});
 const th=list.reduce((x,a)=>x+a.h,0),tr=list.reduce((x,a)=>x+a.req,0),act=list.filter(a=>a.n).length;
 const tlm=list.reduce((x,a)=>x+a.lm,0),tln=list.reduce((x,a)=>x+a.ln,0);
 const scope=s.emp?'الموظف المحدد':s.branch?'فرع '+bName(+s.branch):'كل الموظفين';
 let h=ST([[hm(tr),'التارجت الشهري','b','ساعة:دقيقة'],[hm(th),'الحضور الفعلي','g','ساعة:دقيقة'],[(tr?hm(Math.abs(th-tr)):'—'),(tr?(th>=tr?'زيادة عن التارجت':'عجز عن التارجت'):'الفرق'),(th>=tr?'g':'r'),(tr?'ساعة:دقيقة':'')],[list.length,'عدد الموظفين','b','موظف']])+(CAM()?'':'<div class="row" style="margin-bottom:8px"><button class="btn sm gh" id="xa">تصدير Excel</button><button class="btn sm gh" id="mr">تقرير شهري</button></div>')+'<div class="hint" style="text-align:center">ملف واحد فيه ملخص + شيت لكل موظف · <bdi>'+fdS(s.from)+'</bdi> إلى <bdi>'+fdS(s.to)+'</bdi></div><div class="sectl">ساعات كل موظف</div>';
 h+=list.length?'<div class="egrid">'+list.map(a=>'<button class="etile" data-e="'+a.e.id+'">'+avHtml(a.e,'av')+'<span class="enm">'+esc(a.e.name)+'</span><span class="ecd">'+esc(bName(a.e.branch_id))+'</span><span class="pill '+(a.days?'in':'')+'" style="font-size:13px"><bdi>'+(a.days?hm(a.h):'—')+'</bdi></span><span class="ecd">التارجت '+hm(a.req)+(a.days?' · '+(a.h>=a.req?'زيادة ':'عجز ')+hm(Math.abs(a.h-a.req)):'')+'</span></button>').join('')+'</div>':'<div class="empty">لا توجد بيانات</div>';
 const R=document.getElementById('sres');R.innerHTML=h;
 const syncS=()=>{const ft=dateErr(document.getElementById('derr'),document.getElementById('df'),document.getElementById('dt'));if(!ft)return false;if(ft[0]!==s.from||ft[1]!==s.to){toast('التاريخ اتغير، بحدّث البيانات الأول');re();return false}return true};
 const dl=(eid,nm)=>{if(!syncS())return;const rs=rows.filter(w=>!eid||w.eid===eid);if(!rs.length){toast('لا توجد تسجيلات في هذه الفترة');return}exportXlsx(rs,s,nm?'attendance-'+nm.replace(/\s+/g,'_'):'attendance-all')};
 const xa=document.getElementById('xa');if(xa)xa.onclick=()=>dl(s.emp,null);
 const mrb=document.getElementById('mr');if(mrb)mrb.onclick=()=>monthReportSheet();
 R.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{const a=agg.get(b.dataset.e),e=a.e;const rs=rows.filter(w=>w.eid===e.id);
  const bg=sheet('<h3>'+esc(e.name)+'</h3><div class="sub">'+esc(bName(e.branch_id))+' · <bdi>'+fdS(s.from)+'</bdi> إلى <bdi>'+fdS(s.to)+'</bdi></div>'+ST([[hm(a.req),'التارجت الشهري','b','ساعة:دقيقة'],[hm(a.h),'الحضور الفعلي','g','ساعة:دقيقة'],[(a.days?hm(Math.abs(a.h-a.req)):'—'),(a.days?(a.h>=a.req?'زيادة عن التارجت':'عجز عن التارجت'):'الفرق'),(a.h>=a.req?'g':'r'),(a.days?'ساعة:دقيقة':'')],[a.days,'أيام الحضور','b','يوم']])+(rs.length?'<div class="sectl" style="margin-top:14px">الأيام</div><div class="dayrow">'+rs.map(w=>{const dd=new Date(w.day+'T12:00:00Z');return '<div class="daycard'+(w.pairs?'':' miss')+'"><div class="dwk">'+dayWk.format(dd)+'</div><div class="dnum">'+(+w.day.slice(8,10))+'</div><div class="dmo">'+dayMo.format(dd)+'</div><div class="dtm"><span>'+(w.fin?tm(w.fin):'—')+'</span><span>'+(w.lout?tm(w.lout):'—')+'</span></div><div class="dhr pill '+(w.pairs?'in':'out')+'"><bdi>'+(w.pairs?hm(w.hours):'ناقص')+'</bdi>'+(w.pairs?'<i>ساعات</i>':'')+'</div></div>'}).join('')+'</div>':'<div class="empty">لا توجد تسجيلات</div>')+(CAM()?'':'<button class="btn sm gh" id="xe" style="display:block;margin:14px auto 0">تصدير Excel لـ '+esc(e.name)+'</button>')+'<button class="btn gh" id="cl" style="margin-top:8px">إغلاق</button>');
  bg.querySelector('#cl').onclick=function(){bg.close()};const xe=bg.querySelector('#xe');if(xe)xe.onclick=()=>dl(e.id,e.name)})}

/* ---- auto-delete punch photos older than 90 days (owner, once a day; records and hours stay) ---- */
async function pruneOld(force){
 if(RO())return 'ro';if(!force&&Date.now()-(+LS.get('att_prune')||0)<864e5)return 'skip';LS.set('att_prune',Date.now());let n=0;
 try{const cut=new Date(Date.now()-90*864e5).toISOString();
  for(let i=0;i<5;i++){
   const rows=(await api('/rest/v1/att_punches?select=id,photo&at=lt.'+cut+'&or=(photo.like.f_*,photo.like.m_*)&limit=200',{auth:true}))||[];
   const todo=rows.filter(r=>r.photo&&r.photo.length>3&&/^[fm]_/.test(r.photo));if(!todo.length)break;
   await api('/storage/v1/object/att-photos',{method:'DELETE',auth:true,body:{prefixes:todo.map(r=>r.photo)}});
   for(const k of ['f','m']){const ids=todo.filter(r=>r.photo[0]===k).map(r=>r.id);if(ids.length)await api('/rest/v1/att_punches?id=in.('+ids.join(',')+')',{method:'PATCH',auth:true,body:{photo:k}})}
   n+=todo.length;if(todo.length<200)break}
 }catch(e){LS.del('att_prune');return 'err '+e.message}
 return 'deleted '+n}

/* ---- users & permissions (owner) ---- */
const RN={owner:'مالك',branches:'مدير فروع',area:'مدير منطقة',branch:'مدير فرع',accounts:'حسابات',cameras:'إدارة الكاميرات'};
async function usrView(){
 if(RO()||ROLE!=='owner')return;const body=document.getElementById('body');
 const wrap=document.createElement('div');wrap.innerHTML='<div class="row"><button class="btn sm" id="ua">+ إضافة مستخدم</button></div><div id="ul"><div class="empty">جاري التحميل…</div></div>';
 while(wrap.firstChild)body.appendChild(wrap.firstChild);
 const me=((AUTH&&AUTH.email)||'').toLowerCase();let L=[];
 const draw=async()=>{try{L=await api('/rest/v1/att_managers?select=*&order=email',{auth:true})||[]}catch(_){document.getElementById('ul').innerHTML='<div class="empty">تعذر التحميل</div>';return}
  document.getElementById('ul').innerHTML='<div class="egrid">'+L.map(u=>'<button class="etile" data-u="'+esc(u.email)+'"><span class="av">'+esc(mname(u.email)?initial(mname(u.email)):(u.email[0]||'?').toUpperCase())+'</span>'+(mname(u.email)?'<span class="enm">'+esc(mname(u.email))+'</span>':'')+'<span class="ecd" style="direction:ltr;text-align:center;overflow-wrap:anywhere;font-size:11px;font-weight:600;color:var(--tx)">'+esc(u.email)+'</span><span class="pill '+(u.role==='owner'?'in':'')+'" style="font-size:11px;padding:2px 8px">'+esc(RN[u.role]||u.role)+'</span>'+(u.email.toLowerCase()===me?'<span class="ecd">أنت</span>':'')+'</button>').join('')+'</div>';
  document.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>edit(L.find(x=>x.email===b.dataset.u)))};
 const seg=r=>'<div class="seg" id="rs" style="flex-wrap:wrap">'+['owner','branches','area','accounts','cameras'].map(k=>'<button type="button" data-r="'+k+'" class="'+(r===k?'on':'')+'">'+RN[k]+'</button>').join('')+'</div><div id="bsel" style="display:none"><label>فروع مدير المنطقة</label><div class="grp">'+M.branches.map(b=>'<label class="gr" style="cursor:pointer;min-height:44px;font-size:15px"><input type="checkbox" data-br="'+b.id+'" style="width:20px;height:20px"> '+esc(b.name)+'</label>').join('')+'</div></div>';
 const syncB=bg=>{const on=roleOf(bg)==='area';const d=bg.querySelector('#bsel');if(d)d.style.display=on?'':'none'};
 const bindSeg=bg=>{bg.querySelectorAll('#rs button').forEach(b=>b.onclick=()=>{bg.querySelectorAll('#rs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');syncB(bg)});syncB(bg)};
 const brIdsOf=bg=>[...bg.querySelectorAll('#bsel [data-br]:checked')].map(x=>+x.dataset.br);
 const setBrIds=(bg,ids)=>{bg.querySelectorAll('#bsel [data-br]').forEach(x=>x.checked=(ids||[]).includes(+x.dataset.br))};
 const roleOf=bg=>bg.querySelector('#rs .on').dataset.r;
 const edit=u=>{const self=u.email.toLowerCase()===me;sheet('<h3 style="direction:ltr;text-align:right">'+esc(u.email)+'</h3><div class="sub">'+(self?'ده حسابك. مينفعش تغيّر صلاحيتك أو تمسح نفسك.':'غيّر الصلاحية أو امسح المستخدم')+'</div>'+(self?'':seg(u.role)+'<button class="btn" id="sv" style="margin-top:14px">حفظ</button><button class="btn rd" id="dl" style="margin-top:8px">حذف المستخدم</button>')+'<button class="btn gh" id="cl" style="margin-top:8px">إغلاق</button><div class="hint" id="er" style="color:var(--rd)"></div>',(bg,close)=>{
   bg.querySelector('#cl').onclick=function(){close()};if(self)return;bindSeg(bg);if(u.role==='area')setBrIds(bg,u.branch_ids);
   bg.querySelector('#sv').onclick=async()=>{const rl=roleOf(bg);if(rl==='area'&&!brIdsOf(bg).length){bg.querySelector('#er').textContent='اختار فرع واحد على الأقل لمدير المنطقة';return}try{await api('/rest/v1/att_managers?email=eq.'+encodeURIComponent(u.email),{method:'PATCH',auth:true,body:{role:rl,branch_ids:rl==='area'?brIdsOf(bg):null}});close();toast('تم الحفظ');draw()}catch(_){bg.querySelector('#er').textContent='تعذر الحفظ'}};
   bg.querySelector('#dl').onclick=async()=>{if(!await confirmBox('حذف '+u.email+'؟ مش هيقدر يدخل تاني.','حذف'))return;try{await api('/rest/v1/att_managers?email=eq.'+encodeURIComponent(u.email),{method:'DELETE',auth:true});close();toast('تم الحذف');draw()}catch(_){toast('تعذر الحذف')}}})};
 document.getElementById('ua').onclick=()=>sheet('<h3>مستخدم جديد</h3><div class="sub">اكتب الإيميل واختار الصلاحية</div><label>الإيميل</label><input id="em" type="email" dir="ltr" placeholder="name@gmail.com" autocomplete="off">'+'<label>الصلاحية</label>'+seg('accounts')+'<button class="btn" id="sv" style="margin-top:14px">إضافة</button><button class="btn gh" id="cl" style="margin-top:8px">إلغاء</button><div class="hint" id="er" style="color:var(--rd)"></div>',(bg,close)=>{
  bg.querySelector('#cl').onclick=function(){close()};bindSeg(bg);
  bg.querySelector('#sv').onclick=async()=>{const e=bg.querySelector('#em').value.trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)){bg.querySelector('#er').textContent='اكتب إيميل صحيح';return}
   const rl=roleOf(bg);if(rl==='area'&&!brIdsOf(bg).length){bg.querySelector('#er').textContent='اختار فرع واحد على الأقل لمدير المنطقة';return}
   try{await api('/rest/v1/att_managers',{method:'POST',auth:true,body:{email:e,role:rl,branch_ids:rl==='area'?brIdsOf(bg):null}});close();draw();sheet('<div class="bigav" style="background:var(--grsoft);color:var(--gr2)">✓</div><h3>اتضاف</h3><div class="sub" style="line-height:1.8">الإيميل <bdi>'+esc(e)+'</bdi> اتسجّل بصلاحية '+esc(RN[roleOf(bg)])+'.<br>باقي خطوة واحدة: إنشاء كلمة السر. كلّم المساعد على واتساب وقوله "اعمل حساب للإيميل ده"، وكلمة السر هتوصلك برابط آمن (مش في المحادثة).</div><button class="btn" id="ok">تمام</button>',(b2,c2)=>{b2.querySelector('#ok').onclick=c2})}
   catch(_){bg.querySelector('#er').textContent='الإيميل موجود بالفعل أو تعذر الحفظ'}}});
 draw()}
/* ---- employees ---- */
const JOBS=['مدير منطقة','مدير فروع','مدير فرع','سيلز أول','سيلز تاني'];const NOATT=['مدير منطقة','مدير فروع'];const hasAtt=j=>!NOATT.includes(j);
const JOBITEMS=JOBS.map(function(x){return {v:x,label:x}}).concat([{v:'x',label:'أخرى'}]);
function jobFields(j){const o=j&&!JOBS.includes(j);return '<label>الوظيفة</label>'+pkSel('jb',JOBITEMS,(j?(JOBS.includes(j)?j:'x'):''),'اختر الوظيفة','الوظيفة')+'<input id="jx" placeholder="اكتب الوظيفة" value="'+(o?esc(j):'')+'" style="'+(o?'':'display:none')+'">'}
function jobBind(bg){const x=bg.querySelector('#jx');const hb=bg.querySelector('#hb');const tg=function(){const v=pkVal(bg,'jb');if(hb)hb.style.display=NOATT.includes(v)?'none':''};pkWire(bg,'jb',JOBITEMS,function(v){x.style.display=v==='x'?'':'none';if(v==='x')x.focus();tg()});tg()}
const jobVal=bg=>{const v=pkVal(bg,'jb');return v==='x'?(bg.querySelector('#jx').value.trim()||null):(v||null)};
const subLine=e=>[e.job,e.emp_code||e.code].filter(Boolean).join(' · ');
const JCOL={'مدير منطقة':['#EDF1F7','#3E5C8A'],'مدير فروع':['#E6F3EC','#0E7A52'],'مدير فرع':['#E6F3EC','#0E7A52'],'سيلز أول':['#EDF1F7','#3E5C8A'],'سيلز تاني':['#EDF1F7','#3E5C8A'],'أخرى':['#F4F4F1','#7A7C72']};
const JDARK={'مدير منطقة':['#16211C','#7A9AC8'],'مدير فروع':['#0B3B2C','#2FA46B'],'مدير فرع':['#0c2812','#2FA46B'],'سيلز أول':['#12140F','#3E5C8A'],'سيلز تاني':['#0B3B2C','#7A9AC8'],'أخرى':['#25312A','#D9D9D2']};
const jobPill=j=>{if(!j)return '';const c=JCOL[j]||JCOL['أخرى'];const d=JDARK[j]||JDARK['أخرى'];return '<span class="jp" style="--jb:'+c[0]+';--jf:'+c[1]+';--jbd:'+d[0]+';--jfd:'+d[1]+'">'+esc(j)+'</span>'};
const jobLine=e=>{const cd=e.emp_code||e.code;const p=jobPill(e.job);if(!p&&!cd)return '';return '<small style="display:block;font-size:12px;color:var(--mut);font-weight:400;margin-top:2px">'+p+(p&&cd?' ':'')+(cd?esc(String(cd)):'')+'</small>'};
const dupMsg=err=>/duplicate|unique|23505/i.test(String(err&&(err.message||err)))?'الكود مستخدم لموظف آخر':'تعذر الحفظ';

/* ---- accountant: employee detail screen (read only) ---- */
let AD={eid:null,m:null};
const arM=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const mLabel=m=>arM[+m.slice(5,7)-1]+' '+m.slice(0,4);
const mAdd=(m,n)=>{const y=+m.slice(0,4),mo=+m.slice(5,7)+n;const d=new Date(Date.UTC(y,mo-1,1));return d.toISOString().slice(0,7)};
async function accDetail(eid,month){
 const body=document.getElementById('body');const e=M.all.find(x=>x.id===eid);if(!e)return;
 const cm=month||AD.m||today().slice(0,7);AD.m=cm;AD.eid=eid;
 const from=cm+'-01';const lastDay=new Date(Date.UTC(+cm.slice(0,4),+cm.slice(5,7),0)).toISOString().slice(0,10);
 const to=(cm===today().slice(0,7))?today():(lastDay<today()?lastDay:today());
 body.innerHTML='<button class="btn sm gh" id="bk2" style="margin-bottom:12px">‹ رجوع للموظفين</button><div class="hero" style="padding:6px 8px 10px">'+avHtml(e,'bigav')+'<h2 style="font-size:24px;margin:6px 0 2px">'+esc(e.name)+'</h2><div class="hint" style="margin:0">'+esc(bName(e.branch_id))+(e.job?' · '+esc(e.job):'')+'</div></div><div class="grp" style="padding:10px 12px"><div class="row" style="align-items:center"><button class="btn sm gh" id="pm">‹</button><div style="flex:1;text-align:center;font-weight:700" id="mlb">'+mLabel(cm)+'</div><button class="btn sm gh" id="nm">›</button></div></div><div id="adbody"><div class="hint" style="text-align:center">جارٍ التحميل…</div></div>';
 document.getElementById('bk2').onclick=()=>{AD.eid=null;mShell()};
 document.getElementById('pm').onclick=()=>accDetail(eid,mAdd(cm,-1));
 const nb=document.getElementById('nm');nb.disabled=cm>=today().slice(0,7);nb.onclick=()=>accDetail(eid,mAdd(cm,1));
 let p=[];try{p=await rpc('att_report',{p_from:addDays(from,-1),p_to:addDays(to,1),p_branch:null},true)||[]}catch(_){}
 const sv=[M.rp,M.punches,M.rows];M.rp={from,to,branch:''};M.punches=p;buildRows();const rows=M.rows.filter(w=>w.eid===eid).sort((a,b)=>a.day<b.day?1:-1);[M.rp,M.punches,M.rows]=sv;
 const d=document.getElementById('adbody');if(!d)return;
 const pairs=rows.filter(w=>w.pairs);
 const h=pairs.reduce((x,w)=>x+w.hours,0);
 let req=pairs.reduce((x,w)=>x+w.req,0);
 M.lv&&M.lv.forEach((k,key)=>{if(k!=='absent')return;const [dd,id]=key.split('|');if(id!==eid||dd<from||dd>to)return;if(rows.some(w=>w.day===dd&&w.pairs))return;req+=(+e.req_hours||0)});
 const lm=rows.reduce((x,w)=>x+(w.late||0),0),ln=rows.filter(w=>w.late).length;
 const diff=h-req;
 const stats='<div class="stats"><div class="st g"><b>'+pairs.length+'</b><span>يوم حضور</span></div><div class="st b"><b>'+hm(h)+'</b><span>إجمالي الساعات</span></div><div class="st '+(diff<0?'o':'g')+'"><b>'+sg(diff)+'</b><span>'+(diff<0?'نقص عن المطلوب':'زيادة عن المطلوب')+'</span></div>'+''+'</div>';
 const dayRow=w=>'<div class="gr" style="cursor:default;flex-wrap:wrap;min-height:56px"><span class="nm" style="flex:1"><bdi style="font-weight:600">'+fDW.format(new Date(w.day+'T12:00:00'))+'</bdi><span style="display:block;font-size:12px;color:var(--mut);font-weight:400">'+(w.pairs?('حضور '+tm(w.fin)+' · انصراف '+tm(w.lout)):(w.fin?'حضور '+tm(w.fin)+' · انصراف —':'مفيش تسجيل'))+'</span></span><span class="pill '+(w.pairs?'in':'out')+'"><bdi>'+(w.pairs?hm(w.hours):'ناقص')+'</bdi></span><button class="btn sm gh" data-sum="'+w.day+'">ملخص</button></div>';
 d.innerHTML=stats+'<div class="sectl">أيام الشهر</div>'+(rows.length?'<div class="grp">'+rows.map(dayRow).join('')+'</div>':'<div class="empty">مفيش تسجيلات في الشهر ده</div>')+'<div class="hint" style="text-align:center">عرض فقط</div>';
 d.querySelectorAll('[data-sum]').forEach(b=>b.onclick=()=>monthSheet(e));
}

function empView(){const body=document.getElementById('body');
 if(!M.branches||!M.branches.length){body.innerHTML='<div class="empty">جاري التحميل…</div>';loadBase().then(function(){empView()}).catch(function(){body.innerHTML='<div class="empty">تعذر التحميل</div>'});return}
 if(!M.eb)M.eb=String(M.branches[0].id);
 const list=M.all.filter(e=>String(e.branch_id)===M.eb);
 const BRITEMS=M.branches.map(function(b){return {v:String(b.id),label:b.name+' ('+M.all.filter(function(e){return e.branch_id===b.id&&e.active}).length+')'}});
 body.innerHTML='<label style="margin-top:0">الفرع</label>'+pkSel('eb',BRITEMS,M.eb,'اختر الفرع','الفرع')+(ROLE!=='owner'?'<div class="hint">عرض فقط</div>':'<div class="row" style="margin:14px 0"><button class="btn sm" id="ad">+ إضافة موظف</button><button class="btn sm gh" id="bkm">إضافة عدة أسماء</button></div>')+'<div id="el">'+(list.length?'<div class="egrid">'+list.map(e=>'<button class="etile" data-id="'+e.id+'" style="'+(e.active?'':'opacity:.5')+'">'+avHtml(e,'av')+'<span class="enm">'+esc(e.name)+'</span><span class="ecd">'+esc(e.job||'بدون وظيفة')+' · كود '+esc(e.emp_code||'—')+'</span><span class="pill" style="font-size:11px;padding:2px 8px">'+(!e.active?'متوقف':e.att===false?'بدون حضور':hm(+e.req_hours)+' ساعة')+'</span></button>').join('')+'</div>':'<div class="empty">لا يوجد موظفون في هذا الفرع بعد.'+(ROLE==='owner'?'<br>اضغط "إضافة موظف" أو "إضافة عدة أسماء".':'')+'</div>')+'</div>'+(canEmp()?'':'')+'';
 pkWire(body,'eb',BRITEMS,function(v){M.eb=v;empView()});
 if(ROLE==='owner'){const _ad=document.getElementById('ad'),_bk=document.getElementById('bkm');if(_ad)_ad.onclick=()=>addEmp(false);if(_bk)_bk.onclick=()=>addEmp(true)}
 body.querySelectorAll('.etile[data-id]').forEach(b=>b.onclick=()=>RO()?(M.all.find(x=>x.id===b.dataset.id).att===false?0:accDetail(b.dataset.id)):editEmp(b.dataset.id))}
function hrsSeg(v){return '<div class="seg" id="hs">'+[10,12].map(h=>'<button type="button" data-h="'+h+'" class="'+(+v===h?'on':'')+'">'+h+' ساعة</button>').join('')+'<button type="button" data-h="x" class="'+(+v!==10&&+v!==12?'on':'')+'">أخرى</button></div><input id="hx" type="number" step="0.5" min="1" max="24" value="'+(+v)+'" style="'+((+v===10||+v===12)?'display:none':'')+'">'}
function hrsBind(bg){let cur=+bg.querySelector('#hx').value||10;bg.querySelectorAll('#hs button').forEach(b=>b.onclick=()=>{bg.querySelectorAll('#hs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');const x=bg.querySelector('#hx');if(b.dataset.h==='x'){x.style.display='';x.focus()}else{x.style.display='none';x.value=b.dataset.h}})}
const hrsVal=bg=>{const v=+bg.querySelector('#hx').value;return v>0&&v<=24?v:10};
function nextCode(){let m=0;(M.all||[]).forEach(function(e){const c=parseInt(String(e.emp_code==null?'':e.emp_code).replace(/[^0-9]/g,''),10);if(!isNaN(c)&&c>m)m=c});return String(m+1)}
function addEmp(bulk){if(ROLE!=='owner')return;sheet('<h3>'+(bulk?'إضافة عدة أسماء':'موظف جديد')+'</h3><div class="sub" id="esub">سيتم الإضافة إلى فرع '+esc(bName(+M.eb))+'</div>'+(bulk?'<div class="hint" style="margin-top:0">اكتب أو الصق الأسماء، <b>كل اسم في سطر</b>.</div><textarea id="nm" rows="5" class="ta" placeholder="اكتب الأسماء هنا، كل اسم في سطر"></textarea><div class="hint" id="cnt"></div>':'<label>اسم الموظف</label><input id="nm" placeholder="مثال: محمد أحمد"><label>رقم التليفون</label><input id="ph" type="tel" inputmode="tel" placeholder="01xxxxxxxxx" style="text-align:right">'+'<label>كود الموظف</label><input id="cd" inputmode="numeric" placeholder="سيتولد تلقائيًا إن تركته فاضي"><div class="hint">الكود لازم يكون مختلف لكل موظف.</div>'+jobFields(''))+'<div id="hb"><label style="margin-bottom:6px">ساعات العمل المطلوبة يوميًا'+(bulk?'<span class="hint" style="display:block;margin:2px 0 0">لكل الأسماء</span>':'')+'</label>'+hrsSeg(10)+'</div><div class="err" id="er"></div><button class="btn" id="sv">حفظ</button>',(bg,close)=>{
 hrsBind(bg);if(!bulk)jobBind(bg);pkWire(bg,'bsl',M.branches.map(function(b){return {v:String(b.id),label:b.name}}),function(v){const sb=bg.querySelector('#esub');if(sb)sb.textContent='سيتم الإضافة إلى فرع '+bName(+v)});const nmEl=bg.querySelector('#nm');const names=()=>nmEl.value.replace(/[،,;؛]+/g,'\n').split('\n').map(s=>s.replace(/\s+/g,' ').trim()).filter(Boolean);
 if(bulk)nmEl.oninput=()=>{const n=[...new Set(names())].length;bg.querySelector('#cnt').textContent=n?('هيتضاف '+n+' اسم'):''};
 bg.querySelector('#sv').onclick=async()=>{const er=bg.querySelector('#er');er.textContent='';const sv=bg.querySelector('#sv');
  const brId=+pkVal(bg,'bsl')||+M.eb,hrs=hrsVal(bg);
  if(!bulk){const n=nmEl.value.trim();if(!n){er.textContent='اكتب الاسم';return}
   const o={branch_id:brId,name:n,req_hours:hrs};const p=bg.querySelector('#ph').value.trim(),c=bg.querySelector('#cd').value.trim(),j=jobVal(bg);if(p)o.phone=p;o.emp_code=c||nextCode();if(j){o.job=j;o.att=hasAtt(j)}
   sv.disabled=true;sv.textContent='جاري الحفظ…';
   try{await api('/rest/v1/att_employees',{method:'POST',auth:true,body:o});M.eb=String(brId);await loadBase();close();toast('تمت إضافة '+n);empView()}
   catch(e){sv.disabled=false;sv.textContent='حفظ';er.textContent=dupMsg(e)}
   return}
  const list=names();if(!list.length){er.textContent='اكتب اسم واحد على الأقل';return}
  const ex=new Set(M.all.filter(e=>String(e.branch_id)===String(brId)).map(e=>String(e.name).trim().toLowerCase()));
  const add=[],dup=[],lng=[],seen=new Set();
  list.forEach(function(n){const k=n.toLowerCase();if(k.length>40){lng.push(n);return}if(ex.has(k)||seen.has(k)){dup.push(n);return}seen.add(k);add.push(n)});
  if(!add.length){er.textContent='مفيش أسماء جديدة تتضاف. كل الأسماء موجودة في الفرع بالفعل.';return}
  if(navigator.onLine===false){er.textContent='الإضافة محتاجة اتصال بالإنترنت. مفيش أي اسم اتحفظ.';return}
  sv.disabled=true;sv.textContent='جاري الحفظ…';
  const ok=[],bad=[];let bc=+nextCode();
  for(const n of add){try{await api('/rest/v1/att_employees',{method:'POST',auth:true,body:{branch_id:brId,name:n,req_hours:hrs,emp_code:String(bc)}});bc++;ok.push(n)}catch(e){bad.push(n+' — '+dupMsg(e))}}
  sv.disabled=false;sv.textContent='حفظ';
  if(ok.length){try{await loadBase()}catch(_){}}
  const E=esc;
  if(!bad.length&&!dup.length&&!lng.length){close();toast(ok.length===1?'اتضاف موظف واحد':('اتضاف '+ok.length+' موظف'));empView();return}
  let rs=bg.querySelector('#rs');if(!rs){rs=document.createElement('div');rs.id='rs';const sc=bg.querySelector('.sheet');sc.insertBefore(rs,sv)}
  rs.innerHTML=(ok.length?'<div class="okl">✓ اتضاف '+ok.length+': '+ok.map(E).join('، ')+'</div>':'')
   +(dup.length?'<div class="badl">موجود بالفعل في الفرع ('+dup.length+'): '+dup.map(E).join('، ')+'</div>':'')
   +(lng.length?'<div class="badl">الاسم أطول من 40 حرف ('+lng.length+'): '+lng.map(E).join('، ')+'</div>':'')
   +(bad.length?'<div class="badl">تعذرت الإضافة ('+bad.length+'):<br>'+bad.map(E).join('<br>')+'</div>':'');
  if(ok.length){sv.textContent='تم';sv.onclick=function(){close();empView()};nmEl.value='';const cn=bg.querySelector('#cnt');if(cn)cn.textContent='';toast('اتضاف '+ok.length+' موظف')}
  else{er.textContent='مفيش أسماء اتضافت. صحّح اللي فوق وجرّب تاني.'}
 }})}
function empInfo(id){var e=M.all.find(function(x){return x.id===id});if(!e)return;var rows=[['الفرع',bName(e.branch_id)],['الوظيفة',e.job||'بدون وظيفة'],['ميعاد الحضور',(e.start_time||'').slice(0,5)||'—'],['المطلوب يوميًا',(e.req_hours?hm(e.req_hours)+' ساعة':'—')],['التليفون',e.phone||'—'],['كود الموظف',e.emp_code||'—'],['الحالة',e.active?'على رأس العمل':'موقوف']];sheet('<h3>'+esc(e.name)+'</h3><div class="sub">بيانات الموظف · عرض فقط</div><div class="grp" style="padding:4px 14px">'+rows.map(function(r){return '<div class="gr" style="cursor:default;min-height:46px;font-size:14px">'+r[0]+'<span style="flex:1"></span><span style="color:var(--mut)">'+esc(String(r[1]))+'</span></div>'}).join('')+'</div><button class="btn gh" id="mo">ملخص الحضور الشهري</button><button class="btn gh" id="cl" style="margin-top:8px">إغلاق</button>',function(bg,close){bg.querySelector('#mo').onclick=function(){close();monthSheet(e)};bg.querySelector('#cl').onclick=function(){close()}})}
function editEmp(id){if(ROLE!=='owner')return empInfo(id);const e=M.all.find(x=>x.id===id);sheet('<h3>'+esc(e.name)+'</h3><div class="sub">تعديل بيانات الموظف</div><label>الاسم</label><input id="nm" value="'+esc(e.name)+'"><label>رقم التليفون</label><input id="ph" type="tel" inputmode="tel" value="'+esc(e.phone||'')+'" style="text-align:right"><label>كود الموظف</label><input id="cd" inputmode="numeric" value="'+esc(e.emp_code||'')+'">'+jobFields(e.job)+'<label>الفرع الأساسي</label>'+pkSel('bs',M.branches.map(function(b){return {v:String(b.id),label:b.name}}),e.branch_id,'اختر الفرع','الفرع الأساسي')+'<div id="hb" style="'+(e.att===false?'display:none':'')+'"><label>ساعات العمل المطلوبة يوميًا</label>'+hrsSeg(e.req_hours)+'</div><div id="lt" style="'+(e.att===false?'display:none':'')+'"><div class="row"><div><label>ميعاد الحضور</label><input id="stt" type="hidden" value="'+esc((e.start_time||'').slice(0,5))+'"><button type="button" class="pkb" id="sttb">'+(esc((e.start_time||'').slice(0,5))||'اختر')+'</button></div><div><label>سماح (دقيقة)</label><input id="grc" type="number" min="0" max="120" inputmode="numeric" value="'+(e.grace_min==null?10:e.grace_min)+'"></div></div></div><div id="trh"></div><button class="btn gh" id="mo" style="margin-top:8px">ملخص الحضور الشهري</button><div class="err" id="er"></div><button class="btn" id="sv">حفظ</button><div style="height:8px"></div><button class="btn '+(e.active?'rd':'gh')+'" id="ac">'+(e.active?'إيقاف الموظف (ترك العمل)':'إعادة تفعيل')+'</button><div style="height:8px"></div><button class="btn gh" id="tr">نقل لفرع آخر</button><div style="height:8px"></div><button class="btn rd" id="dl">حذف الموظف نهائيا</button>',(bg,close)=>{
 hrsBind(bg);jobBind(bg);
 (function(){var tin=bg.querySelector('#stt'),tb=bg.querySelector('#sttb');if(!tin||!tb)return;var its=[];for(var h=5;h<=16;h++){['00','30'].forEach(function(mm){var v=('0'+h).slice(-2)+':'+mm;its.push({v:v,label:v})})}if(tin.value&&!its.some(function(x){return x.v===tin.value}))its.unshift({v:tin.value,label:tin.value});tb.onclick=function(){pkOpen('ميعاد الحضور',its,tin.value,function(v){tin.value=v;tb.textContent=v})}})();if(ROLE!=='owner'){const bs=bg.querySelector('#bs');if(bs){const lb=bs.previousElementSibling;bs.remove();if(lb&&lb.tagName==='LABEL')lb.remove()}const trb=bg.querySelector('#tr');if(trb)trb.remove();const dlb=bg.querySelector('#dl');if(dlb)dlb.remove()}bg.querySelector('#mo').onclick=()=>{close();monthSheet(e)};
 api('/rest/v1/att_transfers?employee_id=eq.'+id+'&order=at.desc',{auth:true}).then(t=>{if(t&&t.length)bg.querySelector('#trh').innerHTML='<div class="sectl">سجل النقل</div><div class="grp">'+t.map(x=>'<div class="gr" style="cursor:default;min-height:44px;font-size:14px">من '+esc(bName(x.from_branch))+' إلى '+esc(bName(x.to_branch))+'<span style="flex:1"></span><span class="t" style="color:var(--mut)">'+dayOf(x.at)+'</span></div>').join('')+'</div>'}).catch(()=>{});
 const upd=async(b)=>{try{await api('/rest/v1/att_employees?id=eq.'+id,{method:'PATCH',auth:true,body:b});await loadBase();close();empView()}catch(er){bg.querySelector('#er').textContent=dupMsg(er)}};
 bg.querySelector('#sv').onclick=()=>{const n=bg.querySelector('#nm').value.trim();if(!n){bg.querySelector('#er').textContent='اكتب الاسم';return}{const c=bg.querySelector('#cd').value.trim();if(!c){bg.querySelector('#er').textContent='الكود مطلوب';return}upd({name:n,phone:bg.querySelector('#ph').value.trim()||null,emp_code:c,job:jobVal(bg),att:hasAtt(jobVal(bg)),branch_id:(ROLE==='owner'&&bg.querySelector('#bs')?+pkVal(bg,'bs'):e.branch_id),req_hours:hrsVal(bg),start_time:bg.querySelector('#stt').value||null,grace_min:Math.max(0,+bg.querySelector('#grc').value||0)})}};
 bg.querySelector('#ac').onclick=async()=>{if(e.active&&!await confirmBox('إيقاف '+e.name+'؟ هيختفي من شاشة الفرع وتفضل كل تسجيلاته في التقارير.','إيقاف'))return;upd({active:!e.active})};
 bg.querySelector('#tr').onclick=()=>{close();transferEmp(e)};
 bg.querySelector('#dl').onclick=async()=>{if(ROLE!=='owner')return;if(!await confirmBox('حذف '+e.name+' نهائيا؟ لا يمكن التراجع عن الحذف.','حذف'))return;
  try{const hh=await api('/rest/v1/att_punches?select=id&employee_id=eq.'+id+'&limit=1',{auth:true});if(hh&&hh.length){bg.querySelector('#er').textContent='له سجل حضور مسجل. استخدم إيقاف الموظف علشان تفضل تقاريره.';return}
   await api('/rest/v1/att_employees?id=eq.'+id,{method:'DELETE',auth:true});await loadBase();close();toast('تم الحذف');empView()}catch(_){bg.querySelector('#er').textContent='تعذر الحذف'}}})}
function transferEmp(e){if(ROLE!=='owner')return;sheet('<h3>نقل '+esc(e.name)+'</h3><div class="sub">من فرع '+esc(bName(e.branch_id))+'</div><label>الفرع الجديد</label>'+pkSel('tb',M.branches.filter(function(b){return b.id!==e.branch_id}).map(function(b){return {v:String(b.id),label:b.name}}),'','اختر الفرع','الفرع الجديد')+'<div class="err" id="er"></div><button class="btn" id="go">نقل</button><div style="height:8px"></div><button class="btn gh" id="cn">إلغاء</button>',(bg,close)=>{
 bg.querySelector('#cn').onclick=function(){close()};
 pkWire(bg,'tb',M.branches.filter(function(b){return b.id!==e.branch_id}).map(function(b){return {v:String(b.id),label:b.name}}));
 bg.querySelector('#go').onclick=async()=>{const to=+pkVal(bg,'tb');if(!to)return;if(!await confirmBox('نقل '+e.name+' إلى '+bName(to)+'؟','نقل'))return;
  try{await api('/rest/v1/att_employees?id=eq.'+e.id,{method:'PATCH',auth:true,body:{branch_id:to}});await loadBase();M.eb=String(to);close();toast('تم النقل');empView()}catch(_){bg.querySelector('#er').textContent='تعذر النقل'}}})}
/* ---- branches ---- */
async function brView(){if(RO())return;const body=document.getElementById('body');
 let areas=[];try{const ar=await rpc('att_area_map',{},true);if(ar&&ar.ok)areas=ar.areas||[]}catch(_){}
 const cnt=b=>M.all.filter(e=>e.branch_id===b.id&&e.active).length;
 body.innerHTML='<div class="row" style="margin:0 0 12px"><button class="btn sm" id="ab">+ إضافة فرع</button></div><div class="sectl">الفروع ('+M.branches.length+')</div><div class="grp" style="padding:4px 12px">'+M.branches.map(function(b){return '<div style="padding:12px 0;border-bottom:1px solid var(--line)"><div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><b style="font-size:16px">'+esc(b.name)+'</b><span class="pill">'+cnt(b)+' موظف</span></div><div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="btn sm gh" data-emp="'+b.id+'">الموظفين</button><button class="btn sm gh" data-rn="'+b.id+'">إعادة تسمية</button><button class="btn sm rd" data-del="'+b.id+'">حذف</button></div></div>'}).join('')+'</div>';
 const arN=n=>n===1?'فرع واحد':(n===2?'فرعان':((n>=3&&n<=10)?n+' فروع':n+' فرعًا'));
 const areaSec=()=>'<div class="sectl">مديرو المناطق</div>'+areas.map(function(a){var ids=a.branch_ids||[];return '<div class="acard"><div class="acard-h"><b>'+esc(mname(a.email)||a.email)+'</b><span class="abadge">'+arN(ids.length)+'</span></div><div class="achips">'+ids.map(function(id){return '<span class="achip">'+esc(bName(+id))+'</span>'}).join('')+'</div><div class="acard-f"><button class="btn sm" data-amv="1">نقل فرع إلى منطقة أخرى</button><button class="btn sm gh" data-asw="1">تبديل فرعين بين مديرين</button></div></div>'}).join('');
 body.innerHTML+=areaSec();
 body.querySelector('#ab').onclick=()=>sheet('<h3>إضافة فرع</h3><label>اسم الفرع</label><input id="bn" placeholder="مثال: فرع مدينة نصر"><div class="err" id="be"></div><button class="btn" id="bsv">إضافة</button><div style="height:8px"></div><button class="btn gh" id="bc">إلغاء</button>',(bg,close)=>{bg.querySelector('#bc').onclick=function(){close()};bg.querySelector('#bsv').onclick=async()=>{const n=bg.querySelector('#bn').value.trim();if(!n){bg.querySelector('#be').textContent='اكتب اسم الفرع';return}try{await api('/rest/v1/att_branches',{method:'POST',auth:true,body:{name:n}});await loadBase();close();toast('تمت إضافة الفرع');brView()}catch(_){bg.querySelector('#be').textContent='تعذر الإضافة'}}});
 body.querySelectorAll('[data-rn]').forEach(x=>x.onclick=()=>{const b=M.branches.find(y=>y.id==x.dataset.rn);sheet('<h3>إعادة تسمية الفرع</h3><label>الاسم الجديد</label><input id="rn" value="'+esc(b.name)+'"><div class="err" id="re"></div><button class="btn" id="rsv">حفظ الاسم</button><div style="height:8px"></div><button class="btn gh" id="rc">إلغاء</button>',(bg,close)=>{bg.querySelector('#rc').onclick=function(){close()};bg.querySelector('#rsv').onclick=async()=>{const n=bg.querySelector('#rn').value.trim();if(!n){bg.querySelector('#re').textContent='اكتب الاسم';return}if(!await confirmBox('تغيير اسم الفرع من "'+b.name+'" إلى "'+n+'"؟','حفظ'))return;try{await api('/rest/v1/att_branches?id=eq.'+b.id,{method:'PATCH',auth:true,body:{name:n}});await loadBase();close();toast('تم تغيير الاسم');brView()}catch(_){bg.querySelector('#re').textContent='تعذر الحفظ'}}})});
 body.querySelectorAll('[data-del]').forEach(x=>x.onclick=async()=>{const b=M.branches.find(y=>y.id==x.dataset.del);const n=cnt(b);const msg=n?('الفرع "'+b.name+'" فيه '+n+' موظف. لو حذفته الموظفين هيفضلوا بدون فرع. متأكد؟'):('حذف الفرع "'+b.name+'"؟');if(!await confirmBox(msg,'حذف الفرع'))return;try{await api('/rest/v1/att_branches?id=eq.'+b.id,{method:'DELETE',auth:true});await loadBase();toast('تم حذف الفرع');brView()}catch(_){toast('تعذر الحذف')}});
 body.querySelectorAll('[data-emp]').forEach(x=>x.onclick=()=>{navPush('br');M.eb=String(x.dataset.emp);M.tab='emp';mShell()});
 body.addEventListener('click',function(ev){var t=ev.target.closest?ev.target.closest('[data-amv],[data-asw]'):null;if(!t)return;
  if(t.hasAttribute('data-amv'))sheet('<h3>نقل فرع إلى منطقة أخرى</h3><label>الفرع</label>'+pkSel('mb',M.branches.map(function(b){return {v:String(b.id),label:b.name}}),(M.branches[0]||{}).id,'اختر الفرع','الفرع')+'<label>مدير المنطقة</label>'+pkSel('ma',areas.map(function(a){return {v:a.email,label:mname(a.email)||a.email}}),(areas[0]||{}).email,'اختر المدير','مدير المنطقة')+'<div class="err" id="me"></div><button class="btn" id="mv2">نقل الفرع</button>',(bg,close)=>{pkWire(bg,'mb',M.branches.map(function(b){return {v:String(b.id),label:b.name}}),(M.branches[0]||{}).id);pkWire(bg,'ma',areas.map(function(a){return {v:a.email,label:mname(a.email)||a.email}}),(areas[0]||{}).email);bg.querySelector('#mv2').onclick=async()=>{const er=bg.querySelector('#me');er.textContent='';try{const r=await rpc('att_area_assign',{p_branch:+pkVal(bg,'mb'),p_email:pkVal(bg,'ma')},true);if(!r||!r.ok){er.textContent='تعذر النقل';return}close();toast('تم نقل الفرع');brView()}catch(_){er.textContent='تعذر النقل'}}});
  else sheet('<h3>تبديل فرعين بين مديرين</h3><div class="sub">الفرعان يتبادلان مديرَي المنطقة</div><label>الفرع الأول</label>'+pkSel('sa',M.branches.map(function(b){return {v:String(b.id),label:b.name}}),(M.branches[0]||{}).id,'اختر الفرع','الفرع الأول')+'<label>الفرع الثاني</label>'+pkSel('sb',M.branches.map(function(b){return {v:String(b.id),label:b.name}}),(M.branches[1]||{}).id,'اختر الفرع','الفرع الثاني')+'<div class="err" id="se"></div><button class="btn" id="sw2">تبديل</button>',(bg,close)=>{pkWire(bg,'sa',M.branches.map(function(b){return {v:String(b.id),label:b.name}}),(M.branches[0]||{}).id);pkWire(bg,'sb',M.branches.map(function(b){return {v:String(b.id),label:b.name}}),(M.branches[1]||{}).id);bg.querySelector('#sw2').onclick=async()=>{const er=bg.querySelector('#se');er.textContent='';const a=+pkVal(bg,'sa'),b=+pkVal(bg,'sb');if(a===b){er.textContent='اختر فرعين مختلفين';return}try{const r=await rpc('att_area_swap',{p_a:a,p_b:b},true);if(!r||!r.ok){er.textContent='تعذر التبديل';return}close();toast('تم التبديل');brView()}catch(_){er.textContent='تعذر التبديل'}}});
 });
}


/* ---- xlsx ---- */
function crcT(){const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t}
const CT=crcT();function crc(b){let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CT[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0}
function zip(files){const enc=new TextEncoder(),parts=[],cd=[];let off=0;
 const u16=v=>[v&255,(v>>8)&255],u32=v=>[v&255,(v>>8)&255,(v>>16)&255,(v>>24)&255];
 files.forEach(f=>{const n=enc.encode(f[0]),d=enc.encode(f[1]),c=crc(d);
  const lh=[0x50,0x4b,3,4,...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0x21),...u32(c),...u32(d.length),...u32(d.length),...u16(n.length),...u16(0)];
  parts.push(new Uint8Array(lh),n,d);
  cd.push(new Uint8Array([0x50,0x4b,1,2,...u16(20),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0x21),...u32(c),...u32(d.length),...u32(d.length),...u16(n.length),...u16(0),...u16(0),...u16(0),...u16(0),...u32(0),...u32(off)]),n);
  off+=lh.length+n.length+d.length});
 let cs=0;cd.forEach(x=>cs+=x.length);
 const end=new Uint8Array([0x50,0x4b,5,6,0,0,0,0,...u16(files.length),...u16(files.length),...u32(cs),...u32(off),0,0]);
 return new Blob([...parts,...cd,end],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
function TIMOITS(cur){var its=[];for(var h=0;h<24;h++){['00','30'].forEach(function(mm){var v=('0'+h).slice(-2)+':'+mm;its.push({v:v,label:v})})}if(cur&&!its.some(function(x){return x.v===cur}))its.unshift({v:cur,label:cur});return its}
function MONITEMS(def){var out=[];var y=+def.slice(0,4),m=+def.slice(5,7);for(var k=0;k<12;k++){var d=new Date(Date.UTC(y,m-1-k,1));var key=d.toISOString().slice(0,7);var lbl=new Intl.DateTimeFormat(LOC(),{month:'long',year:'numeric',timeZone:'UTC'}).format(d);out.push({v:key,label:lbl})}return out}
function monthReportSheet(){const s=M.sm;const def=(s.from||today()).slice(0,7);
 sheet('<h3>تقرير شهري</h3><label>الشهر</label>'+pkSel('mm',MONITEMS(def),def,'اختر الشهر','الشهر')+'<label>الفرع</label>'+pkSel('mbr',[{v:'',label:'كل الفروع'}].concat(M.branches.map(function(b){return {v:String(b.id),label:b.name}})),s.branch||'','كل الفروع','الفرع')+'<div class="err" id="mer"></div><button class="btn" id="mx">تحميل Excel</button><button class="btn" id="mp" style="margin-top:8px">تحميل PDF</button><button class="btn gh" id="cl" style="margin-top:8px">إغلاق</button>',(bg,close)=>{
 bg.querySelector('#cl').onclick=function(){close()};
 pkWire(bg,'mm',MONITEMS(def),def);pkWire(bg,'mbr',[{v:'',label:'كل الفروع'}].concat(M.branches.map(function(b){return {v:String(b.id),label:b.name}})));
 const go=async(kind)=>{const mm=pkVal(bg,'mm'),er=bg.querySelector('#mer');
  if(!/^\d{4}-\d{2}$/.test(mm)){er.textContent='اختار الشهر الأول';return}
  const bid=pkVal(bg,'mbr');er.textContent='جاري التجهيز...';
  const y=+mm.slice(0,4),mo=+mm.slice(5,7);const nm=(mo===12?(y+1)+'-01':y+'-'+String(mo+1).padStart(2,'0'));
  const from=mm+'-01',to=addDays(nm+'-01',-1);
  let p;try{p=await rpc('att_report',{p_from:addDays(from,-1),p_to:addDays(to,1),p_branch:bid?+bid:null},true)||[]}catch(_){er.textContent='تعذر تحميل البيانات';return}
  const sv=[M.rp,M.punches,M.rows];M.rp={from:from,to:to,branch:bid};M.punches=p;buildRows();const rows=M.rows.slice();[M.rp,M.punches,M.rows]=sv;
  const has=new Set(rows.map(w=>w.day+'|'+w.eid));
  M.emps.filter(e=>!bid||String(e.branch_id)===bid).forEach(e=>{let d=from;while(d<=to){const k=M.lv&&M.lv.get(d+'|'+e.id);if(k&&!has.has(d+'|'+e.id))rows.push({day:d,eid:e.id,name:e.name,bid:e.branch_id,req:+e.req_hours||10,ps:[],hours:0,pairs:0,open:false,fin:null,lout:null,diff:null,flags:[],late:0,leave:k==='leave',absent:k==='absent'});d=addDays(d,1)}});
  const sort=id=>(M.branches.find(b=>b.id===id)||{sort:99}).sort;
  rows.sort((a,b)=>a.day<b.day?-1:a.day>b.day?1:sort(a.bid)-sort(b.bid)||a.name.localeCompare(b.name,'ar'));
  er.textContent='';
  if(kind==='x'){exportXlsx(rows,{from:from,to:to,branch:bid},'تقرير-شهري')}else{monthPdf(rows,from,to,bid?bName(+bid):'كل الفروع',bid)}};
 bg.querySelector('#mx').onclick=()=>go('x');bg.querySelector('#mp').onclick=()=>go('p')})}
function monthPdf(rows,from,to,scope,bid){
 const byE=new Map();completeRows(rows,{from:from,to:to,branch:bid}).forEach(w=>{if(!byE.has(w.eid))byE.set(w.eid,[]);byE.get(w.eid).push(w)});
 const f2=x=>Math.round(x*100)/100;let sum='',det='';const S={days:0,h:0,req:0,lv:0,ab:0,lm:0,ln:0};
 byE.forEach((ws,eid)=>{const e=M.emps.find(x=>x.id===eid)||{};let th=0,tr=0,days=0,lm=0,ln=0,lvd=0,abd=0,body='';
  ws.forEach(w=>{const closed=w.pairs>0;if(closed){th+=w.hours;tr+=w.req;days++}else if(w.absent){tr+=w.req;abd++}if(w.leave)lvd++;if(w.late){lm+=w.late;ln++}
   const noRec=!w.ps.length&&!w.leave&&!w.absent;
   const note=(w.leave?'إجازة معتمدة':w.absent?'غياب':noRec?'بدون تسجيل':'')+(w.flags.length?(w.leave||w.absent||noRec?' | ':'')+w.flags.join(' | '):'');
   const rst=w.leave?' style="background:#EDF1F7"':w.absent?' style="background:#FBEBE9"':noRec?' style="color:#7A7C72"':'';
   body+='<tr'+rst+'><td>'+w.day+'</td><td>'+esc(w.ps.length?bName((w.ps[0]||{}).branch_id):bName(w.bid))+'</td><td>'+(w.fin?tm(w.fin):'')+'</td><td>'+(w.lout?tm(w.lout):'')+'</td><td>'+(closed?f2(w.hours):'')+'</td><td>'+((closed||w.absent)?w.req:'')+'</td><td>'+(closed?f2(w.hours-w.req):'')+'</td><td>'+(w.late||'')+'</td><td>'+esc(note)+'</td></tr>'});
  body+='<tr class="tot"><td>الإجمالي</td><td></td><td></td><td></td><td>'+f2(th)+'</td><td>'+f2(tr)+'</td><td>'+f2(th-tr)+'</td><td>'+(lm||'')+'</td><td>'+days+' يوم'+(ln?' · تأخير '+ln+' يوم':'')+(lvd?' · إجازة '+lvd:'')+(abd?' · غياب '+abd:'')+'</td></tr>';
  sum+='<tr><td>'+esc(ws[0].name)+'</td><td>'+esc(bName(e.branch_id||ws[0].bid))+'</td><td>'+days+'</td><td>'+f2(th)+'</td><td>'+f2(tr)+'</td><td>'+f2(th-tr)+'</td><td>'+lvd+'</td><td>'+abd+'</td><td>'+lm+'</td><td>'+ln+'</td></tr>';
  S.days+=days;S.h+=th;S.req+=tr;S.lv+=lvd;S.ab+=abd;S.lm+=lm;S.ln+=ln;
  det+='<h3>'+esc(ws[0].name)+'</h3><table><thead><tr><th>التاريخ</th><th>فرع التسجيل</th><th>حضور</th><th>انصراف</th><th>ساعات العمل</th><th>المطلوب</th><th>الفرق</th><th>تأخير (دقيقة)</th><th>ملاحظات</th></tr></thead><tbody>'+body+'</tbody></table>'});
 sum+='<tr class="tot"><td>الإجمالي</td><td></td><td>'+S.days+'</td><td>'+f2(S.h)+'</td><td>'+f2(S.req)+'</td><td>'+f2(S.h-S.req)+'</td><td>'+S.lv+'</td><td>'+S.ab+'</td><td>'+S.lm+'</td><td>'+S.ln+'</td></tr>';
 let pr=document.getElementById('printrep');if(!pr){pr=document.createElement('div');pr.id='printrep';document.body.appendChild(pr)}
 pr.innerHTML='<h2>تقرير الحضور الشهري</h2><div class="psub">'+esc(scope)+' · من '+from+' إلى '+to+'</div><h3>الملخص</h3><table><thead><tr><th>الموظف</th><th>الفرع الأساسي</th><th>أيام العمل</th><th>إجمالي الساعات</th><th>الساعات المطلوبة</th><th>الفرق (زيادة/نقص)</th><th>أيام إجازة</th><th>أيام غياب</th><th>دقائق التأخير</th><th>أيام التأخير</th></tr></thead><tbody>'+sum+'</tbody></table>'+det+'<div class="pfoot">صناع السعادة · حضور · الإصدار '+APPV+'</div>';
 document.body.classList.add('prep');window.onafterprint=()=>document.body.classList.remove('prep');window.print();setTimeout(()=>document.body.classList.remove('prep'),4000)}
function completeRows(rows,r){
 rows=rows.slice();const has=new Set(rows.map(w=>w.day+'|'+w.eid));
 if(M.lv)M.lv.forEach((k,key)=>{const i=key.lastIndexOf('|');const d=key.slice(0,i),eid=key.slice(i+1);
  if(d<r.from||d>r.to||has.has(key))return;const e=M.emps.find(x=>x.id===eid);if(!e)return;if(r.branch&&String(e.branch_id)!==String(r.branch))return;
  rows.push({day:d,eid:eid,name:e.name,bid:e.branch_id,req:+e.req_hours||10,ps:[],hours:0,pairs:0,open:false,fin:null,lout:null,diff:null,flags:[],late:0,leave:k==='leave',absent:k==='absent'});has.add(key)});
 if(r.from!==r.to){const t=today(),tto=r.to<t?r.to:t;const seen=new Set(rows.map(w=>w.eid));
  seen.forEach(eid=>{const e=M.emps.find(x=>x.id===eid);if(!e)return;let d=r.from;while(d<=tto){const k=d+'|'+eid;if(!has.has(k)){has.add(k);rows.push({day:d,eid:eid,name:e.name,bid:e.branch_id,req:+e.req_hours||10,ps:[],hours:0,pairs:0,open:false,fin:null,lout:null,diff:null,flags:[],late:0,leave:false,absent:false})}d=addDays(d,1)}})}
 const sort=id=>(M.branches.find(b=>b.id===id)||{sort:99}).sort;
 rows.sort((a,b)=>a.day<b.day?-1:a.day>b.day?1:sort(a.bid)-sort(b.bid)||a.name.localeCompare(b.name,'ar'));
 return rows}
function exportXlsx(RWS,RR,FN){
 const r=RR||M.rp,col=i=>String.fromCharCode(65+i);
 const cell=(v,i,ri,st)=>{if(typeof v==='number')return '<c r="'+col(i)+(ri+1)+'" s="'+(st||2)+'"><v>'+v+'</v></c>';return '<c r="'+col(i)+(ri+1)+'" t="inlineStr"'+(st?' s="'+st+'"':'')+'><is><t xml:space="preserve">'+esc(v)+'</t></is></c>'};
 const row=(a,ri,st)=>'<row r="'+(ri+1)+'">'+a.map((v,i)=>cell(v,i,ri,st)).join('')+'</row>';
 const wsx=(rows,widths)=>'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView rightToLeft="1" workbookViewId="0"/></sheetViews><cols>'+widths.map((w,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>').join('')+'</cols><sheetData>'+rows.join('')+'</sheetData></worksheet>';
 const byE=new Map();completeRows(RWS||M.rows,r).forEach(w=>{if(!byE.has(w.eid))byE.set(w.eid,[]);byE.get(w.eid).push(w)});
 const sheets=[];const used=new Set();
 const nm=n=>{let b=String(n).replace(/[\[\]:*?\/\\]/g,' ').trim().slice(0,28)||'موظف',x=b,k=2;while(used.has(x)){x=b.slice(0,26)+' '+k++}used.add(x);return x};
 const sumRows=[row(['الموظف','الفرع الأساسي','أيام العمل','إجمالي الساعات','الساعات المطلوبة','الفرق (زيادة/نقص)','أيام إجازة','أيام غياب','دقائق التأخير','أيام التأخير'],0,1)];let si=1;const S={days:0,h:0,req:0,lv:0,ab:0,lm:0,ln:0};
 const empSheets=[];
 byE.forEach((ws,eid)=>{const e=M.emps.find(x=>x.id===eid)||{};const name=ws[0].name;const rows=[row(['التاريخ','فرع التسجيل','حضور','انصراف','ساعات العمل','المطلوب','الفرق','تأخير (دقيقة)','ملاحظات'],0,1)];let th=0,tr=0,days=0,lm=0,ln=0,lvd=0,abd=0;
  ws.forEach((w,i)=>{const bn=w.ps.length?bName((w.ps[0]||{}).branch_id):bName(w.bid);const closed=w.pairs>0;if(closed){th+=w.hours;tr+=w.req;days++}else if(w.absent){tr+=w.req;abd++}if(w.leave)lvd++;if(w.late){lm+=w.late;ln++}
   const noRec=!w.ps.length&&!w.leave&&!w.absent;
   const note=(w.leave?'إجازة معتمدة':w.absent?'غياب':noRec?'بدون تسجيل':'')+(w.flags.length?(w.leave||w.absent||noRec?' | ':'')+w.flags.join(' | '):'');
   const st=w.leave?5:w.absent?6:noRec?8:undefined;
   rows.push(row([w.day,bn,w.fin?tm(w.fin):'',w.lout?tm(w.lout):'',closed?Math.round(w.hours*100)/100:'',(closed||w.absent)?w.req:'',closed?Math.round((w.hours-w.req)*100)/100:'',w.late||'',note],i+1,st))});
  rows.push(row(['الإجمالي','','','',Math.round(th*100)/100,Math.round(tr*100)/100,Math.round((th-tr)*100)/100,lm||'',days+' يوم'+(ln?' · تأخير '+ln+' يوم':'')],ws.length+1,7));
  sumRows.push(row([name,bName(e.branch_id||ws[0].bid),days,Math.round(th*100)/100,Math.round(tr*100)/100,Math.round((th-tr)*100)/100,lvd,abd,lm,ln],si++));
  S.days+=days;S.h+=th;S.req+=tr;S.lv+=lvd;S.ab+=abd;S.lm+=lm;S.ln+=ln;
  empSheets.push([nm(name),wsx(rows,[13,18,11,11,13,11,11,13,40])])});
 sumRows.push(row(['الإجمالي','',S.days,Math.round(S.h*100)/100,Math.round(S.req*100)/100,Math.round((S.h-S.req)*100)/100,S.lv,S.ab,S.lm,S.ln],si,7));
 sheets.push([nm('ملخص'),wsx(sumRows,[26,18,12,16,16,18,12,12,14,12])]);empSheets.forEach(x=>sheets.push(x));
 const n=sheets.length;
 const files=[
 ['[Content_Types].xml','<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+sheets.map((_,i)=>'<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('')+'</Types>'],
 ['_rels/.rels','<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
 ['xl/workbook.xml','<?xml version="1.0" encoding="UTF-8"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>'+sheets.map((s,i)=>'<sheet name="'+esc(s[0])+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets></workbook>'],
 ['xl/_rels/workbook.xml.rels','<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+sheets.map((_,i)=>'<Relationship Id="rId'+(i+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"/>').join('')+'<Relationship Id="rId'+(n+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
 ['xl/styles.xml','<?xml version="1.0" encoding="UTF-8"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="0.00"/></numFmts><fonts count="4"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font><font><sz val="11"/><color rgb="FF8E8E93"/><name val="Calibri"/></font></fonts><fills count="6"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF007AFF"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF3E8FD"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFFE3E0"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE3F0FF"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="9"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="164" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1" applyNumberFormat="1"/><xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="164" fontId="0" fillId="3" borderId="0" xfId="0" applyFill="1" applyNumberFormat="1"/><xf numFmtId="164" fontId="0" fillId="4" borderId="0" xfId="0" applyFill="1" applyNumberFormat="1"/><xf numFmtId="164" fontId="2" fillId="5" borderId="0" xfId="0" applyFont="1" applyFill="1" applyNumberFormat="1"/><xf numFmtId="164" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1" applyNumberFormat="1"/></cellXfs></styleSheet>']];
 sheets.forEach((s,i)=>files.push(['xl/worksheets/sheet'+(i+1)+'.xml',s[1]]));
 const b=zip(files),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=(FN||'attendance')+'-'+r.from+(r.to!==r.from?'_'+r.to:'')+'.xlsx';document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(a.href)},1500)}
/* ---------- boot ---------- */
const PHC={};
async function signPhotos(names){const now=Date.now(),need=[];(names||[]).forEach(n=>{if(n&&String(n).length>3&&(!PHC[n]||PHC[n].exp<now+12e4)&&need.indexOf(n)<0)need.push(n)});
 if(!need.length||!AUTH||!AUTH.access_token)return;
 try{await ensureTok();const h={'Content-Type':'application/json',apikey:KEY,Authorization:'Bearer '+AUTH.access_token};
  const r=await fetch(URL_+'/storage/v1/object/sign/att-photos',{method:'POST',headers:h,body:JSON.stringify({expiresIn:3600,paths:need})});
  if(!r.ok)return;const j=await r.json();
  (j||[]).forEach(x=>{if(x&&x.signedURL&&x.path)PHC[x.path]={u:URL_+'/storage/v1'+x.signedURL,exp:now+354e4}})}catch(_){}}
const PH_URL=n=>{const c=n&&PHC[n];return c&&c.u?c.u:''};
function phSrc(e){if(!e)return'';if(e.photo_b64)return'data:image/jpeg;base64,'+e.photo_b64;return PH_URL(e.photo)}
function avHtml(e,cls){return '<span class="'+(cls||'av')+'">'+esc(initial(e?e.name:'?'))+'</span>'}
function blobB64(b){return new Promise(res=>{try{const f=new FileReader();f.onload=()=>{const s=String(f.result||'');res(s.slice(s.indexOf(',')+1)||null)};f.onerror=()=>res(null);f.readAsDataURL(b)}catch(_){res(null)}})}
function rndName(p){const a=new Uint8Array(12);crypto.getRandomValues(a);return p+'_'+Array.from(a,x=>x.toString(16).padStart(2,'0')).join('')+'.jpg'}
async function upPhoto(blob,prefix){if(!blob)return null;const n=rndName(prefix);try{const h={apikey:KEY,'Content-Type':'image/jpeg','x-upsert':'false'};if(AUTH&&AUTH.access_token&&prefix==='e'){await ensureTok();h.Authorization='Bearer '+AUTH.access_token}
 const r=await fetch(URL_+'/storage/v1/object/att-photos/'+n,{method:'POST',headers:h,body:blob});return r.ok?n:null}catch(_){return null}}
function snap(video){return new Promise(res=>{try{const w=video.videoWidth,h=video.videoHeight;if(!w){return res(null)}const s=Math.min(1,260/w);const c=document.createElement('canvas');c.width=Math.round(w*s);c.height=Math.round(h*s);c.getContext('2d').drawImage(video,0,0,c.width,c.height);c.toBlob(b=>res(b),'image/jpeg',.6)}catch(_){res(null)}})}
async function openCam(){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('nocam');return navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:640},height:{ideal:480}},audio:false})}
function camErrTxt(e){return e&&e.name==='NotAllowedError'?'الكاميرا مقفولة. افتح إعدادات المتصفح واختار سماح للكاميرا لهذا الموقع، أو سجّل باسمك.':'تعذر تشغيل الكاميرا. سجّل باسمك.'}
/* camera overlay: returns {video,stop,say} */
async function camOverlay(title){const d=document.createElement('div');d.className='camov';
 d.innerHTML='<div class="cam-top"><b>'+esc(title)+'</b><button class="cam-x" id="cx" aria-label="إغلاق">✕</button></div><div class="cam-box"><video playsinline muted autoplay></video><div class="cam-oval" id="co"></div></div><div class="cam-msg" id="cm">جاري تشغيل الكاميرا…</div><div class="cam-sub" id="cs2"></div><div class="cam-foot" id="cf"></div>';
 document.body.appendChild(d);const v=d.querySelector('video');let stream=null,alive=true;
 const o={d,video:v,say:(t,s,c)=>{const m=d.querySelector('#cm');m.textContent=t;m.style.color=c||'#fff';d.querySelector('#cs2').textContent=s||''},oval:c=>{d.querySelector('#co').style.borderColor=c},foot:h=>{d.querySelector('#cf').innerHTML=h},stop:()=>{alive=false;if(stream)stream.getTracks().forEach(t=>t.stop());d.remove()},get alive(){return alive},onclose:null};
 d.querySelector('#cx').onclick=()=>{o.stop();if(o.onclose)o.onclose()};
 try{stream=await openCam();v.srcObject=stream;await v.play().catch(()=>{});await new Promise(r=>{if(v.videoWidth)r();else v.onloadedmetadata=r;setTimeout(r,2500)})}catch(e){o.stop();throw e}
 return o}
async function leaveReq(id){let e=(K.emps||[]).find(x=>x.id===id)||(M.all||[]).find(x=>x.id===id);if(!e)return;
 let code=K.code;if(!code){try{const _b=await rpc('att_my_branch',{},true);code=_b&&_b.code}catch(_){}}if(!code)return;
 const stt={pending:['بانتظار الموافقة','#3E5C8A'],approved:['تمت الموافقة','#0E7A52'],rejected:['تم الرفض','#C6302A']};
 const fd=d=>new Intl.DateTimeFormat(LOC(),{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'}).format(new Date(d+'T12:00:00Z'));
 const bg=sheet('<h3>طلب إجازة</h3><div class="sub">'+esc(e.name)+'</div><label>يوم الإجازة</label><button type="button" class="pkb" id="ldb">'+fd(addDays(today(),1))+'</button><input type="hidden" id="ld" value="'+addDays(today(),1)+'"><div class="err" id="er"></div><button class="btn" id="ls" style="background:#0E7A52">إرسال الطلب</button><div id="lh"></div><button class="btn gh" id="lc" style="margin-top:8px">إغلاق</button>');
 bg.querySelector('#lc').onclick=function(){bg.close()};
 bg.querySelector('#ldb').onclick=function(){dpOpen('يوم الإجازة',bg.querySelector('#ld').value,function(d){bg.querySelector('#ld').value=d;bg.querySelector('#ldb').textContent=fd(d)})};
 const hist=async()=>{let r=[];try{r=await rpc('att_my_requests',{p_code:code,p_employee:id})||[]}catch(_){}bg.querySelector('#lh').innerHTML=r.length?'<div class="sectl">طلباتك</div><div class="grp">'+r.map(x=>'<div class="gr" style="cursor:default;min-height:48px;font-size:14px"><span>'+fd(x.day)+'</span><span style="flex:1"></span><span class="pill" style="color:'+stt[x.status][1]+'">'+stt[x.status][0]+'</span></div>').join('')+'</div>':''};
 hist();
 bg.querySelector('#ls').onclick=async()=>{const d=bg.querySelector('#ld').value,er=bg.querySelector('#er');er.textContent='';if(!d)return;const b=bg.querySelector('#ls');b.disabled=true;
  try{const r=await rpc('att_request_leave',{p_code:code,p_employee:id,p_day:d});
   if(r&&r.ok){toast('تم إرسال الطلب');hist()}else er.textContent=r&&r.err==='already'?'اليوم ده متسجل له إجازة أو غياب':r&&r.err==='date'?'اختار يوم من النهارده لحد ٦٠ يوم':'تعذر الإرسال'}catch(_){try{const it={cid:newCid(),type:'leave',code:code,emp:id,name:e.name,day:d,kind:'leave',at:new Date().toISOString(),st:'p'};await OB.put(it);PEND.push(it);updPend();toast('اتحفظ على التليفون وهيتبعت لما النت يرجع');hist()}catch(__){er.textContent='تعذر الإرسال'}}b.disabled=false}}
/* manual punch: try to take a quiet evidence photo (never blocks) */
async function quietPhoto(){try{if(!LS.get('att_camok'))return null;const c=await camOverlay('');c.d.style.cssText='position:fixed;left:-9999px;width:2px;height:2px;opacity:0';await new Promise(r=>setTimeout(r,700));const b=await snap(c.video);c.stop();return b}catch(_){return null}}
/* ---- month calendar (manager) ---- */
function dayMark(e,ds,cur,cb){if(RO())return;
 const nm=new Intl.DateTimeFormat(LOC(),{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'}).format(new Date(ds+'T12:00:00Z'));
 const bg=sheet('<h3>'+esc(e.name)+'</h3><div class="sub">'+nm+'<br>الحالة الحالية: '+(cur==='leave'?'إجازة':cur==='absent'?'غياب':'بدون تسجيل')+'</div><button class="btn" id="dl" style="background:#0E7A52">إجازة</button><button class="btn rd" id="da" style="margin-top:8px">غياب</button><button class="btn gh" id="dn" style="margin-top:8px">بدون تسجيل</button><button class="btn gh" id="dc" style="margin-top:8px">إغلاق</button><div class="err" id="er"></div>');
 bg.querySelector('#dc').onclick=function(){bg.close()};
 const go=async k=>{try{if(k)await api('/rest/v1/att_leaves?on_conflict=employee_id,day',{method:'POST',auth:true,prefer:'resolution=merge-duplicates,return=minimal',body:[{employee_id:e.id,day:ds,kind:k}]});else await api('/rest/v1/att_leaves?employee_id=eq.'+e.id+'&day=eq.'+ds,{method:'DELETE',auth:true});await loadBase();bg.close();cb&&cb()}catch(_){bg.querySelector('#er').textContent='تعذر الحفظ'}};
 bg.querySelector('#dl').onclick=()=>go('leave');bg.querySelector('#da').onclick=()=>go('absent');bg.querySelector('#dn').onclick=()=>go('')}
function monthSheet(e){
 const t=today();let ym=t.slice(0,7);
 const bg=sheet('');
 const draw=async()=>{const [y,m]=ym.split('-').map(Number);const last=new Date(Date.UTC(y,m,0)).getUTCDate();const from=ym+'-01',to=ym+'-'+String(last).padStart(2,'0');
  bg.querySelector('.sheet').innerHTML='<div class="empty">جاري التحميل…</div>';
  let rows=[];try{rows=(await rpc('att_report',{p_from:from,p_to:to,p_branch:null},true)||[]).filter(p=>p.employee_id===e.id)}catch(_){}
  const LV=new Map();try{((await api('/rest/v1/att_leaves?employee_id=eq.'+e.id+'&day=gte.'+from+'&day=lte.'+to+'&select=day,kind',{auth:true}))||[]).forEach(x=>LV.set(x.day,x.kind||'leave'))}catch(_){}
  const by={};rows.forEach(p=>{(by[p.day]=by[p.day]||[]).push(p)});
  let days=0,tot=0,inc=0,lvn=0,abn=0,lateM=0,lateN=0;const cells=[];
  const first=new Date(Date.UTC(y,m-1,1)).getUTCDay();for(let i=0;i<first;i++)cells.push('<i></i>');
  for(let d=1;d<=last;d++){const ds=ym+'-'+String(d).padStart(2,'0');const ps=(by[ds]||[]).slice().sort((a,b)=>a.at<b.at?-1:1);let cls='',ic='';
   if(ps.length){{const fi=ps.find(p=>p.kind==='in');const L=fi?lateOf(e.start_time,e.grace_min,fi.at):0;if(L){lateM+=L;lateN++}}let open=null,h=0,pairs=0;ps.forEach(p=>{if(p.kind==='in')open=p;else if(open){h+=(new Date(p.at)-new Date(open.at))/36e5;pairs++;open=null}});
    if(pairs&&!open){cls='ok';ic='✓';days++;tot+=h}else{cls='warn';ic='!';inc++}}
   else if(LV.get(ds)==='leave'){cls='lv';ic='إ';lvn++}else if(LV.get(ds)==='absent'){cls='ab';ic='غ';abn++}else if(ds<t){cls='no';ic='–'}
   cells.push('<b class="cd '+cls+(ds===t?' td':'')+'" data-day="'+ds+'"><span>'+d+'</span><em>'+ic+'</em></b>')}
  const reqT=(days+abn)*(+e.req_hours||0),diff=tot-reqT;const mn=new Intl.DateTimeFormat(LOC(),{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(Date.UTC(y,m-1,1)));
  bg.querySelector('.sheet').innerHTML='<h3>'+esc(e.name)+'</h3>'+(e.job?'<div style="margin-bottom:6px;text-align:center">'+jobPill(e.job)+'</div>':'')+'<div class="sub">ملخص الحضور الشهري</div><div class="mnav"><button class="ico" id="pv">›</button><b>'+mn+'</b><button class="ico" id="nx">‹</button></div><div class="stats" style="grid-template-columns:repeat(2,1fr)"><div class="st b"><b>'+hm(tot)+'</b><span>ساعات الشغل</span></div><div class="st p" style="background:#EDF1F7;color:#3E5C8A"><b>'+hm(reqT)+'</b><span>المطلوب ('+(days+abn)+' يوم × '+hm(+e.req_hours)+')</span></div><div class="st g"><b>'+days+'</b><span>أيام كاملة</span></div><div class="st '+(diff<0?'o':'g')+'"><b>'+((days+abn)?sg(diff):'—')+'</b><span>الفرق</span></div></div>'+('')+(inc?'<div class="hint" style="text-align:center">'+inc+' يوم ناقص (مش داخل في الحساب)</div>':'')+'<div class="cal"><span>ح</span><span>ن</span><span>ث</span><span>ر</span><span>خ</span><span>ج</span><span>س</span>'+cells.join('')+'</div><div class="hint">'+(lvn?' · إجازات: '+lvn:'')+(abn?' · غياب: '+abn:'')+(RO()?'':'<br>اضغط على يوم بدون تسجيل لتحويله غياب أو إجازة')+'</div><button class="btn gh" id="cl" style="margin-top:6px">إغلاق</button>';
  bg.querySelector('#cl').onclick=function(){bg.close()};
  const sh=n=>{const dt=new Date(Date.UTC(y,m-1+n,1));ym=dt.toISOString().slice(0,7);draw()};if(!RO())bg.querySelectorAll('.cd[data-day]').forEach(c=>{if(c.classList.contains('ok')||c.classList.contains('warn'))return;c.onclick=()=>dayMark(e,c.dataset.day,LV.get(c.dataset.day)||'',draw)});bg.querySelector('#pv').onclick=()=>sh(-1);bg.querySelector('#nx').onclick=()=>sh(1)};
 draw()}


function splash(){let d=document.getElementById('ps');
 if(!d){d=document.createElement('div');d.className='splash';d.id='ps';d.innerHTML='<div class="sp-card"><img src="logo.jpg" alt=""></div><div class="sp-name">'+CO+'</div><div class="sp-sub">'+NAME+'</div><div class="sp-bar"><i></i></div>';document.body.appendChild(d)}
 setTimeout(killSplash,400)}
function killSplash(){const d=document.getElementById('ps');if(!d||d.classList.contains('out'))return;try{document.documentElement.style.background=''}catch(_){}d.classList.add('out');setTimeout(()=>{if(d.parentNode)d.remove()},520)}
function route(){document.querySelectorAll('.sheet-bg,.done').forEach(x=>x.remove());unlockScroll(true);if(AUTH){if(location.hash.indexOf('#/m')!==0){try{history.replaceState(null,'',location.pathname+'#/m')}catch(_){}}return manager()}const _h=location.hash||'';if(_h.indexOf('#/m')===0)return mLogin();return mLogin()}
window.addEventListener('hashchange',route);
window.addEventListener('popstate',function(){if(_skipPop>0){_skipPop--;return}const _ss=document.querySelectorAll('.sheet-bg');const _s=_ss.length?_ss[_ss.length-1]:null;if(_s&&_s.close){_s.close(true);return}if(NAV.length){const t=NAV.pop();M.tab=t||'home';mShell()}});
watchLang();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{try{r.update()}catch(_){}}).catch(()=>{});
try{M.tab='home'}catch(_){}
splash();const t0=Date.now();linkFromUrl().then(route,route).then(()=>setTimeout(killSplash,700),()=>setTimeout(killSplash,700));loadPend();setTimeout(killSplash,3500);
})();

/* theme */
function applyTheme(){let t='light';try{t=JSON.parse(localStorage.getItem('att_theme')||'"light"')}catch(_){}const de=document.documentElement;de.classList.remove('dark','light');de.classList.add(t==='dark'?'dark':'light');try{de.style.background=''}catch(_){}}
try{LS.del('att_fc');LS.del('att_fa_warm')}catch(_){}
applyTheme();try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>applyTheme())}catch(_){}

/* auto-update: bypass HTTP cache and old service worker caches */

(function(){if(!('fetch' in window))return;
 const verOf=t=>{let v=0;const a=(t||'').match(/att-shell-v1-(\d+)/);const b=(t||'').match(/app\.js\?v=(\d+)/);if(a)v=Math.max(v,+a[1]);if(b)v=Math.max(v,+b[1]);return v};
 const chkUpd=()=>Promise.all([fetch('./sw.js?c='+Date.now(),{cache:'no-store'}).then(r=>r.text()).catch(()=>''),fetch('./index.html?c='+Date.now(),{cache:'no-store'}).then(r=>r.text()).catch(()=>'')]).then(async arr=>{const v=Math.max(verOf(arr[0]),verOf(arr[1]));
  if(v>APPV){try{const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)));}catch(_){}
   if(!sessionStorage.getItem('att_upd')){sessionStorage.setItem('att_upd','1');location.replace(location.pathname+'?u='+Date.now()+location.hash)}}}).catch(()=>{});
 chkUpd();setInterval(chkUpd,30*60*1000);
 if(navigator.serviceWorker)navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!sessionStorage.getItem('att_cc')){sessionStorage.setItem('att_cc','1');location.reload()}})})();


/* ---- theme toggle (v90) ---- */
(function(){function sync(){var d=document.documentElement.classList.contains('dark');var t=document.querySelectorAll('#thm');for(var i=0;i<t.length;i++)t[i].textContent=d?'\u2600':'\u263e'}
 setTimeout(sync,600);setTimeout(sync,2000);setTimeout(sync,5000);
 document.addEventListener('click',function(e){var b=e.target&&e.target.closest?e.target.closest('#thm'):null;if(!b)return;
  var d=document.documentElement.classList.contains('dark');try{localStorage.setItem('att_theme',JSON.stringify(d?'light':'dark'))}catch(_){}
  if(typeof applyTheme==='function')applyTheme();sync()});
})();
