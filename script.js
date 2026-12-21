/* Souq Al Arqam — shared logic (translations, modals, listings) */

  const translations = {
    "nav.brand":{en:"Souq Al Arqam",ar:"سوق الأرقام"},
    "hero.eyebrowHome":{en:"Jordan's number marketplace",ar:"منصة أردنية للوحات السيارات والأرقام المميزة"},
    "hero.titleHome":{en:"<span class=\"hl\">Your number.</span><span class=\"hl accent\">Your signature</span><span class=\"hl\">on the road.</span><span class=\"hero-kw\">Special license plates and VIP mobile numbers in Jordan</span>",ar:"<span class=\"hl\">نمرتك</span><span class=\"hl accent\">توقيعك</span><span class=\"hl\">على الطريق</span><span class=\"hero-kw\">لوحات وأرقام سيارات وأرقام موبايل مميزة في الأردن</span>"},
    "hero.leadHome":{en:"Buy and sell Jordanian license plates and VIP phone numbers from Zain, Orange and Umniah — safely, negotiating directly with the seller.",ar:"اشترِ وبِع لوحات السيارات الأردنية وأرقام الهواتف المميزة من زين وأورنج وأمنية، بأمان وتفاوض مباشر مع البائع."},
    "hero.browse":{en:"Browse car plates",ar:"تصفح لوحات السيارات"},
    "hero.listYours":{en:"List yours",ar:"أضف إعلانك"},
    "hero.featured":{en:"Featured plate",ar:"لوحة مميزة"},
    "page.plates.eyebrow":{en:"License Plates",ar:"لوحات السيارات"},
    "page.plates.title":{en:"Special license plates for sale in Jordan",ar:"أرقام ولوحات سيارات مميزة للبيع"},
    "page.plates.lead":{en:"Special Jordanian plates listed directly by sellers. Search by code and number; the list updates live with every new listing.",ar:"نمر سيارات أردنية مميزة من إعلانات البائعين مباشرة، ابحث بالرمز والرقم، وتُحدَّث القائمة فوراً مع كل إعلان جديد."},
    "page.numbers.eyebrow":{en:"Phone Numbers",ar:"أرقام الهواتف"},
    "page.numbers.title":{en:"VIP mobile numbers for sale in Jordan",ar:"أرقام موبايل مميزة للبيع"},
    "page.numbers.lead":{en:"Special Zain, Orange and Umniah numbers listed directly by owners and dealers.",ar:"أرقام هواتف مميزة من زين وأورانج وأمنية، يعرضها أصحابها والتجار مباشرة."},
    "page.uploadCta.plate":{en:"+ List a plate",ar:"+ أضف لوحة"},
    "page.uploadCta.number":{en:"+ List a number",ar:"+ أضف رقم"},
    "filter.placeholder.plate":{en:"Filter by code or number...",ar:"تصفية بالرمز أو الرقم..."},
    "filter.placeholder.number":{en:"Filter by number...",ar:"تصفية بالرقم..."},
    "listings.emptyFiltered":{en:"No listings match your search.",ar:"لا توجد إعلانات مطابقة لبحثك."},
    "nav.home":{en:"Home",ar:"الرئيسية"},
    "qb.home":{en:"Home",ar:"الرئيسية"}, "qb.plates":{en:"License Plates",ar:"لوحات السيارات"}, "qb.numbers":{en:"Phone Numbers",ar:"أرقام الهواتف"},
    "nav.plates":{en:"License Plates ▾",ar:"لوحات السيارات ▾"},
    "nav.plates.all":{en:"See Car Plates (All)",ar:"عرض كل لوحات السيارات"},
    "nav.numbers":{en:"Phone Numbers ▾",ar:"أرقام الهواتف ▾"},
    "nav.numbers.all":{en:"See Phone Numbers (All)",ar:"عرض كل أرقام الهواتف"},
    "nav.uploadOnCar":{en:"Add a new plate",ar:"إضافة لوحة جديدة"},
    "nav.uploadMultiPlates":{en:"Add new plates (multiple)",ar:"إضافة لوحات جديدة (متعددة)"},
    "nav.uploadMulti":{en:"Upload New (Multiple)",ar:"إضافة أرقام جديدة (متعددة)"},
    "nav.uploadNumberSingle":{en:"Add a new number",ar:"إضافة رقم جديد"},
    "nav.uploadNumberBg":{en:"Upload Number On Background",ar:"إضافة رقم على خلفية"},
    "nav.uploadPackage":{en:"Upload Package",ar:"إضافة باقة"},
    "nav.uploadDiscount":{en:"Upload Discount",ar:"إضافة عرض خصم"},
    "nav.more":{en:"More ▾",ar:"المزيد ▾"},
    "sort.label":{en:"Sort by",ar:"الترتيب"},
    "sort.newest":{en:"Newest",ar:"الأحدث"},
    "sort.priceAsc":{en:"Price: low to high",ar:"السعر: من الأقل للأعلى"},
    "sort.priceDesc":{en:"Price: high to low",ar:"السعر: من الأعلى للأقل"},
    "results.count":{en:"{n} results",ar:"عدد النتائج: {n}"},
    "results.one":{en:"1 result",ar:"نتيجة واحدة"},
    "carrier.zain":{en:"Zain",ar:"زين"},"carrier.orange":{en:"Orange",ar:"أورانج"},"carrier.umniah":{en:"Umniah",ar:"أمنية"},
    "detail.demoAd":{en:"This is a sample listing that shows how the site looks",ar:"هذا إعلان تجريبي لعرض شكل الموقع"},
    "detail.sellerNoPhone":{en:"The seller has not added a contact number yet",ar:"لم يضف البائع رقم تواصل بعد"},
    "detail.platformNote":{en:"Souq Al Arqam is an advertising and direct-contact platform. It does not guarantee sales, payments or the accuracy of any listing.",ar:"سوق الأرقام منصة إعلانات وتواصل مباشر، ولا تضمن عمليات البيع أو الدفع أو صحة أي إعلان."},
    "dash.noPhoneTitle":{en:"Your contact number is missing",ar:"رقم التواصل غير مضاف إلى حسابك"},
    "dash.noPhoneBody":{en:"Buyers cannot call or WhatsApp you without a number. Please contact support to add it to your account.",ar:"لا يستطيع المشترون الاتصال بك أو مراسلتك على واتساب بدون رقم. تواصل مع الدعم لإضافته إلى حسابك."},
    "dash.noPhoneBtn":{en:"Contact support",ar:"تواصل مع الدعم"},
    "nav.draw":{en:"Draw a car plate",ar:"ارسم لوحة سيارة"},
    "nav.how":{en:"How does the site work?",ar:"كيف يعمل الموقع؟"},
    "how.tag":{en:"Quick guide",ar:"دليل سريع"},
    "how.title":{en:"How does Souq Al Arqam work?",ar:"كيف يعمل سوق الأرقام؟"},
    "how.sub":{en:"A short video: signing up, posting an ad, contacting sellers, negotiating, and staying safe.",ar:"فيديو قصير: التسجيل، نشر الإعلان، التواصل مع البائع، المفاوضات، ونصائح لتجنّب الاحتيال."},
    "how.watch":{en:"Watch the video",ar:"شاهد الفيديو"},
    "how.close":{en:"Close",ar:"إغلاق"},
    "how.t1":{en:"Seller sign-up",ar:"تسجيل البائع"},"how.t2":{en:"Posting an ad",ar:"نشر الإعلان"},"how.t3":{en:"Contacting the seller",ar:"تواصل المشتري"},"how.t4":{en:"Negotiation",ar:"المفاوضات"},"how.t5":{en:"Our role and limits",ar:"دور الموقع وحدوده"},"how.t6":{en:"Avoiding fraud",ar:"تجنّب الاحتيال"},
    "nav.contact":{en:"Contact Us",ar:"اتصل بنا"},
    "nav.about":{en:"About Us",ar:"من نحن"},
    "nav.privacy":{en:"Privacy Policy",ar:"سياسة الخصوصية"},
    "nav.refund":{en:"Refund Policy",ar:"سياسة الاسترجاع"},
    "nav.terms":{en:"Terms",ar:"الشروط والأحكام"},
    "nav.register":{en:"Register",ar:"تسجيل"},

    "hero.breadcrumb":{en:"/ License plates and phone numbers",ar:"/ لوحات السيارات وأرقام الهواتف"},
    "hero.eyebrow":{en:"Jordanian marketplace",ar:"منصة أردنية"},
    "hero.title":{en:'License plates &amp; phone numbers',ar:'لوحات سيارات و أرقام هواتف'},
    "hero.lead":{en:"A Jordanian platform dedicated to buying and selling license plates and VIP mobile numbers.",ar:"منصة أردنية متخصصة في بيع وشراء لوحات السيارات وأرقام الموبايل المميزة."},
    "hero.browsePlates":{en:"Browse Car Plates",ar:"تصفح لوحات السيارات"},
    "hero.browseNumbers":{en:"Browse Phone Numbers",ar:"تصفح أرقام الهواتف"},


    "stats.plates":{en:"License Plates",ar:"لوحات السيارات"},
    "stats.numbers":{en:"Phone Numbers",ar:"أرقام الهواتف"},

    "marketplace.tag":{en:"Marketplace",ar:"السوق"},
    "marketplace.title":{en:"What you can find here",ar:"ما الذي ستجده هنا"},
    "marketplace.subtitle":{en:"License plates and phone numbers — all in one place.",ar:"لوحات السيارات وأرقام الهواتف — كل شيء في مكان واحد."},

    "cat.plates.title":{en:"Car Plates",ar:"لوحات السيارات"},
    "cat.plates.desc":{en:"Single digits, repeats and rare codes.",ar:"أرقام مفردة ومتكررة ورموز نادرة."},
    "cat.numbers.title":{en:"Phone Numbers",ar:"أرقام الهواتف"},
    "cat.numbers.desc":{en:"VIP phone numbers: 079 , 078 , 077 , 0722",ar:"أرقام هواتف مميزة: \u200E079 , 078 , 077 , 0722\u200E"},
    "cat.packages.title":{en:"Packages",ar:"الباقات"},
    "cat.packages.desc":{en:"Several plates or numbers under one price.",ar:"عدة لوحات أو أرقام بسعر واحد."},
    "cat.packages.cta":{en:"View packages →",ar:"عرض الباقات ←"},
    "cat.draw.title":{en:"Draw a car plate",ar:"ارسم لوحة سيارة"},
    "cat.draw.desc":{en:"Put your number on a car and download the design.",ar:"اكتب رقمك على سيارتك وحمّل التصميم."},
    "cat.draw.cta":{en:"Start drawing →",ar:"ابدأ الرسم ←"},
    "bundle.tab.plates":{en:"License plate packages",ar:"باقات لوحات السيارات"},
    "bundle.tab.numbers":{en:"Phone number packages",ar:"باقات أرقام الهاتف"},
    "nav.bundles":{en:"Packages ▾",ar:"الباقات ▾"},
    "nav.bundles.all":{en:"See Packages (All)",ar:"عرض الباقات (الكل)"},
    "page.bundles.eyebrow":{en:"Packages",ar:"الباقات"},
    "page.bundles.title":{en:"Plate & number bundles",ar:"باقات لوحات وأرقام مميزة"},
    "page.bundles.lead":{en:"Several special license plates or mobile numbers sold together under one price.",ar:"عدة لوحات سيارات أو أرقام موبايل مميزة تُباع معاً بسعر واحد."},
    "feature.plates.title":{en:"License Plates",ar:"لوحات السيارات"},
    "feature.plates.desc":{en:"Jordanian license plates, all codes and numbers.",ar:"لوحات سيارات أردنية، كل الرموز والأرقام."},
    "feature.plates.count":{en:"90,000+ listings",ar:"+90,000 إعلان"},
    "feature.plates.cta":{en:"Browse car plates →",ar:"تصفح لوحات السيارات ←"},
    "feature.numbers.title":{en:"Phone Numbers",ar:"أرقام الهواتف"},
    "feature.numbers.desc":{en:"VIP and standard phone numbers from every carrier.",ar:"أرقام هواتف مميزة وعادية من جميع شركات الاتصالات."},
    "feature.numbers.count":{en:"120,000+ listings",ar:"+120,000 إعلان"},
    "feature.numbers.cta":{en:"Browse phone numbers →",ar:"تصفح أرقام الهواتف ←"},

    "urgent.title":{en:"Need to sell your asset urgently?",ar:"تحتاج تبيع بسرعة؟"},
    "urgent.desc":{en:"Get your plate or number in front of serious buyers fast, with priority placement.",ar:"اعرض لوحتك أو رقمك أمام مشترين جادين بسرعة، مع أولوية الظهور."},
    "urgent.cta":{en:"Yes, Urgent!",ar:"نعم، مستعجل!"},

    "links.tag":{en:"Resources",ar:"مصادر"},
    "links.title":{en:"Useful links",ar:"روابط مفيدة"},
    "links.subtitle":{en:"Official Jordanian resources for licensing, fines and telecom services.",ar:"مصادر أردنية رسمية للترخيص والمخالفات وخدمات الاتصالات."},
    "links.psd.name":{en:"Public Security Directorate – Traffic & Licensing",ar:"مديرية الأمن العام – السير والترخيص"},
    "links.psd.desc":{en:"Vehicle and driver licensing, traffic fines and plate services in Jordan.",ar:"ترخيص المركبات والسائقين والمخالفات المرورية وخدمات اللوحات في الأردن."},
    "links.trc.name":{en:"Telecommunications Regulatory Commission",ar:"هيئة تنظيم قطاع الاتصالات"},
    "links.trc.desc":{en:"Regulator of mobile operators and numbering in Jordan (Zain, Orange, Umniah).",ar:"الجهة المنظِّمة لمشغلي الهاتف المحمول والترقيم في الأردن (زين، أورنج، أمنية)."},
    "links.snd.name":{en:"Sanad – Government Services",ar:"سند – الخدمات الحكومية"},
    "links.snd.desc":{en:"The official portal for e-government services in Jordan.",ar:"البوابة الرسمية للخدمات الحكومية الإلكترونية في الأردن."},
    "links.visit":{en:"Visit the website →",ar:"زيارة الموقع ←"},

    "seo.home.t":{en:"Jordan's marketplace for special car numbers and VIP mobile numbers",ar:"سوق أرقام السيارات وأرقام الموبايل المميزة في الأردن"},
    "seo.home.p":{en:"Souq Al Arqam is a Jordanian marketplace for buying and selling special license plates and VIP phone numbers. Here you find quad, five-digit and repeating car numbers, and special Zain, Orange and Umniah mobile numbers, listed directly by owners and dealers.",ar:"سوق الأرقام منصة أردنية متخصصة في بيع وشراء لوحات السيارات المميزة وأرقام الهواتف المميزة. تجد هنا نمر سيارات رباعية وخماسية ومكررة، وأرقام موبايل مميزة من زين وأورانج وأمنية، يعرضها أصحابها والتجار مباشرة."},
    "seo.home.p2":{en:"Browse <a href=\"plates.html\">car numbers and plates</a> or <a href=\"numbers.html\">VIP mobile numbers</a> without registering, and filter by code, number or price. When you find the right one, log in to see the contact details and talk to the seller by call or WhatsApp. Selling? List a plate or number in minutes, or offer several together in <a href=\"bundles.html\">a bundle</a>, and try any number on your car with <a href=\"plate-designer.html\">the plate designer</a>.",ar:"تصفّح <a href=\"plates.html\">أرقام ولوحات السيارات</a> أو <a href=\"numbers.html\">أرقام الموبايل المميزة</a> بدون تسجيل، وفلتر بالرمز أو الرقم أو السعر. وعندما تجد ما يناسبك، سجّل الدخول لعرض بيانات التواصل وتحدّث مع البائع بالاتصال أو واتساب. تريد بيع رقمك؟ أضف لوحة أو رقماً خلال دقائق، أو اعرض عدة أرقام معاً في <a href=\"bundles.html\">باقة واحدة</a>، وجرّب شكل أي رقم على سيارتك من خلال أداة <a href=\"plate-designer.html\">ارسم لوحة سيارة</a>."},
    "seo.home.q1":{en:"How do I find a special car number or plate?",ar:"كيف أبحث عن رقم سيارة أو لوحة مميزة؟"},
    "seo.home.a1":{en:"Open the license plates page and use the filters to choose the code, number and price. The matching available plates are shown.",ar:"افتح صفحة لوحات السيارات واستخدم الفلاتر لاختيار الرمز والرقم والسعر، فتظهر لك اللوحات المتاحة المطابقة."},
    "seo.home.q2":{en:"Which mobile carriers have VIP numbers?",ar:"ما شركات الاتصالات التي تتوفر لها أرقام مميزة؟"},
    "seo.home.a2":{en:"VIP numbers are listed for Zain, Orange and Umniah, and you can narrow the results with the filters on the phone numbers page.",ar:"تتوفر أرقام مميزة لشركات زين وأورانج وأمنية، ويمكنك تضييق النتائج بالفلاتر من صفحة أرقام الهواتف."},
    "seo.home.q3":{en:"How do I contact the seller?",ar:"كيف أتواصل مع البائع؟"},
    "seo.home.a3":{en:"Open the listing page and log in to see the contact details, then talk to the seller directly by call or WhatsApp.",ar:"افتح صفحة الإعلان وسجّل الدخول لعرض بيانات التواصل، ثم تحدّث مع البائع مباشرة بالاتصال أو واتساب."},
    "seo.home.q4":{en:"How do I list my plate or number for sale?",ar:"كيف أعرض لوحتي أو رقمي للبيع؟"},
    "seo.home.a4":{en:"Create an account, press «Add plate» or «Add number», and enter the details and price (the price is optional).",ar:"أنشئ حساباً ثم اضغط «أضف لوحة» أو «أضف رقم»، وأدخل البيانات والسعر (السعر اختياري)."},
    "seo.home.q5":{en:"Can I see my plate on a car?",ar:"هل أستطيع رؤية لوحتي على سيارة؟"},
    "seo.home.a5":{en:"Yes. On the «Draw a car plate» page enter the code and number, choose a car, then download the design.",ar:"نعم، من صفحة «ارسم لوحة سيارة» اكتب الرمز والرقم، واختر السيارة، ثم حمّل التصميم."},
    "seo.home.q6":{en:"What should I check before buying?",ar:"ما الذي أتحقق منه قبل الشراء؟"},
    "seo.home.a6":{en:"Meet the seller in person, do not transfer money to their bank account in advance, and verify ownership and the transfer procedure with the competent official authority before paying.",ar:"قابل البائع شخصياً ولا تحوّل أي مبلغ إلى حسابه البنكي مسبقاً، وتحقق من الملكية ومن إجراءات نقل الملكية لدى الجهات الرسمية المختصة قبل الدفع."},
    "seo.plates.t":{en:"Special car numbers for sale in Jordan",ar:"أرقام سيارات مميزة للبيع في الأردن"},
    "seo.plates.p":{en:"Looking for a special number for your car? On Souq Al Arqam you find Jordanian license plates listed directly by their owners, from quad and five-digit numbers to repeating, sequential and single-digit numbers. Every listing shows the plate as it really looks, with its code and number, so you know exactly what you are buying.",ar:"تبحث عن نمرة مميزة لسيارتك؟ في سوق الأرقام تجد لوحات سيارات أردنية يعرضها أصحابها مباشرة، من الأرقام الرباعية والخماسية إلى الأرقام المكررة والمتسلسلة وأرقام الخانة الواحدة. كل إعلان يعرض اللوحة بشكلها الحقيقي مع الرمز والرقم، لتعرف بالضبط ما الذي تشتريه."},
    "seo.plates.p2":{en:"Pick the code and number in the filters at the top to narrow the results, and browse without registering. When you find the right number, log in to see the contact details and talk to the seller by call or WhatsApp; you negotiate the price directly, with no middlemen. Have a special car number to sell? Add your listing in minutes, or offer several plates together in <a href=\"bundles.html\">one bundle</a>.",ar:"اختر الرمز والرقم من الفلاتر أعلى الصفحة لتضييق النتائج، وتصفّح بدون تسجيل. وعندما تجد الرقم المناسب، سجّل الدخول لعرض بيانات التواصل وتحدّث مع البائع بالاتصال أو واتساب، والتفاوض على السعر يكون بينكما مباشرة دون وسطاء. عندك رقم سيارة مميز وتريد بيعه؟ أضف إعلانك خلال دقائق، أو اعرض عدة لوحات معاً في <a href=\"bundles.html\">باقة واحدة</a>."},
    "seo.plates.q1":{en:"How do I search for a plate by code and number?",ar:"كيف أبحث عن لوحة بالرمز والرقم؟"},
    "seo.plates.a1":{en:"Use the filters at the top of the page to choose the code and number and narrow the results; the matching plates appear.",ar:"استخدم الفلاتر أعلى الصفحة لاختيار الرمز والرقم وتضييق النتائج، فتظهر اللوحات المطابقة."},
    "seo.plates.q2":{en:"How do I contact the plate owner?",ar:"كيف أتواصل مع صاحب اللوحة؟"},
    "seo.plates.a2":{en:"Open the listing and log in to see the contact details, then contact the seller by call or WhatsApp.",ar:"افتح الإعلان وسجّل الدخول لعرض بيانات التواصل، ثم تواصل مع البائع بالاتصال أو واتساب."},
    "seo.plates.q3":{en:"What should I check before buying a car number?",ar:"ما الذي أتحقق منه قبل شراء رقم سيارة؟"},
    "seo.plates.a3":{en:"Meet the seller in person, do not transfer any money in advance, and verify the plate's ownership and the transfer procedure with the competent official authority before paying.",ar:"قابل البائع شخصياً، ولا تحوّل أي مبلغ مسبقاً، وتحقق من ملكية اللوحة وإجراءات نقل الملكية لدى الجهات الرسمية المختصة قبل الدفع."},
    "seo.numbers.t":{en:"Special Zain, Orange and Umniah numbers",ar:"أرقام هواتف مميزة من زين وأورانج وأمنية"},
    "seo.numbers.p":{en:"A special mobile number is easy for your customers and friends to remember. On Souq Al Arqam you find special numbers on Zain (079 and 0722), Orange (077) and Umniah (078), from repeating and sequential numbers to easy-to-remember numbers for business or personal use, all listed directly by their owners or dealers.",ar:"رقم موبايل مميز يسهل على عملائك وأصدقائك حفظه. في سوق الأرقام تجد أرقاماً مميزة على شبكات زين (079 و0722) وأورانج (077) وأمنية (078)، من أرقام مكررة ومتسلسلة إلى أرقام سهلة الحفظ تناسب الأعمال والاستخدام الشخصي، وكلها من إعلانات أصحابها أو التجار مباشرة."},
    "seo.numbers.p2":{en:"Choose the number code and use the filter options to reach the number you want quickly, without registering. Once you pick a number, log in to see the contact details and talk to the seller by call or WhatsApp. Selling a special number? Add it now, or offer a set of numbers together in <a href=\"bundles.html\">a bundle</a>.",ar:"اختر بادئة الرقم واستخدم خيارات الفلترة لتصل إلى الرقم الذي تريده بسرعة، دون الحاجة إلى تسجيل. وعند اختيار الرقم، سجّل الدخول لعرض بيانات التواصل وتحدّث مع البائع بالاتصال أو واتساب. تبيع رقماً مميزاً؟ أضف رقمك الآن، أو اعرض مجموعة أرقام معاً في <a href=\"bundles.html\">باقة</a>."},
    "seo.numbers.q1":{en:"How do I find a VIP number?",ar:"كيف أبحث عن رقم مميز؟"},
    "seo.numbers.a1":{en:"Choose the network code (079, 078, 077 or 0722) and use the extra filter options to narrow the results.",ar:"اختر رمز الشبكة (079 أو 078 أو 077 أو 0722) واستخدم خيارات الفلترة الإضافية لتضييق النتائج."},
    "seo.numbers.q2":{en:"How do I contact the number's owner?",ar:"كيف أتواصل مع صاحب الرقم؟"},
    "seo.numbers.a2":{en:"Open the listing and log in to see the contact details, then talk to the seller by call or WhatsApp.",ar:"افتح الإعلان وسجّل الدخول لعرض بيانات التواصل، ثم تحدّث مع البائع بالاتصال أو واتساب."},
    "seo.numbers.q3":{en:"What should I check before buying a number?",ar:"ما الذي أتحقق منه قبل شراء رقم؟"},
    "seo.numbers.a3":{en:"Meet the seller in person, do not transfer any money in advance, and verify ownership and the number transfer procedure with the relevant carrier before paying.",ar:"قابل البائع شخصياً، ولا تحوّل أي مبلغ مسبقاً، وتحقق من الملكية ومن إجراءات نقل ملكية الرقم لدى شركة الاتصالات المعنية قبل الدفع."},
    "seo.bundles.t":{en:"Special number bundles for sale",ar:"باقات أرقام مميزة للبيع"},
    "seo.bundles.p":{en:"A bundle is a set of special license plates or mobile numbers that a seller offers together at one price. It suits companies that want similar numbers for staff or a fleet, families looking for matching numbers, and dealers selling several numbers at once.",ar:"الباقة مجموعة من لوحات السيارات أو أرقام الموبايل المميزة يعرضها البائع معاً بسعر واحد. تناسب الشركات التي تريد أرقاماً متقاربة لموظفيها أو لأسطول سياراتها، والعائلات التي تبحث عن أرقام متشابهة، والتجار الذين يبيعون أكثر من رقم دفعة واحدة."},
    "seo.bundles.p2":{en:"Choose between plate bundles and phone number bundles, and open a bundle to see every number it includes. Log in to see the seller's contact details. To browse single numbers, go to <a href=\"plates.html\">license plates</a> or <a href=\"numbers.html\">mobile numbers</a>.",ar:"اختر بين باقات لوحات السيارات وباقات أرقام الهاتف، وافتح الباقة لترى كل الأرقام التي تتضمنها. وللتواصل مع البائع، سجّل الدخول لعرض بيانات التواصل. ولتصفّح الأرقام المفردة، انتقل إلى <a href=\"plates.html\">لوحات السيارات</a> أو <a href=\"numbers.html\">أرقام الموبايل</a>."},
    "seo.bundles.q1":{en:"What is a bundle?",ar:"ما الباقة؟"},
    "seo.bundles.a1":{en:"A set of plates or numbers that a seller offers together at one price.",ar:"مجموعة من اللوحات أو الأرقام يعرضها البائع معاً بسعر واحد."},
    "seo.bundles.q2":{en:"How do I contact a bundle seller?",ar:"كيف أتواصل مع بائع الباقة؟"},
    "seo.bundles.a2":{en:"Open the listing and log in to see the contact details, then contact the seller by call or WhatsApp.",ar:"افتح الإعلان وسجّل الدخول لعرض بيانات التواصل، ثم تواصل مع البائع بالاتصال أو واتساب."},
    "seo.designer.t":{en:"Souq Al Arqam tools: see your plate on a car",ar:"أدوات سوق الأرقام: شاهد لوحتك على سيارة"},
    "seo.designer.p":{en:"Draw a Jordanian license plate with your code and number on a car of your choice. Sign in to your Souq Al Arqam account to use the tool; the design is saved in My Prints and the plate is listed for sale when you download it.",ar:"ارسم لوحة سيارة أردنية برمزك ورقمك على سيارة من اختيارك. لاستخدام الأداة سجّل الدخول بحسابك في سوق الأرقام، ويُحفظ التصميم في «مطبوعاتي» عند تحميله، ويُنشر الرقم أيضاً في لوحات البيع."},
    "seo.designer.q1":{en:"What is this tool?",ar:"ما هذه الأداة؟"},
    "seo.designer.a1":{en:"A tool that lets you enter your plate code and number and choose a car to see the plate on it, then download the design.",ar:"أداة تتيح لك كتابة رمز ورقم لوحتك واختيار سيارة لترى اللوحة عليها، ثم تحميل التصميم."},
    "seo.designer.q2":{en:"Why use it?",ar:"لماذا أستخدمها؟"},
    "seo.designer.a2":{en:"To see how your plate looks on a car before buying, or to present your plate for sale with a clear, realistic image.",ar:"لتعرف شكل لوحتك على سيارة قبل الشراء أو لتعرض لوحتك للبيع بصورة واضحة وواقعية."},
    "seo.designerLink":{en:"Draw a plate on a car",ar:"ارسم لوحة على سيارة"},
    "about.tag":{en:"About us",ar:"من نحن"},
    "about.title":{en:"About Souq Al Arqam",ar:"عن سوق الأرقام"},
    "about.sub":{en:"Where distinguished numbers find their owners.",ar:"حيث تجد الأرقام المميزة أصحابها."},
    "about.p1":{en:"<b>Souq Al Arqam</b> is a Jordanian digital marketplace dedicated to buying and selling distinguished vehicle plates and VIP phone numbers (Zain, Orange and Umniah), built around the needs of the local market.",ar:"<b>سوق الأرقام</b> منصة أردنية رقمية متخصصة في بيع وشراء لوحات المركبات المميزة وأرقام الهواتف المميزة (زين وأورانج وأمنية)، صُمّمت لتلائم احتياجات السوق المحلي."},
    "about.p2":{en:"We connect sellers and buyers directly, without middlemen: browse listings, filter precisely, and contact the owner or dealer in a few taps. Our aim is a clear, trustworthy and effortless experience from the first search to the final deal.",ar:"نربط البائع بالمشتري مباشرة ودون وسطاء: تصفّح الإعلانات، وفلتر بدقة، وتواصل مع المالك أو التاجر بلمسات قليلة. هدفنا تجربة واضحة وموثوقة وسهلة من أول بحث حتى إتمام الصفقة."},
    "why.tag":{en:"Why us",ar:"مميزاتنا"},
    "why.title":{en:"Why choose Souq Al Arqam?",ar:"لماذا تختار سوق الأرقام؟"},
    "why.sub":{en:"Ease of access, trust, and a showcase for your listings.",ar:"سهولة الوصول، وضمان الموثوقية، وتمييز إعلاناتك."},
    "why.1.t":{en:"Easy to use",ar:"سهولة الاستخدام"},
    "why.1.d":{en:"Browse and filter by code, number or price with no sign-up needed, then sign in to see the owner's contact details.",ar:"تصفّح وفلتر بالكود أو الرقم أو السعر دون الحاجة إلى تسجيل، وسجّل الدخول لتظهر لك بيانات التواصل مع المالك."},
    "why.2.t":{en:"Trusted sellers",ar:"بائعون موثوقون"},
    "why.2.d":{en:"The site team gives a verification badge to accounts it has reviewed; it appears next to the seller name. No badge does not mean the account is untrustworthy, but always verify ownership before paying.",ar:"تمنح إدارة الموقع شارة التوثيق للحسابات التي راجعتها، وتظهر بجانب اسم البائع. غياب الشارة لا يعني أن الحساب غير موثوق، لكن تحقق دائماً من الملكية قبل الدفع."},
    "why.3.t":{en:"Stand-out listings",ar:"إعلانات بارزة"},
    "why.3.d":{en:"Every plate and number is shown as a clear, realistic image, with featured placement for the best offers.",ar:"تُعرض كل لوحة ورقم بصورة واضحة وواقعية، مع ظهور مميز لأفضل العروض."},
    "why.4.t":{en:"Direct contact",ar:"تواصل مباشر"},
    "why.4.d":{en:"Talk to the seller directly by call or WhatsApp. No middlemen and no commissions.",ar:"تحدّث مع البائع مباشرة بالاتصال أو واتساب، دون وسطاء ودون عمولات."},
    "cu.tag":{en:"Contact",ar:"تواصل"},
    "cu.title":{en:"Contact us",ar:"اتصل بنا"},
    "cu.sub":{en:"Questions, suggestions or a problem with a listing? Write to us and we will reply as soon as we can.",ar:"لديك سؤال أو اقتراح أو مشكلة في إعلان؟ راسلنا وسنرد عليك بأقرب وقت."},
    "cu.name":{en:"Your name",ar:"الاسم"},
    "cu.email":{en:"Email",ar:"البريد الإلكتروني"},
    "cu.msg":{en:"Your message",ar:"رسالتك"},
    "cu.send":{en:"Send",ar:"إرسال"},
    "cu.general":{en:"General inquiries",ar:"الاستفسارات العامة"},
    "cu.support":{en:"Support",ar:"الدعم"},
    "register.kicker":{en:"Join Souq Al Arqam",ar:"انضم إلى سوق الأرقام"},
    "register.title":{en:"Enjoy our services — register now",ar:"استمتع بخدماتنا — سجّل الآن"},
    "register.desc":{en:"Create a free account to list, buy, sell and negotiate on license plates and phone numbers.",ar:"أنشئ حساباً مجانياً لعرض وشراء وبيع والتفاوض على لوحات السيارات وأرقام الهواتف."},
    "register.cta":{en:"Register Now",ar:"سجّل الآن"},
    "register.preview":{en:"website preview",ar:"معاينة الموقع"},

    "tags.tag":{en:"Browse by category",ar:"تصفح حسب الفئة"},
    "tags.title":{en:"Tag clouds",ar:"سحابة الوسوم"},

    "short.tag":{en:"Quick access",ar:"وصول سريع"},
    "short.title":{en:"Short links",ar:"روابط سريعة"},
    "community.tag":{en:"Community",ar:"المجتمع"},
    "community.title":{en:"Joined recently",ar:"انضموا مؤخراً"},
    "time.5min":{en:"Joined 5 minutes ago",ar:"انضم قبل 5 دقائق"},
    "time.6min":{en:"Joined 6 minutes ago",ar:"انضم قبل 6 دقائق"},
    "time.26min":{en:"Joined 26 minutes ago",ar:"انضم قبل 26 دقيقة"},

    "footer.tagline":{en:"A Jordanian platform for buying and selling license plates and VIP mobile numbers.",ar:"منصة أردنية متخصصة في بيع وشراء لوحات السيارات وأرقام الموبايل المميزة."},
    "footer.marketplace":{en:"Marketplace",ar:"السوق"},
    "footer.company":{en:"Company",ar:"الشركة"},
    "footer.legal":{en:"Legal",ar:"قانوني"},
    "footer.copyright":{en:"© 2026 Souq Al Arqam Commercial Broker",ar:"© 2026 سوق الأرقام للوساطة التجارية"},

    "nav.login":{en:"Login",ar:"دخول"},
    "nav.logout":{en:"Logout",ar:"خروج"},
    "modal.title":{en:"Create your account",ar:"أنشئ حسابك"},
    "modal.subtitle":{en:"Register with your email to list, buy and negotiate plates and numbers.",ar:"سجّل ببريدك الإلكتروني لعرض وشراء والتفاوض على اللوحات والأرقام."},
    "modal.username":{en:"Username",ar:"اسم المستخدم"},
    "modal.usernamePlaceholder":{en:"e.g. ahmad_k",ar:"مثال: ahmad_k"},
    "modal.usernameHint":{en:"3–20 characters: letters, numbers, . or _",ar:"من 3 إلى 20 حرفاً: أحرف إنجليزية وأرقام و . أو _"},
    "modal.usernameErr":{en:"Username must be 3–20 characters: letters, numbers, . or _",ar:"اسم المستخدم من 3 إلى 20 حرفاً: أحرف إنجليزية وأرقام و . أو _"},
    "modal.usernameTaken":{en:"This username is already taken. Please choose another.",ar:"اسم المستخدم مستخدم مسبقاً. اختر اسماً آخر."},
    "modal.usernameFree":{en:"Username is available.",ar:"اسم المستخدم متاح."},
    "modal.first":{en:"First name",ar:"الاسم الأول"},
    "modal.firstPlaceholder":{en:"Ahmad",ar:"أحمد"},
    "modal.last":{en:"Last name",ar:"الاسم الأخير"},
    "modal.lastPlaceholder":{en:"Khalil",ar:"خليل"},
    "modal.nameErr":{en:"Required (at least 2 characters).",ar:"مطلوب (حرفان على الأقل)."},
    "modal.phone":{en:"Phone number",ar:"رقم الهاتف"},
    "modal.phonePlaceholder":{en:"79 123 4567",ar:"79 123 4567"},
    "modal.phoneErr":{en:"Enter a valid phone number (at least 7 digits) for the selected country.",ar:"أدخل رقم هاتف صحيح (7 أرقام على الأقل) حسب الدولة المختارة."},
    "modal.password":{en:"Password",ar:"كلمة المرور"},
    "modal.agree":{en:"I agree to the",ar:"أوافق على"},
    "modal.and":{en:"and",ar:"و"},
    "modal.agreeNeeded":{en:"Please accept the Terms and Privacy Policy to continue.",ar:"يرجى الموافقة على الشروط وسياسة الخصوصية للمتابعة."},
    "report.reason":{en:"Reason for reporting",ar:"سبب الإبلاغ"},
    "report.send":{en:"Send report",ar:"إرسال البلاغ"},
    "modal.passwordPlaceholder":{en:"At least 6 characters",ar:"6 أحرف على الأقل"},
    "modal.passwordErr":{en:"Password must be at least 6 characters.",ar:"كلمة المرور 6 أحرف على الأقل."},
    "dash.name":{en:"Name",ar:"الاسم"},
    "modal.email":{en:"Email",ar:"البريد الإلكتروني"},
    "modal.emailPlaceholder":{en:"name@example.com",ar:"name@example.com"},
    "modal.emailErr":{en:"Enter a valid email address.",ar:"أدخل بريدًا إلكترونيًا صحيحًا."},
    "modal.phoneTaken":{en:"This phone number is already used by another account.",ar:"رقم الهاتف هذا مستخدم في حساب آخر."},
    "login.forgot":{en:"Forgot password?",ar:"نسيت كلمة المرور؟"},
    "forgot.title":{en:"Reset your password",ar:"استعادة كلمة المرور"},
    "forgot.subtitle":{en:"Enter your email and we will send you a verification code.",ar:"أدخل بريدك الإلكتروني وسنرسل لك رمز تحقق."},
    "forgot.send":{en:"Send code",ar:"إرسال الرمز"},
    "forgot.back":{en:"Back to log in",ar:"العودة لتسجيل الدخول"},
    "otp.title":{en:"Enter the code",ar:"أدخل الرمز"},
    "otp.sent":{en:"We sent a verification code to",ar:"أرسلنا رمز تحقق إلى"},
    "otp.code":{en:"Verification code",ar:"رمز التحقق"},
    "otp.newPw":{en:"New password",ar:"كلمة المرور الجديدة"},
    "otp.verify":{en:"Verify",ar:"تحقق"},
    "otp.resend":{en:"Resend code",ar:"إعادة إرسال الرمز"},
    "otp.resendIn":{en:"Resend code in {s}s",ar:"إعادة الإرسال بعد {s} ث"},
    "otp.bad":{en:"The code is wrong or has expired.",ar:"الرمز غير صحيح أو انتهت صلاحيته."},
    "otp.sentAgain":{en:"A new code was sent.",ar:"تم إرسال رمز جديد."},
    "otp.resetDoneTitle":{en:"Password updated",ar:"تم تحديث كلمة المرور"},
    "otp.resetDoneDesc":{en:"You are now signed in with your new password.",ar:"تم تسجيل دخولك بكلمة المرور الجديدة."},
    "otp.existsTitle":{en:"Welcome back",ar:"أهلاً بعودتك"},
    "otp.existsDesc":{en:"This email already has an account and you are signed in. Use \u201cForgot password\u201d if you need a new password.",ar:"هذا البريد لديه حساب بالفعل وتم تسجيل دخولك. استخدم \u201cنسيت كلمة المرور\u201d إن احتجت كلمة مرور جديدة."},
    "modal.submit":{en:"Continue",ar:"متابعة"},
    "modal.haveAccount":{en:"Already have an account?",ar:"لديك حساب بالفعل؟"},
    "modal.goLogin":{en:"Log in",ar:"تسجيل الدخول"},
    "modal.noAccount":{en:"New here?",ar:"مستخدم جديد؟"},
    "modal.goRegister":{en:"Create an account",ar:"أنشئ حساباً"},
    "modal.successTitle":{en:"Account created!",ar:"تم إنشاء الحساب!"},
    "modal.successDesc":{en:"Welcome — your account is ready and you are now signed in.",
                          ar:"أهلاً بك — تم إنشاء حسابك وتسجيل دخولك."},
    "login.title":{en:"Log in",ar:"تسجيل الدخول"},
    "login.subtitle":{en:"Enter your email or phone number and your password.",ar:"أدخل بريدك الإلكتروني أو رقم هاتفك وكلمة المرور."},
    "login.id":{en:"Email or phone number",ar:"البريد الإلكتروني أو رقم الهاتف"},
    "login.idPlaceholder":{en:"name@example.com or +9627XXXXXXXX",ar:"name@example.com أو +9627XXXXXXXX"},
    "login.passwordPlaceholder":{en:"Your password",ar:"كلمة المرور"},
    "login.submit":{en:"Log in",ar:"دخول"},
    "login.err":{en:"Incorrect email, phone number or password.",ar:"البريد الإلكتروني أو رقم الهاتف أو كلمة المرور غير صحيحة."},
    "detail.title.plate":{en:"License plate {x} for sale",ar:"لوحة سيارة {x} للبيع"},
    "detail.title.number":{en:"Phone number {x} for sale",ar:"رقم هاتف {x} للبيع"},
    "nav.plates.crumb":{en:"License Plates",ar:"لوحات السيارات"},
    "nav.numbers.crumb":{en:"Phone Numbers",ar:"أرقام الهواتف"},
    "detail.by":{en:"By",ar:"بواسطة"},
    "detail.listed":{en:"Listed",ar:"أُضيف في"},
    "detail.sample":{en:"Listed recently",ar:"أُضيف حديثاً"},
    "detail.showContact":{en:"Show contact number",ar:"عرض الرقم للتواصل"},
    "detail.noContact":{en:"No contact number for this listing",ar:"لا يوجد رقم تواصل لهذا الإعلان"},
    "detail.waMessage":{en:"Hello, I'm interested in {x} listed on Souq Al Arqam",ar:"مرحباً، أنا مهتم بـ {x} المعروض في سوق الأرقام"},
    "detail.important":{en:"Important information",ar:"معلومات مهمة"},
    "detail.tip1":{en:"Do not transfer money directly.",ar:"لا تقم بتحويل المال مباشرة."},
    "detail.tip2":{en:"Meet the seller in person.",ar:"قابل البائع شخصياً."},
    "detail.tip3":{en:"Verify ownership and transfer procedures before paying.",ar:"تحقق من الملكية وإجراءات نقل الملكية قبل الدفع."},
    "detail.similar":{en:"Similar listings",ar:"إعلانات مشابهة"},
    "detail.loading":{en:"Loading...",ar:"جارٍ التحميل..."},
    "detail.notFound":{en:"This listing was not found.",ar:"لم يتم العثور على هذا الإعلان."},
    "contact.title":{en:"Important before contacting",ar:"هام قبل الاتصال"},
    "contact.careful":{en:"Be careful",ar:"كن حذراً"},
    "contact.safety":{en:"For your safety:",ar:"لأجل سلامتك:"},
    "contact.b1":{en:"Do not transfer any money directly to the seller's bank account.",ar:"لا تقم بتحويل أي مبالغ مالية مباشرةً إلى الحساب البنكي للبائع."},
    "contact.b2":{en:"Scammers may pose as trusted sellers.",ar:"قد ينتحل المحتالون صفة بائعين موثوقين."},
    "contact.b3":{en:"Meet the seller in person.",ar:"قابل البائع شخصياً."},
    "contact.disclaimerLabel":{en:"Disclaimer:",ar:"إخلاء المسؤولية:"},
    "contact.disclaimer":{en:"our platform is not responsible for any financial loss or fraud resulting from direct dealings.",ar:"منصتنا غير مسؤولة عن أي خسائر مالية أو حالات احتيال ناتجة عن التعاملات المباشرة."},
    "contact.whatsapp":{en:"WhatsApp",ar:"واتساب"},
    "contact.close":{en:"Close",ar:"إغلاق"},
    "pkg.title":{en:"Membership plans",ar:"باقات العضوية"},
    "pkg.lead":{en:"Choose the plan that fits the way you sell.",ar:"اختر الباقة التي تناسب طريقة بيعك."},
    "pkg.free":{en:"Free",ar:"المجانية"},
    "pkg.silver":{en:"Silver",ar:"الفضية"},
    "pkg.jod":{en:"JOD",ar:"دينار"},
    "pkg.month":{en:"month",ar:"شهرياً"},
    "pkg.f1":{en:"List unlimited cars",ar:"تحميل عدد لا محدود من السيارات"},
    "pkg.f2":{en:"Use the numbers services",ar:"استخدام خدمات الأرقام"},
    "pkg.f3":{en:"List unlimited car plates",ar:"تحميل عدد لا محدود من أرقام السيارات"},
    "pkg.f4":{en:"List unlimited phone numbers",ar:"تحميل عدد لا محدود من أرقام الهواتف"},
    "pkg.current":{en:"Current plan",ar:"العضوية الحالية"},
    "pkg.upgrade":{en:"Upgrade membership",ar:"ترقية العضوية"},
    "pkg.bannerTitle":{en:"Want to sell 10x faster?",ar:"تريد تبيع 10x مرات أسرع؟"},
    "pkg.bannerText":{en:"Upgrade your membership to list unlimited plates and numbers.",ar:"بترقية عضويتك، يمكنك تحميل عدد لا محدود من الإعلانات."},
    "dash.upgradeLink":{en:"View membership plans",ar:"عرض باقات العضوية"},
    "feat.title":{en:"Featured ad",ar:"إعلان مميز"},
    "feat.optional":{en:"(optional)",ar:"(اختياري)"},
    "feat.desc":{en:"Shown first and highlighted so more buyers see it.",ar:"يظهر في المقدمة وبشكل مميز ليراه مشترون أكثر."},
    "feat.pricesTitle":{en:"Duration",ar:"المدة"},
    "feat.2w":{en:"Two weeks",ar:"أسبوعان"},
    "feat.1m":{en:"One month",ar:"شهر"},
    "feat.forever":{en:"Unlimited",ar:"ما لا نهاية"},
    "feat.total":{en:"Fee to pay:",ar:"الرسوم المطلوبة:"},
    "feat.note":{en:"Featured ads are activated with an activation code only for now. No code? Contact us.",ar:"الإعلانات المميزة تُفعَّل حاليًا بكود التفعيل فقط. ليس لديك كود؟ تواصل معنا."},
    "feat.promoLabel":{en:"Activation code",ar:"كود التفعيل"},
    "feat.codeNeeded":{en:"Enter your activation code to make the ad featured.",ar:"أدخل كود التفعيل لجعل الإعلان مميزاً."},
    "feat.promoOk":{en:"Code accepted - your ad is featured now.",ar:"تم قبول الكود - إعلانك مميز الآن."},
    "feat.promoBad":{en:"The code is not valid.",ar:"الكود غير صالح."},
    "feat.badge":{en:"Featured",ar:"مميز"},
    "feat.pending":{en:"Featured - awaiting payment",ar:"مميز - بانتظار الدفع"},
    "feat.payTitle":{en:"To activate the featured ad",ar:"لتفعيل الإعلان المميز"},
    "feat.payBody":{en:"Transfer {amt} JOD via CliQ{alias}, then send us the transfer receipt with your ad number.",ar:"حوّل {amt} دينار عبر CliQ{alias}، ثم أرسل لنا إثبات التحويل مع رقم إعلانك."},
    "feat.payBtn":{en:"Contact us",ar:"تواصل معنا"},
    "feat.boxTitle":{en:"Make your ad featured",ar:"اجعل إعلانك مميزاً"},
    "feat.boxDesc":{en:"Featured ads are pinned first, in gold, on the home page and in the lists.",ar:"الإعلانات المميزة تظهر أولاً وباللون الذهبي في الصفحة الرئيسية والقوائم."},
    "feat.reqBtn":{en:"Make it featured",ar:"اجعله مميزاً"},
    "feat.upTitle":{en:"Upgrade to",ar:"ترقية إلى"},
    "feat.upBtn":{en:"Upgrade",ar:"ترقية"},
    "feat.activeNow":{en:"Your ad is featured",ar:"إعلانك مميز"},
    "feat.until":{en:"until",ar:"حتى"},
    "feat.reqSent":{en:"Request received. It is activated once the payment is confirmed.",ar:"تم استلام طلبك، ويتم التفعيل بعد تأكيد الدفع."},
    "feat.offerTitle":{en:"Make your ad featured (optional)",ar:"اجعل إعلانك مميزاً (اختياري)"},
    "feat.offerDesc":{en:"Your ad is already published. A featured ad is shown first and in gold so more buyers see it.",ar:"إعلانك منشور الآن. الإعلان المميز يظهر أولاً وباللون الذهبي ليراه مشترون أكثر."},
    "feat.skip":{en:"Not now",ar:"ليس الآن"},
    "feat.buying":{en:"Opening the store…",ar:"جارٍ فتح المتجر…"},
    "feat.buyFail":{en:"The purchase was not completed. If you were charged, reopen the app and it will be activated.",ar:"لم تكتمل عملية الشراء. إن تم الخصم فأعد فتح التطبيق وسيتم التفعيل."},
    "feat.reqErr":{en:"Could not send the request. Please try again.",ar:"تعذّر إرسال الطلب. حاول مرة أخرى."},
    "feat.homeTitle":{en:"Latest listings",ar:"أحدث الإعلانات"},
    "feat.homeSub":{en:"Featured ads first, then the newest listings.",ar:"الإعلانات المميزة أولاً ثم أحدث الإعلانات."},
    "feat.homeMore":{en:"Browse all →",ar:"تصفح الكل ←"},
    "upload.dupErr":{en:"This plate/number is already listed by another account.",ar:"هذا الرقم معروض مسبقاً من حساب آخر."},
    "upload.updatedTitle":{en:"Your ad was updated",ar:"تم تحديث إعلانك"},
    "upload.updatedDesc":{en:"This number was already listed, so we updated the old ad instead of adding a new one.",ar:"هذا الرقم معروض لديك مسبقاً، فحدّثنا الإعلان القديم بدل إضافة إعلان جديد."},
    "dash.favorites":{en:"Favorites",ar:"المفضلة"},
    "dash.noFavs":{en:"You have no favorites yet. Tap the heart on any ad to save it here.",ar:"لا توجد إعلانات في مفضلتك بعد. اضغط على القلب في أي إعلان لحفظه هنا."},
    "feat.ribbon":{en:"Featured",ar:"مميز"},
    "feat.callLabel":{en:"Call:",ar:"اتصال:"},
    "fav.title":{en:"Save to favorites",ar:"إضافة إلى المفضلة"},
    "dash.title":{en:"My account",ar:"حسابي"},
    "dash.profile":{en:"My profile",ar:"ملفي"},
    "dash.membership":{en:"Membership management",ar:"إدارة العضوية"},
    "dash.plates":{en:"My plates",ar:"لوحاتي المعروضة"},
    "dash.numbers":{en:"My numbers",ar:"أرقامي المعروضة"},
    "dash.package":{en:"My package",ar:"باقتي"},
    "dash.loginNeeded":{en:"Please log in to see your account.",ar:"سجّل الدخول لعرض حسابك."},
    "dash.phoneLocked":{en:"The phone number cannot be changed.",ar:"لا يمكن تغيير رقم الهاتف."},
    "dash.usernameLocked":{en:"The username cannot be changed.",ar:"لا يمكن تغيير اسم المستخدم."},
    "dash.save":{en:"Save changes",ar:"حفظ التعديلات"},
    "dash.saved":{en:"Your changes were saved.",ar:"تم حفظ التعديلات."},
    "dash.changePassword":{en:"Change password",ar:"تغيير كلمة المرور"},
    "dash.deleteAccount":{en:"Delete my account",ar:"حذف حسابي"},
    "dash.deleteWarn":{en:"This permanently deletes your account, your ads and your favourites. It cannot be undone.",ar:"سيُحذف حسابك وإعلاناتك ومفضلتك نهائيًا. لا يمكن التراجع عن ذلك."},
    "dash.deleteBtn":{en:"Delete my account",ar:"حذف حسابي"},
    "dash.deleteArm":{en:"Press again to delete forever",ar:"اضغط مرة أخرى للحذف نهائيًا"},
    "dash.deleteBad":{en:"Type the word DELETE to confirm.",ar:"اكتب كلمة «حذف» للتأكيد."},
    "dash.deleteConfirmLabel":{en:"Type DELETE to confirm",ar:"اكتب «حذف» للتأكيد"},
    "dash.deleteAdmin":{en:"An administrator account cannot be deleted here.",ar:"لا يمكن حذف حساب المشرف من هنا."},
    "seller.viewAds":{en:"View seller's ads",ar:"عرض إعلانات البائع"},
    "seller.platesTitle":{en:"License plates for sale",ar:"لوحات سيارات للبيع"},
    "seller.numbersTitle":{en:"Phone numbers for sale",ar:"أرقام هواتف للبيع"},
    "seller.whatsapp":{en:"WhatsApp",ar:"واتساب"},
    "seller.call":{en:"Call",ar:"اتصال"},
    "seller.since":{en:"Member since",ar:"عضو منذ"},
    "seller.missing":{en:"This seller was not found.",ar:"لم يتم العثور على هذا البائع."},
    "seller.none":{en:"No ads in this section.",ar:"لا توجد إعلانات في هذا القسم."},
    "seller.loading":{en:"Loading...",ar:"جارٍ التحميل..."},
    "badge.dealer":{en:"Verified dealer",ar:"تاجر موثّق"},
    "badge.verified":{en:"Account verified by the site team",ar:"حساب موثّق من إدارة الموقع"},
    "share.btn":{en:"Share this ad",ar:"مشاركة الإعلان"},
    "share.copied":{en:"Link copied",ar:"تم نسخ الرابط"},
    "dash.currentPassword":{en:"Current password",ar:"كلمة المرور الحالية"},
    "dash.newPassword":{en:"New password",ar:"كلمة المرور الجديدة"},
    "dash.confirmPassword":{en:"Confirm new password",ar:"تأكيد كلمة المرور الجديدة"},
    "dash.updatePassword":{en:"Update password",ar:"تحديث كلمة المرور"},
    "dash.currentRequired":{en:"Enter your current password.",ar:"أدخل كلمة المرور الحالية."},
    "dash.currentWrong":{en:"The current password is incorrect.",ar:"كلمة المرور الحالية غير صحيحة."},
    "dash.passwordMismatch":{en:"The new passwords do not match.",ar:"كلمتا المرور الجديدتان غير متطابقتين."},
    "dash.passwordUpdated":{en:"Your password was updated.",ar:"تم تحديث كلمة المرور."},
    "dash.memberSince":{en:"Member since",ar:"عضو منذ"},
    "dash.membershipType":{en:"Membership",ar:"نوع العضوية"},
    "dash.status":{en:"Status",ar:"الحالة"},
    "dash.free":{en:"Free",ar:"مجانية"},
    "dash.active":{en:"Active",ar:"فعّالة"},
    "dash.platesCount":{en:"Plates listed",ar:"لوحات معروضة"},
    "dash.numbersCount":{en:"Numbers listed",ar:"أرقام معروضة"},
    "dash.currentPackage":{en:"Current package",ar:"الباقة الحالية"},
    "dash.activeListings":{en:"Active listings",ar:"الإعلانات الفعّالة"},
    "dash.packageSoon":{en:"More packages will be available soon.",ar:"ستتوفر باقات إضافية قريباً."},
    "dash.noPlates":{en:"You have not listed any plates yet.",ar:"لم تعرض أي لوحة بعد."},
    "dash.noNumbers":{en:"You have not listed any numbers yet.",ar:"لم تعرض أي رقم بعد."},
    "dash.view":{en:"View",ar:"عرض"},
    "dash.delete":{en:"Delete",ar:"حذف"},
    "dash.confirmDelete":{en:"Click again to confirm",ar:"اضغط مرة أخرى للتأكيد"},
    "search.title":{en:"Search",ar:"بحث"},
    "search.codeAll":{en:"Code",ar:"الكود"},
    "search.prefixAll":{en:"Code",ar:"الرمز"},
    "search.digitsAll":{en:"All numbers",ar:"جميع الأرقام"},
    "search.digits1":{en:"1 digit",ar:"رقم واحد"},
    "search.digits2":{en:"2 digits",ar:"رقمان"},
    "search.digits3":{en:"3 digits",ar:"3 أرقام"},
    "search.digits4":{en:"4 digits",ar:"4 أرقام"},
    "search.digits5":{en:"5 digits",ar:"5 أرقام"},
    "search.contains":{en:"Contains: e.g. 12345",ar:"يتضمن: مثال 12345"},
    "search.max":{en:"Highest price",ar:"أعلى سعر"},
    "search.min":{en:"Lowest price",ar:"أقل سعر"},
    "search.starts":{en:"Starts with: e.g. 123",ar:"يبدأ بـ: مثال 123"},
    "search.ends":{en:"Ends with: e.g. 000",ar:"ينتهي بـ: مثال 000"},
    "search.more":{en:"+ More options",ar:"+ خيارات أكثر"},
    "search.less":{en:"− Fewer options",ar:"− خيارات أقل"},
    "search.button":{en:"Search",ar:"بحث"},
    "search.reset":{en:"Clear",ar:"مسح"},
    "search.closest":{en:"No exact match \u2014 showing the closest results.",ar:"لا توجد نتيجة مطابقة تماماً \u2014 هذه أقرب النتائج."},
    "login.needed":{en:"Please log in (or register) to list a plate or number.",ar:"سجّل الدخول (أو أنشئ حساباً) لإضافة لوحة أو رقم."},
    "login.favNeeded":{en:"Please log in (or register) to save favorites.",ar:"سجّل الدخول (أو أنشئ حساباً) لحفظ الإعلانات في المفضلة."},
    "login.reportNeeded":{en:"Please log in (or register) to report a listing.",ar:"سجّل الدخول (أو أنشئ حساباً) للإبلاغ عن إعلان."},
    "login.contactNeeded":{en:"Please log in (or register) to view the seller\u2019s contact details.",ar:"سجّل الدخول (أو أنشئ حساباً) لعرض بيانات التواصل مع البائع."},
    "auth.offline":{en:"Cannot reach the server. Check your connection and refresh.",ar:"تعذّر الاتصال بالخادم. تحقق من الاتصال وحدّث الصفحة."},
    "listings.loadErr":{en:"Could not load the live listings right now (permissions or connection). Run supabase-fix-guest-access.sql in Supabase.",ar:"تعذّر تحميل الإعلانات الحية الآن (صلاحيات أو اتصال). شغّل ملف supabase-fix-guest-access.sql في Supabase."},
    "upload.rateErr":{en:"You have reached the posting limit. Please try again later.",ar:"وصلت إلى حد النشر المسموح. حاول لاحقاً."},
    "upload.bannedErr":{en:"This account is suspended and cannot post ads.",ar:"هذا الحساب موقوف ولا يمكنه نشر إعلانات."},
    "auth.bannedErr":{en:"This account has been suspended.",ar:"تم إيقاف هذا الحساب."},
    "detail.loginToSee":{en:"Log in to see the seller's contact",ar:"سجّل الدخول لعرض بيانات التواصل"},
    "detail.phoneLimit":{en:"Too many contact views. Try again later.",ar:"عدد كبير من طلبات عرض الأرقام. حاول لاحقاً."},
    "report.btn":{en:"Report this ad",ar:"الإبلاغ عن هذا الإعلان"},
    "report.done":{en:"Thanks, we will review this ad.",ar:"شكراً، سنراجع هذا الإعلان."},
    "report.confirm":{en:"Report this ad to the admins?",ar:"هل تريد الإبلاغ عن هذا الإعلان للإدارة؟"},
    "dash.hiddenNote":{en:"Hidden by admin - not visible to others",ar:"مخفي من الإدارة - لا يظهر للآخرين"},
    "nav.dashboard":{en:"Dashboard",ar:"لوحة التحكم"},
    "nav.admin":{en:"Admin panel",ar:"لوحة الإدارة"},
    "sold.label":{en:"SOLD",ar:"مباع"},
    "sold.show":{en:"Show sold listings",ar:"عرض الإعلانات المباعة"},
    "listings.onlySold":{en:"All matching listings are sold. Tick \u201cShow sold listings\u201d to see them.",ar:"كل الإعلانات المطابقة مباعة حالياً. فعّل «عرض الإعلانات المباعة» لرؤيتها."},
    "listings.loading":{en:"Loading listings\u2026",ar:"جارٍ تحميل الإعلانات\u2026"},
    "bundles.emptyTitle":{en:"No packages here yet.",ar:"لا توجد باقات هنا بعد."},
    "bundles.browse":{en:"Browse single listings",ar:"تصفح الإعلانات الفردية"},
    "bundles.add":{en:"Add your package",ar:"أضف باقتك"},
    "search.lbl.contains":{en:"Contains",ar:"يتضمن"},
    "search.lbl.max":{en:"Max price",ar:"أعلى سعر"},
    "search.lbl.min":{en:"Min price",ar:"أقل سعر"},
    "search.lbl.starts":{en:"Starts with",ar:"يبدأ بـ"},
    "search.lbl.ends":{en:"Ends with",ar:"ينتهي بـ"},
    "search.lbl.code":{en:"Plate code",ar:"رمز اللوحة"},
    "search.lbl.digits":{en:"Number of digits",ar:"عدد الأرقام"},
    "search.lbl.prefix":{en:"Operator code",ar:"رمز الشركة"},
    "sold.status":{en:"Status",ar:"الحالة"},
    "sold.available":{en:"Available",ar:"متوفر"},
    "sold.sold":{en:"Sold",ar:"مباع"},
    "sold.price":{en:"Price (JOD)",ar:"السعر (دينار)"},
    "sold.pricePh":{en:"Contact for price",ar:"تواصل للسعر"},
    "sold.save":{en:"Save",ar:"حفظ"},
    "sold.saved":{en:"Saved ✓",ar:"تم الحفظ ✓"},
    "bundle.offer":{en:"Package",ar:"باقة"},
    "bundle.plates":{en:"{n} plates",ar:"{n} لوحات"},
    "bundle.numbers":{en:"{n} numbers",ar:"{n} أرقام"},
    "bundle.more":{en:"+{n} more",ar:"+{n} أخرى"},
    "bundle.inThis":{en:"This ad is part of a package",ar:"هذا الإعلان ضمن باقة"},
    "img.download":{en:"Download image",ar:"تحميل الصورة"},
    "img.share":{en:"Share",ar:"مشاركة"},
    "img.busy":{en:"Preparing…",ar:"جارٍ التحضير…"},
    "auth.rate":{en:"Too many attempts. Please wait a minute and try again.",ar:"محاولات كثيرة. انتظر دقيقة ثم حاول مرة أخرى."},
    "auth.genericErr":{en:"Something went wrong. Please try again.",ar:"حدث خطأ. حاول مرة أخرى."},
    "auth.confirmOn":{en:"Account created, but email confirmation is still enabled in Supabase. Turn off \u201cConfirm email\u201d in Authentication settings.",ar:"تم إنشاء الحساب لكن تأكيد البريد ما زال مفعّلاً في Supabase. عطّل \u201cConfirm email\u201d من إعدادات Authentication."},
    "upload.serverErr":{en:"Could not save the listing. Please try again.",ar:"تعذّر حفظ الإعلان. حاول مرة أخرى."},

    "upload.title.plate":{en:"List a license plate",ar:"أضف لوحة سيارة"},
    "upload.title.number":{en:"List a phone number",ar:"أضف رقم هاتف"},
    "upload.subtitle":{en:"Fill in the details below — buyers will see this listing.",ar:"املأ التفاصيل أدناه — سيراها المشترون."},
    "upload.plateValue":{en:"Plate number",ar:"رقم اللوحة"},
    "upload.numberValue":{en:"Phone number",ar:"رقم الهاتف"},
    "upload.country":{en:"Country",ar:"الدولة"},
    "upload.codeHint":{en:"Code (1\u201399, letters X Y Z allowed) and number (1\u20135 digits/letters X Y Z).",ar:"الرمز (1-99 ويسمح بالأحرف X Y Z) والرقم (من 1 إلى 5 أرقام أو أحرف X Y Z)."},

    "listings.tag":{en:"Catalog",ar:"الفهرس"},
    "listings.title":{en:"Browse listings",ar:"تصفح الإعلانات"},
    "listings.subtitle":{en:"All available plates and numbers — anything you upload shows up here too.",ar:"جميع اللوحات والأرقام المتاحة — وأي شيء تضيفه يظهر هنا أيضاً."},
    "listings.empty":{en:"No listings match this filter yet.",ar:"لا توجد إعلانات مطابقة لهذا الفلتر بعد."},
    "listings.filterAll":{en:"All",ar:"الكل"},
    "listings.filterPlates":{en:"Car Plates",ar:"لوحات السيارات"},
    "listings.filterNumbers":{en:"Phone Numbers",ar:"أرقام الهواتف"},
    "listings.verified":{en:"Verified listing",ar:"إعلان موثوق"},
    "listings.demo":{en:"Sample listing",ar:"إعلان تجريبي"},
    "listings.plateBadge":{en:"Plate",ar:"لوحة"},
    "listings.numberBadge":{en:"Phone Number",ar:"رقم هاتف"},
    "listings.justNow":{en:"Just added",ar:"أُضيف الآن"},
    "upload.errorBanner":{en:"Please check the highlighted fields.",ar:"يرجى مراجعة الحقول المظللة."},
    "upload.price":{en:"Price (JOD)",ar:"السعر (دينار)"},
    "price.contact":{en:"Contact for price",ar:"تواصل للسعر"},
    "upload.priceOptional":{en:"(optional)",ar:"(اختياري)"},
    "upload.desc":{en:"Description",ar:"الوصف"},
    "upload.descPlaceholder":{en:"Describe the listing...",ar:"صف الإعلان..."},
    "upload.submit":{en:"Advertise now",ar:"أعلن الآن"},
    "upload.successTitle":{en:"Your ad is live!",ar:"تم نشر إعلانك!"},
    "upload.successDesc":{en:"Buyers can now see your listing.",ar:"يمكن للمشترين الآن رؤية إعلانك."},
    "upload.viewListing":{en:"View listings",ar:"عرض الإعلانات"},

    "info.contact.body":{en:'<p>We\u2019d love to hear from you:</p><ul><li>General inquiries: <a href="mailto:info@souqalarqam.com">info@souqalarqam.com</a></li><li>Support: <a href="mailto:support@souqalarqam.com">support@souqalarqam.com</a></li><li>Location: Amman, Jordan</li></ul>',
                         ar:'<p>يسعدنا تواصلك معنا:</p><ul><li>الاستفسارات العامة: <a href="mailto:info@souqalarqam.com">info@souqalarqam.com</a></li><li>الدعم: <a href="mailto:support@souqalarqam.com">support@souqalarqam.com</a></li><li>الموقع: عمان، الأردن</li></ul>'},
    "info.about.body":{en:'<p>Souq Al Arqam is a Jordanian marketplace for buying and selling license plates and VIP phone numbers (Zain, Orange and Umniah).</p><p>Sellers list their plates and numbers for free, and buyers contact them directly to negotiate. Souq Al Arqam brings both sides together; we are not a party to the sale.</p>',
                       ar:'<p>سوق الأرقام منصة أردنية لبيع وشراء لوحات السيارات وأرقام الهواتف المميزة (زين، أورنج وأمنية).</p><p>ينشر البائعون لوحاتهم وأرقامهم، ويتواصل المشترون معهم مباشرة للتفاوض. تجمع المنصة الطرفين، وليست طرفاً في عملية البيع.</p>'},
    "info.privacy.body":{en:'<p>Privacy policy:</p><ul><li>We collect only what is needed to run your account and listings: email, name and phone number.</li><li>A seller\u2019s phone number is shown only to logged-in users who ask to contact the seller.</li><li>We never sell your personal data to third parties.</li><li>You can ask us to delete your account and data at any time: support@souqalarqam.com</li></ul>',
                       ar:'<p>سياسة الخصوصية:</p><ul><li>نجمع فقط ما يلزم لتشغيل حسابك وإعلاناتك: البريد الإلكتروني والاسم ورقم الهاتف.</li><li>لا يظهر رقم هاتف البائع إلا للمستخدمين المسجّلين الذين يطلبون التواصل معه.</li><li>لا نبيع بياناتك الشخصية لأي طرف ثالث.</li><li>يمكنك طلب حذف حسابك وبياناتك في أي وقت: support@souqalarqam.com</li></ul>'},
    "info.refund.body":{en:'<p>Refunds:</p><ul><li>Dealings are directly between buyer and seller. Souq Al Arqam does not hold or transfer payments for sales.</li><li>For any fee paid to the platform (such as featured promotion), contact support@souqalarqam.com.</li></ul>',
                       ar:'<p>الاسترجاع:</p><ul><li>التعامل يتم مباشرة بين البائع والمشتري، ولا تستلم المنصة أو تحوّل أي مبالغ مقابل عمليات البيع.</li><li>لأي رسوم تُدفع للمنصة (مثل الإعلان المميز) تواصل معنا على support@souqalarqam.com.</li></ul>'},
    "info.terms.body":{en:'<p>Terms of use:</p><ul><li>Listings must be accurate and the number or plate must be owned by the seller.</li><li>Souq Al Arqam only connects buyers and sellers and is not responsible for dealings between them.</li><li>Do not transfer money before meeting and verifying the seller.</li><li>Misuse, false listings or fraud may result in removing ads and suspending the account.</li><li>Illegal, offensive, misleading or rights-infringing content is not allowed. We have zero tolerance for objectionable content and abusive users.</li><li>Every ad has a Report button. We review reports and act promptly (target: within 24 hours) by removing content and suspending abusive accounts. Contact: support@souqalarqam.com.</li></ul>',
                       ar:'<p>شروط الاستخدام:</p><ul><li>يجب أن تكون الإعلانات دقيقة، وأن يكون الرقم أو اللوحة مملوكاً للبائع.</li><li>تعمل سوق الأرقام كوسيط للتواصل فقط، ولا تتحمل مسؤولية التعاملات بين البائع والمشتري.</li><li>لا تحوّل أي مبلغ قبل مقابلة البائع والتحقق منه.</li><li>قد يؤدي إساءة الاستخدام أو الإعلانات الكاذبة أو الاحتيال إلى حذف الإعلانات وتعليق الحساب.</li><li>يُمنع أي محتوى غير قانوني أو مسيء أو مضلل أو ينتهك حقوق الآخرين. لا نتسامح مع المحتوى المسيء أو المستخدمين المسيئين.</li><li>في كل إعلان زر «الإبلاغ». نراجع البلاغات ونتصرف بسرعة (الهدف خلال 24 ساعة) بحذف المحتوى وتعليق الحسابات المسيئة. للتواصل: support@souqalarqam.com.</li></ul>'}
  };


  let currentLang = 'ar';   // Arabic is the default; a saved choice or ?lang= still wins

  // preserve language across page navigation via ?lang=ar in the URL
  (function(){
    const params = new URLSearchParams(window.location.search);
    let saved = null; try{ saved = localStorage.getItem('xp_lang2'); }catch(e){}   // xp_lang2 = a language the visitor chose on purpose (the old xp_lang was written automatically, so it is ignored)
    const q = params.get('lang');
    if(q === 'ar' || q === 'en'){ currentLang = q; try{ localStorage.setItem('xp_lang2', q); }catch(e){} }   // the language in the link wins over the remembered one
    else if(saved === 'ar' || saved === 'en') currentLang = saved;
  })();

  function navTo(url, e){
    if(e) e.preventDefault();
    window.location.href = url + (currentLang === 'ar' ? '?lang=ar' : '');
  }

  function applyTranslations(lang){
    document.querySelectorAll('[data-i18n]').forEach(el=>{
      const key = el.getAttribute('data-i18n');
      if(translations[key]) el.textContent = translations[key][lang];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el=>{
      const key = el.getAttribute('data-i18n-html');
      if(translations[key]) el.innerHTML = translations[key][lang];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
      const key = el.getAttribute('data-i18n-placeholder');
      if(translations[key]) el.setAttribute('placeholder', translations[key][lang]);
    });
    document.documentElement.setAttribute('lang', lang);
    (function(){   // static page titles follow the language (listing/seller pages set their own once data arrives)
      const T = {'index':{ar:'سوق الأرقام | لوحات وأرقام سيارات وأرقام موبايل مميزة في الأردن',en:'Souq Al Arqam | Special License Plates & VIP Mobile Numbers in Jordan'},
        'plates':{ar:'أرقام ولوحات سيارات مميزة للبيع في الأردن | سوق الأرقام',en:'Special Car Numbers & License Plates for Sale in Jordan | Souq Al Arqam'},
        'numbers':{ar:'أرقام موبايل مميزة للبيع في الأردن: زين وأورانج وأمنية | سوق الأرقام',en:'VIP Mobile Numbers for Sale in Jordan: Zain, Orange, Umniah | Souq Al Arqam'},
        'bundles':{ar:'باقات أرقام سيارات وأرقام موبايل مميزة للبيع في الأردن | سوق الأرقام',en:'Special Plate & Number Bundles for Sale in Jordan | Souq Al Arqam'},
        'packages':{ar:'الباقات المميزة | سوق الأرقام',en:'Featured Packages | Souq Al Arqam'},
        'add':{ar:'إضافة إعلان | سوق الأرقام',en:'Add a Listing | Souq Al Arqam'},
        'dashboard':{ar:'حسابي | سوق الأرقام',en:'My Account | Souq Al Arqam'},
        'admin':{ar:'الإدارة | سوق الأرقام',en:'Admin | Souq Al Arqam'}};
      const pg = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/,'') || 'index';
      if(T[pg]) document.title = T[pg][lang];
      else if(!window.__dynTitle && (pg === 'listing' || pg === 'seller')) document.title = pg === 'listing' ? (lang === 'ar' ? 'إعلان | سوق الأرقام' : 'Listing | Souq Al Arqam') : (lang === 'ar' ? 'حساب بائع | سوق الأرقام' : 'Seller | Souq Al Arqam');
    })();
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.classList.remove('en-wait');
    const langBtn = document.getElementById('langToggle');
    if(langBtn) langBtn.textContent = lang === 'ar' ? 'EN' : 'AR';
    document.querySelectorAll('img[data-how-poster]').forEach(function(im){ im.src = 'video/poster_' + (lang === 'ar' ? 'ar' : 'en') + '.jpg?v=2'; });
    var hv = document.getElementById('howTitle'); if(hv && translations['how.title']) hv.textContent = translations['how.title'][lang];
    var hc = document.getElementById('howCloseTxt'); if(hc) hc.textContent = translations['how.close'][lang];

    const infoBody = document.getElementById('infoBody');
    if(infoBody){
      const infoKey = infoBody.getAttribute('data-i18n-html-key');
      if(infoKey && translations['info.' + infoKey + '.body']){
        infoBody.innerHTML = translations['info.' + infoKey + '.body'][lang];
      }
    }
    if(typeof buildCountries === 'function') buildCountries();
  }

  /* ===== branded, fixed-design image of a plate / number (download or share) ===== */
  const SITE_MARK = 'Souq Al Arqam';
  const PLATE_MARK = 'souqalarqam.com';
  let plateFontsP = null, plateFontsOk = false;
  function loadPlateFonts(){
    if(!plateFontsP){
      const defs = [['SAP Barlow','fonts/barlow-700.woff2','700'],['SAP Cairo','fonts/cairo-ar-800.woff2','800'],['SAP Inter','fonts/inter-800.woff2','800']];
      plateFontsP = Promise.all(defs.map(d => new FontFace(d[0], 'url(' + new URL(d[1], document.baseURI).href + ')', {weight:d[2]}).load().then(ff => { document.fonts.add(ff); return true; }).catch(() => false)))
        .then(r => { plateFontsOk = r[0]; return r; });
    }
    return plateFontsP;
  }
  /* ===== image of a phone number / number package: carrier logo inside the framed number, price(s), site mark ===== */
  const NI = {line:'#3B5BDB', fill:'#F2F5FF', ink:'#16224F', price:'#E0263B', mute:'#6B7390', ok:'#FFFFFF'};
  function niPlainPrice(p){
    const n = parseFloat(p); const ar = currentLang === 'ar';
    if(p === '' || p == null || isNaN(n)) return translations['price.contact'][currentLang];
    const num = n.toLocaleString('en-US', {minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2});
    return ar ? '\u2067' + num + ' دينار\u2069' : num + ' JOD';
  }
  function niRound(g, x, y, w, h, r){ g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function niLogo(c){
    return new Promise(res => { if(!c) return res(null); const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = new URL('images/carriers/' + c + '.png', document.baseURI).href; });
  }
  async function niBox(g, v, x, y, w, h){
    const c = carrierOf(v), logo = await niLogo(c);
    niRound(g, x, y, w, h, h * .22); g.fillStyle = NI.fill; g.fill(); g.lineWidth = Math.max(3, h * .04); g.strokeStyle = NI.line; g.stroke();
    const padX = h * .22; let lx = x + padX, lw = 0;
    if(logo){ lw = h * .62 * (logo.width / logo.height); lw = Math.min(lw, h * 1.3); const lh = lw * (logo.height / logo.width); g.drawImage(logo, lx, y + (h - lh) / 2, lw, lh); }
    else if(c){
      const nm = translations['carrier.' + c][currentLang]; g.font = '800 ' + Math.round(h * .24) + 'px "SAP Cairo", Arial'; const tw = g.measureText(nm).width + h * .3;
      niRound(g, lx, y + h * .29, tw, h * .42, h * .21); g.fillStyle = 'rgba(59,91,219,.14)'; g.fill(); g.fillStyle = NI.line; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(nm, lx + tw / 2, y + h * .5 + 1); lw = tw;
    }
    const gap = lw ? h * .2 : 0, ax = lx + lw + gap, aw = x + w - padX - ax, txt = fmtMobile(v);
    let fs = h * .56; g.font = '700 ' + fs + 'px "SAP Barlow", "Arial Narrow", Arial'; const m = g.measureText(txt).width; if(m > aw) fs = fs * aw / m;
    g.font = '700 ' + fs + 'px "SAP Barlow", "Arial Narrow", Arial'; g.fillStyle = NI.ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, ax + aw / 2, y + h * .5 + fs * .04);
  }
  /* list: [{value, ownPrice}], o: {total: pkg price or '', multi: bool} */
  async function buildNumbersCanvas(list, o){
    await loadPlateFonts();
    const n = list.length, multi = !!o.multi, cols = n >= 5 ? 2 : 1, SC = 2;
    const hasTotal = multi && o.total !== '' && o.total != null && !isNaN(parseFloat(o.total));
    const own = x => x.ownPrice !== '' && x.ownPrice != null && !isNaN(parseFloat(x.ownPrice));
    const anyOwn = multi && !hasTotal && list.some(own);
    const single = !multi;
    const W = single ? 1100 : (cols === 2 ? 1300 : 900), pad = single ? 70 : 56, gx = 34, gy = 26;
    const cw = (W - pad * 2 - gx * (cols - 1)) / cols, bh = single ? 190 : 124, ph = anyOwn ? 58 : 0, rows = Math.ceil(n / cols);
    let bottom = '';
    if(single) bottom = niPlainPrice(o.total);
    else if(hasTotal) bottom = niPlainPrice(o.total);
    else if(!anyOwn) bottom = translations['price.contact'][currentLang];
    const gridH = rows * (bh + ph) + (rows - 1) * gy, bottomH = bottom ? 100 : 0, footH = 60;
    const H = pad + gridH + bottomH + footH + pad * .6;
    const c = document.createElement('canvas'); c.width = W * SC; c.height = Math.round(H) * SC; const g = c.getContext('2d'); g.scale(SC, SC);
    g.fillStyle = NI.ok; g.fillRect(0, 0, W, H);
    if(multi){ niRound(g, 18, 18, W - 36, H - 36, 34); g.lineWidth = 4; g.strokeStyle = NI.line; g.stroke(); }
    for(let i = 0; i < n; i++){
      const r = Math.floor(i / cols), k = i % cols, x = pad + k * (cw + gx), y = pad + r * (bh + ph + gy);
      await niBox(g, list[i].value, x, y, cw, bh);
      if(anyOwn){ g.font = '700 30px "SAP Cairo", Arial'; g.fillStyle = NI.price; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(niPlainPrice(own(list[i]) ? list[i].ownPrice : ''), x + cw / 2, y + bh + ph / 2 + 2); }
    }
    let yy = pad + gridH;
    if(bottom){
      if(multi){ g.strokeStyle = 'rgba(59,91,219,.35)'; g.lineWidth = 2; g.setLineDash([8, 8]); g.beginPath(); g.moveTo(pad, yy + 22); g.lineTo(W - pad, yy + 22); g.stroke(); g.setLineDash([]); }
      g.font = '800 ' + (single ? 54 : 48) + 'px "SAP Cairo", Arial'; g.fillStyle = NI.price; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(bottom, W / 2, yy + 62);
    }
    g.font = '700 30px "SAP Inter", Arial'; g.fillStyle = NI.mute; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(PLATE_MARK, W / 2, pad + gridH + bottomH + footH / 2);
    return c;
  }
  async function buildPlateCanvas(it){
    await loadPlateFonts();
    if(it.type === 'number'){
      const mem = it.pkgId ? userListings.filter(x => x.pkgId === it.pkgId && x.type === 'number').sort((a, b) => String(a.id).localeCompare(String(b.id))) : [];
      if(mem.length > 1) return buildNumbersCanvas(mem.map(m => ({value:m.value, ownPrice:m.ownPrice})), {multi:true, total:it.price});
      return buildNumbersCanvas([{value:it.value}], {multi:false, total:it.price});
    }
    if(it.type === 'plate' && window.SouqJordanPlate){   // plates: the approved Jordanian plate design, with the real code and number
      const pc = await window.SouqJordanPlate.canvas(it.code, it.number, 2400), pad = 80, out = document.createElement('canvas');
      out.width = pc.width + pad * 2; out.height = pc.height + pad * 2;
      const og = out.getContext('2d'); og.fillStyle = '#FFFFFF'; og.fillRect(0, 0, out.width, out.height);
      og.save(); og.shadowColor = 'rgba(0,0,0,.28)'; og.shadowBlur = 36; og.shadowOffsetY = 12; og.drawImage(pc, pad, pad); og.restore();
      return out;
    }
    const W = 1200, H = 350, SC = 2, c = document.createElement('canvas'); c.width = W * SC; c.height = H * SC;
    const g = c.getContext('2d'); g.scale(SC, SC); g.imageSmoothingQuality = 'high';
    g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, W, H);
    const rr = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x+r, y); g.arcTo(x+w, y, x+w, y+h, r); g.arcTo(x+w, y+h, x, y+h, r); g.arcTo(x, y+h, x, y, r); g.arcTo(x, y, x+w, y, r); g.closePath(); };
    const px = 70, py = 40, pw = W - 140, ph = 270;
    g.save(); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 24; g.shadowOffsetY = 8;
    rr(px, py, pw, ph, 30); const gr = g.createLinearGradient(0, py, 0, py + ph); gr.addColorStop(0, '#F4F6F9'); gr.addColorStop(.5, '#EAEDF2'); gr.addColorStop(1, '#DFE3EA'); g.fillStyle = gr; g.fill(); g.restore();
    rr(px + 20, py + 20, pw - 40, ph - 40, 16); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 3; g.stroke();
    /* surface of the sheet: fine grain, reflective sheen, darker corners */
    g.save(); rr(px + 7, py + 7, pw - 14, ph - 14, 26); g.clip();
    const nc = document.createElement('canvas'); nc.width = 256; nc.height = 128; const nq = nc.getContext('2d'), nd = nq.createImageData(256, 128);
    for(let i = 0; i < nd.data.length; i += 4){ const v = Math.random() * 255; nd.data[i] = nd.data[i+1] = nd.data[i+2] = v; nd.data[i+3] = 255; }
    nq.putImageData(nd, 0, 0); g.globalAlpha = .03; g.globalCompositeOperation = 'multiply'; g.fillStyle = g.createPattern(nc, 'repeat'); g.fillRect(px, py, pw, ph);
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    const sh = g.createLinearGradient(px, py, px + pw * .75, py + ph * 1.6); sh.addColorStop(0, 'rgba(255,255,255,0)'); sh.addColorStop(.28, 'rgba(255,255,255,.22)'); sh.addColorStop(.42, 'rgba(255,255,255,0)'); sh.addColorStop(.7, 'rgba(255,255,255,.12)'); sh.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = sh; g.fillRect(px, py, pw, ph);
    const vg = g.createRadialGradient(px + pw / 2, py + ph / 2, ph * .5, px + pw / 2, py + ph / 2, pw * .62); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.06)');
    g.fillStyle = vg; g.fillRect(px, py, pw, ph);
    g.restore();
    rr(px + 7, py + 7, pw - 14, ph - 14, 26); g.strokeStyle = '#0B0B0B'; g.lineWidth = 14; g.stroke();
    g.save(); rr(px + 14.5, py + 14.5, pw - 29, ph - 29, 20); g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = 1.5; g.stroke(); g.restore();
    g.save(); rr(px + 1, py + 1, pw - 2, ph - 2, 29); g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 2; g.stroke(); g.restore();
    const condOk = plateFontsOk;
    /* raised, stamped characters: white halo + soft drop shadow + black body + light rim on the top-left edge */
    const emboss = (txt, x, y, font, maxW, align, _a, _b, sx) => {
      g.font = font; g.textAlign = align; const w = g.measureText(txt).width * (sx || 1);
      const k = Math.min(1, maxW / w) * (sx || 1);
      const dir = g.direction;
      const layer = () => { const o = document.createElement('canvas'); o.width = W * SC; o.height = H * SC; const q = o.getContext('2d'); q.scale(SC, SC); q.font = font; q.textAlign = align; q.direction = dir; q.textBaseline = 'alphabetic'; return [o, q]; };
      const put = (q, dx, dy, mode) => { q.save(); q.translate(x + dx, y + dy); q.scale(k, 1); mode === 'stroke' ? q.strokeText(txt, 0, 0) : q.fillText(txt, 0, 0); q.restore(); };
      // 1) cast shadow on the sheet (bottom-right) and a thin bright rim on the top-left edge of the raised metal
      g.save(); g.translate(x, y); g.scale(k, 1); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 5; g.shadowOffsetX = 2; g.shadowOffsetY = 4; g.fillStyle = '#000'; g.fillText(txt, 0, 0); g.restore();
      g.save(); g.translate(x - 1.2, y - 1.2); g.scale(k, 1); g.fillStyle = 'rgba(255,255,255,.95)'; g.fillText(txt, 0, 0); g.restore();
      // 2) black body
      const fs = parseInt(font.match(/(\d+)px/)[1], 10);
      g.save(); g.translate(x, y); g.scale(k, 1); const lg = g.createLinearGradient(0, -fs * .75, 0, fs * .02); lg.addColorStop(0, '#16171A'); lg.addColorStop(.3, '#050506'); lg.addColorStop(1, '#000'); g.fillStyle = lg; g.fillText(txt, 0, 0); g.restore();
      // 3) light rim on the top-left edge
      const [oa, qa] = layer(); qa.fillStyle = '#000'; put(qa, 0, 0);
      const [ob, qb] = layer(); qb.drawImage(oa, 0, 0, W, H); qb.globalCompositeOperation = 'destination-out'; put(qb, 3, 3);
      qb.globalCompositeOperation = 'source-in'; qb.fillStyle = 'rgba(150,154,164,.9)'; qb.fillRect(0, 0, W, H);
      g.drawImage(ob, 0, 0, W, H);
    };
    g.textBaseline = 'alphabetic';
    const cx = px + .056 * pw, T = .16 * pw;   /* same proportions as the plate on the page */
    g.direction = 'rtl'; g.font = '800 82px "SAP Cairo", Arial'; const wAr = g.measureText('الاردن').width;
    emboss('الاردن', cx, py + 122, '800 82px "SAP Cairo", Arial', T, 'left', 0, 0, T / wAr);
    g.direction = 'ltr'; g.font = '800 60px Arial'; const wEn = g.measureText('JORDAN').width;
    emboss('JORDAN', cx, py + 212, '800 60px Arial', T, 'left', 0, 0, T / wEn);
    const fd = '700 235px "SAP Barlow", "Arial Narrow", Arial', sx = condOk ? .84 : .62;
    if(it.type === 'plate'){
      g.font = fd; const gap = 30, wc = g.measureText(String(it.code)).width * sx, wd = g.measureText('-').width * sx, wn = g.measureText(String(it.number)).width * sx;
      const tot = wc + wd + wn + gap * 2, avail = .70 * pw, kk = Math.min(1, avail / tot), x0 = px + .6 * pw - tot * kk / 2, S = sx * kk;
      emboss(String(it.code), x0, py + 205, fd, 9999, 'left', 0, 0, S);
      emboss('-', x0 + (wc + gap) * kk, py + 205, fd, 9999, 'left', 0, 0, S);
      emboss(String(it.number), x0 + (wc + wd + gap * 2) * kk, py + 205, fd, 9999, 'left', 0, 0, S);
    } else {
      emboss(fmtMobile(it.value), W / 2 + 90, py + 195, '700 170px "SAP Barlow", "Arial Narrow", Arial', pw - 420, 'center', py + 40, py + 215, sx);
    }
    /* site mark: inside the plate, bottom-right corner */
    g.save(); g.textAlign = 'right'; g.font = '800 27px "SAP Inter", Arial'; g.fillStyle = 'rgba(255,255,255,.8)'; g.fillText(PLATE_MARK, px + pw - 52, py + ph - 28 + 1.2);
    g.fillStyle = 'rgba(43,46,53,.85)'; g.fillText(PLATE_MARK, px + pw - 52, py + ph - 28); g.restore();
    return c;
  }
  async function plateImage(mode, btn){
    if(!detailItem) return;
    const old = btn.textContent; btn.disabled = true; btn.textContent = translations['img.busy'][currentLang];
    try{
      const c = await buildPlateCanvas(detailItem);
      const blob = await new Promise(r => c.toBlob(r, 'image/png'));
      const name = 'souqalarqam-' + String(itemLabel(detailItem)).replace(/[^0-9A-Za-z]+/g, '-') + '.png';
      const file = new File([blob], name, {type:'image/png'});
      if(mode === 'share' && navigator.canShare && navigator.canShare({files:[file]})){
        await navigator.share({files:[file], title:SITE_MARK, text:SITE_MARK + ' - ' + itemLabel(detailItem), url:location.href});
      } else {
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      }
    }catch(err){ if(!err || err.name !== 'AbortError') console.warn(err); }
    btn.disabled = false; btn.textContent = old;
  }

  function toggleMobileNav(e){
    if(e){ e.preventDefault(); e.stopPropagation(); }
    const hd = document.querySelector('header'); if(!hd) return;
    const open = hd.classList.toggle('mnav-open');
    const b = hd.querySelector('.menu-toggle'); if(b){ b.setAttribute('aria-expanded', open ? 'true' : 'false'); b.textContent = open ? '\u2715' : '\u2630'; }
  }
  function closeMobileNav(){
    const hd = document.querySelector('header'); if(!hd || !hd.classList.contains('mnav-open')) return;
    hd.classList.remove('mnav-open');
    const b = hd.querySelector('.menu-toggle'); if(b){ b.setAttribute('aria-expanded','false'); b.textContent = '\u2630'; }
  }
  document.addEventListener('click', function(e){
    if(!e.target.closest) return;
    if(e.target.closest('nav.primary a')) closeMobileNav();
    else if(!e.target.closest('header')) closeMobileNav();
  });
  function toggleLang(){
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    try{ localStorage.setItem('xp_lang2', currentLang); }catch(e){}
    try{ const u = new URL(window.location.href); if(u.searchParams.has('lang')){ u.searchParams.set('lang', currentLang); history.replaceState(null, '', u.toString()); } }catch(e){}
    applyTranslations(currentLang);
    refreshAuthUI();
    if(typeof window.onLangChange === 'function') window.onLangChange();
    if(typeof renderListings === 'function') renderListings();
    renderHomeListings();
    renderSearchPanel();
    renderListingPage();
    renderDashboard();
    const filterInput = document.getElementById('filterInput');
    if(filterInput) filterInput.setAttribute('placeholder',
      translations['filter.placeholder.' + PAGE_TYPE][currentLang]);
  }

  /* ============ listings data ============ */
  // PAGE_TYPE is defined inline on plates.html / numbers.html before this file loads.
  // On the homepage PAGE_TYPE is undefined and no listing grid exists, so listings code below is inert there.
  const seedListings = [];
  seedListings.forEach((x,k)=>{ x.id='seed-'+k; });

  /* ============ Supabase (shared database + accounts) ============ */
  const SUPABASE_URL = 'https://cjuxikvqdablznqhslpm.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_Y39vuvjU2AfkmJyl0buCRQ_dRmIitly';   // public (publishable) key, safe in the browser
  const sb = (window.supabase && window.supabase.createClient) ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {auth:{lock: async (_name, _timeout, fn) => await fn()}}) : null;   // no cross-tab Web Lock: a stuck lock froze every request and looked like a logout
  /* any call that changes ads clears the 30-second feed cache first, so a seller (or the admin) always sees the change at once */
  if(sb){
    const _rpc = sb.rpc.bind(sb);
    sb.rpc = function(name){ if(/^xp_(publish|update_my|report|admin_(set|delete))/.test(String(name))){ try{ sessionStorage.removeItem('xp_feed_v1'); }catch(e){} } return _rpc.apply(null, arguments); };
    const _from = sb.from.bind(sb);
    sb.from = function(t){ if(t === 'xp_listings'){ try{ sessionStorage.removeItem('xp_feed_v1'); }catch(e){} } return _from(t); };
  }
  let currentUser = null;
  let userListings = [...seedListings];

  function rowToItem(r){
    return {sold:!!r.sold, id:r.id, type:r.type, code:r.code, number:r.number, value:r.value, price:(r.pkg_id ? (r.pkg_price==null ? '' : String(r.pkg_price)) : (r.price==null ? '' : String(r.price))), ownPrice:(r.price==null ? '' : String(r.price)), pkgId:r.pkg_id||null, created:r.created_at, phoneMasked:r.phone_masked || null, featured:!!r.featured, featuredPlan:r.featured_plan||null, featuredStatus:r.featured_status||null};
  }
  function itemKey(i){ return i.type === 'plate' ? (i.code + '-' + i.number) : String(i.value||'').toUpperCase().replace(/[^0-9XYZ]/g,''); }
  function dedupeListings(list){ const seen = new Set(); return list.filter(i => { const k = i.type + ':' + itemKey(i); if(seen.has(k)) return false; seen.add(k); return true; }); }
  function sortFeatured(list){   // featured first (earliest listed first), then the rest in their existing order
    const f = list.filter(i=>i.featured).sort((a,b)=> new Date(a.created||0) - new Date(b.created||0));
    return [...f, ...list.filter(i=>!i.featured)];
  }
  function renderHomeListings(){
    const grid = document.getElementById('homeListingsGrid'); if(!grid) return;
    if(!listingsReady) return;   // wait for real data instead of flashing demo ads
    const items = sortFeatured(userListings).slice(0, 12);
    grid.innerHTML = items.map(safeCard).join('');
    document.getElementById('homeListings').style.display = items.length ? 'block' : 'none';
  }
  let listingsLoadError = false;
  let listingsReady = !sb;   // false until the first load finishes, so the demo ads are never shown (and clickable) while real data is on its way
  /* the feed is cached for 30 s in this tab, so moving between pages (or a refresh) does not hit the database again;
     every action that changes ads (publish, edit, delete, report) clears it first */
  const FEED_KEY = 'xp_feed_v1', FEED_TTL = 30000;
  function clearFeedCache(){ try{ sessionStorage.removeItem(FEED_KEY); }catch(e){} }
  window.xpClearFeedCache = clearFeedCache;
  function readFeedCache(){
    try{ const c = JSON.parse(sessionStorage.getItem(FEED_KEY) || 'null'); if(c && Array.isArray(c.rows) && Date.now() - c.t < FEED_TTL) return c.rows; }catch(e){}
    return null;
  }
  async function loadRemoteListings(force){
    if(!sb) return;
    try{
      let rows = force ? null : readFeedCache();
      if(!rows){
        /* the feed already holds every public ad (hidden ads and banned sellers are left out on the server) */
        const feed = await sb.rpc('xp_listings_feed');
        if(feed.error) throw feed.error;
        rows = feed.data || [];
        try{ sessionStorage.setItem(FEED_KEY, JSON.stringify({t:Date.now(), rows})); }catch(e){}
      }
      userListings = [...rows.map(rowToItem), ...seedListings];
      userListings = dedupeListings(sortFeatured(userListings));
      listingsLoadError = false;
    }catch(err){ console.warn('Could not load listings:', err); listingsLoadError = true; }
    listingsReady = true;
  }
  let currentUploadType = (typeof PAGE_TYPE !== 'undefined') ? PAGE_TYPE : 'plate';

  function escapeHtml(str){
    return String(str).replace(/[&<>"\']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
  }

  function plateHtml(code, number, large){
    /* every plate uses the SAME digit height; long numbers are squeezed sideways (fitPlates) instead of shrunk */
    return '<div class="plate' + (large ? ' plate-lg' : '') + '" style="--fs:.205">' +
      '<div class="plate-country"><span class="ar">\u0627\u0644\u0627\u0631\u062f\u0646</span><span class="en">JORDAN</span></div>' +
      '<div class="plate-digits"><span class="pw"><span class="pc">' + escapeHtml(code) + '</span><span class="pd">-</span><span class="pn">' + escapeHtml(number) + '</span></span></div>' +
      '<span class="plate-site">souqalarqam.com</span></div>';
  }
  function fitPlates(){
    document.querySelectorAll('.plate-country').forEach(cn => {   // الاردن and JORDAN get exactly the same width
      const plate = cn.closest('.plate'); if(!plate.clientWidth) return;
      const T = plate.clientWidth * .16;
      cn.querySelectorAll('.ar, .en').forEach(el => { el.style.transform = 'none'; const w = el.offsetWidth; if(w) el.style.transform = 'scaleX(' + (T / w).toFixed(3) + ')'; el.style.transformOrigin = 'left center'; });
    });
    document.querySelectorAll('.plate-digits').forEach(d => {
      const pw = d.querySelector('.pw'); if(!pw || !d.clientWidth) return;
      pw.style.removeProperty('--k');
      const plate = d.closest('.plate'), avail = plate.clientWidth * .68;
      const nat = pw.offsetWidth; if(!nat) return;
      pw.style.setProperty('--k', Math.min(1, avail / nat).toFixed(3));
    });
  }
  (function(){
    let q = false;
    const run = () => { q = false; fitPlates(); };
    const sched = () => { if(!q){ q = true; requestAnimationFrame(run); } };
    document.addEventListener('DOMContentLoaded', () => {
      new MutationObserver(m => { if(m.some(x => x.addedNodes.length || x.type === 'attributes')) sched(); }).observe(document.body, {childList:true, subtree:true, attributes:true, attributeFilter:['class']});
      if(document.fonts && document.fonts.ready) document.fonts.ready.then(sched);
      window.addEventListener('resize', sched); sched();
    });
  })();

  document.addEventListener('DOMContentLoaded', () => { const hp = document.getElementById('heroPlate'); if(hp) hp.innerHTML = plateHtml('1', '00000', true);
    const el = document.getElementById('catPlate'); if(el) el.innerHTML = plateHtml('1', '00000', false); document.querySelectorAll('.pkg-mini-plate').forEach(e => { e.innerHTML = plateHtml('1', e.dataset.n, false); }); });

  /* ============ search panel (nothing is mandatory; exact match first, otherwise the closest results) ============ */
  const normDigits = v => String(v||'').replace(/[٠-٩۰-۹]/g, d=>{ const i='٠١٢٣٤٥٦٧٨٩'.indexOf(d); return i>-1 ? i : '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); });
  const digitsOnly = v => normDigits(v).toUpperCase().replace(/[^0-9XYZ]/g,'');
  let searchState = {code:'', digits:'', prefix:'', contains:'', starts:'', ends:'', max:'', min:''};

  function searchCriteria(){
    const s = searchState, c = {};
    if(PAGE_TYPE === 'plate'){ if(s.code) c.code = s.code; if(s.digits) c.digits = +s.digits; }
    else if(s.prefix) c.prefix = s.prefix;
    const ct = digitsOnly(s.contains), st = digitsOnly(s.starts), en = digitsOnly(s.ends);
    if(ct) c.contains = ct; if(st) c.starts = st; if(en) c.ends = en;
    const num = v => { const t = normDigits(v).replace(/[^0-9.]/g,''); const n = parseFloat(t); return t !== '' && !isNaN(n) ? n : null; };
    const mx = num(s.max), mn = num(s.min);
    if(mx !== null) c.max = mx; if(mn !== null) c.min = mn;
    return c;
  }
  function commonPrefixLen(a,b){ let i=0; while(i<a.length && i<b.length && a[i]===b[i]) i++; return i; }
  function commonSuffixLen(a,b){ let i=0; while(i<a.length && i<b.length && a[a.length-1-i]===b[b.length-1-i]) i++; return i; }
  function longestCommonSubstring(a,b){
    let best = 0; const prev = new Array(b.length+1).fill(0);
    for(let i=1;i<=a.length;i++){ let diag = 0; for(let j=1;j<=b.length;j++){ const tmp = prev[j]; prev[j] = a[i-1]===b[j-1] ? diag+1 : 0; if(prev[j]>best) best = prev[j]; diag = tmp; } }
    return best;
  }
  /* each credit is between 0 (no match) and 1 (exact match) */
  function priceText(it){
    if(it.price === '' || it.price == null || isNaN(parseFloat(it.price))) return translations['price.contact'][currentLang];
    return detailPriceText(it);
  }
  /* detail page price: thousands separators, decimals only when needed: "JOD 10,100.12" / "JOD 10,000" / "114,000 دينار" */
  function detailPriceText(it){
    const n = parseFloat(it.price);
    if(it.price === '' || it.price == null || isNaN(n)) return translations['price.contact'][currentLang];
    const num = n.toLocaleString('en-US', {minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2});
    return currentLang === 'ar' ? '<bdi dir="rtl"><bdi dir="ltr">' + num + '</bdi> دينار</bdi>' : 'JOD ' + num;
  }
  function creditsFor(item, c){
    const num = String(item.type === 'plate' ? item.number : item.value).toUpperCase().replace(/[^0-9XYZ]/g,'');
    const full = item.type === 'plate' ? String(item.code) + num : num;
    const price = parseFloat(item.price), hasP = !isNaN(price);
    const out = [];
    if(c.code !== undefined) out.push(String(item.code) === c.code ? 1 : (/^\d+$/.test(item.code) && /^\d+$/.test(c.code) ? Math.max(0, 1 - Math.abs(+item.code - +c.code) / 10) : 0));
    if(c.prefix !== undefined) out.push(num.startsWith(c.prefix) ? 1 : commonPrefixLen(num, c.prefix) / c.prefix.length);
    if(c.digits !== undefined) out.push(num.length === c.digits ? 1 : 1 / (1 + Math.abs(num.length - c.digits)));
    if(c.contains !== undefined) out.push((num.includes(c.contains) || full.includes(c.contains)) ? 1 : longestCommonSubstring(num, c.contains) / c.contains.length);
    if(c.starts !== undefined) out.push(num.startsWith(c.starts) ? 1 : commonPrefixLen(num, c.starts) / c.starts.length);
    if(c.ends !== undefined) out.push(num.endsWith(c.ends) ? 1 : commonSuffixLen(num, c.ends) / c.ends.length);
    if(c.max !== undefined) out.push(!hasP ? 0 : price <= c.max ? 1 : (price > 0 ? c.max / price : 0));
    if(c.min !== undefined) out.push(!hasP ? 0 : price >= c.min ? 1 : (c.min > 0 ? price / c.min : 0));
    return out;
  }
  function closestMatches(items, c){
    return items.map(i => { const cr = creditsFor(i, c); return {i, score: cr.reduce((a,b)=>a+b,0) / cr.length}; })
      .filter(x => x.score >= 0.4).sort((a,b) => b.score - a.score).slice(0, 6).map(x => x.i);
  }

  function readSearchState(){
    document.querySelectorAll('#searchPanel [data-k]').forEach(el => { searchState[el.getAttribute('data-k')] = el.value; });
  }
  function renderSearchPanel(keepState){
    const mount = document.getElementById('searchPanel'); if(!mount) return;
    if(!keepState) readSearchState();
    const T = k => translations[k][currentLang], st = searchState, e = escapeHtml;
    const lbl = (id, k, cls) => '<label class="' + (cls || 'sr-only') + '" for="' + id + '">' + e(T(k)) + '</label>';
    const select = (id, key, allLabel, opts) => '<select id="' + id + '" data-k="' + key + '"><option value="">' + e(allLabel) + '</option>' +
      opts.map(o => '<option value="' + e(o[0]) + '"' + (st[key] === o[0] ? ' selected' : '') + '>' + e(o[1]) + '</option>').join('') + '</select>';
    const input = (id, key, ph, lk) => '<div class="sf">' + lbl(id, lk, 'sf-lbl') + '<input id="' + id + '" data-k="' + key + '" type="text" inputmode="numeric" autocomplete="off" value="' + e(st[key]) + '" placeholder="' + e(ph) + '"></div>';
    let first = '';
    if(PAGE_TYPE === 'plate'){
      first = lbl('sCode', 'search.lbl.code') + select('sCode', 'code', T('search.codeAll'), Array.from({length:99}, (_,i) => [String(i+1), String(i+1)])) +
              lbl('sDigits', 'search.lbl.digits') + select('sDigits', 'digits', T('search.digitsAll'), [1,2,3,4,5].map(n => [String(n), T('search.digits' + n)]));
    } else {
      first = lbl('sPrefix', 'search.lbl.prefix') + select('sPrefix', 'prefix', T('search.prefixAll'), ['077','078','079','0722'].map(x => [x, x]));
    }
    const extraFilled = ['contains','max','min','starts','ends'].some(k => st[k]);
    const open = searchMoreOpen || extraFilled;
    mount.innerHTML = '<form class="search-panel compact" onsubmit="return runSearch(event)">' +
      '<div class="search-main">' + first +
      '<button class="btn btn-ghost search-more-btn' + (open ? ' on' : '') + '" type="button" id="searchMoreBtn" aria-expanded="' + open + '" onclick="toggleSearchMore()">' + T(open ? 'search.less' : 'search.more') + '</button>' +
      '<button class="btn btn-gold" type="submit">' + T('search.button') + '</button>' +
      '<button class="btn btn-ghost" type="button" onclick="resetSearch()">' + T('search.reset') + '</button></div>' +
      '<div class="search-more' + (open ? ' open' : '') + '" id="searchMore"><div class="search-grid">' +
      input('sContains', 'contains', T('search.contains'), 'search.lbl.contains') +
      input('sMax', 'max', T('search.max'), 'search.lbl.max') + input('sMin', 'min', T('search.min'), 'search.lbl.min') +
      input('sStarts', 'starts', T('search.starts'), 'search.lbl.starts') + input('sEnds', 'ends', T('search.ends'), 'search.lbl.ends') +
      '</div></div></form>';
  }
  let searchMoreOpen = false;
  function toggleSearchMore(){
    searchMoreOpen = !searchMoreOpen; readSearchState();
    const extraFilled = ['contains','max','min','starts','ends'].some(k => searchState[k]);
    if(!searchMoreOpen && extraFilled) searchMoreOpen = true;   // can't hide filters that are active
    renderSearchPanel(true);
  }
  function runSearch(e){ if(e) e.preventDefault(); readSearchState(); renderListings(); return false; }
  function resetSearch(){ searchState = {code:'', digits:'', prefix:'', contains:'', starts:'', ends:'', max:'', min:''}; searchMoreOpen = false; renderSearchPanel(true); renderListings(); }

  function listingHref(item){
    return 'listing.html?id=' + encodeURIComponent(item.id) + (currentLang === 'ar' ? '&lang=ar' : '');
  }
  function safeCard(it){ try{ return listingCardHtml(it); }catch(err){ console.warn('bad listing skipped:', it, err); return ''; } }
  function carrierOf(v){
    const d = String(v||'').replace(/[^0-9]/g,'');
    const m = d.startsWith('962') ? '0' + d.slice(3) : (d.startsWith('7') && d.length === 9 ? '0' + d : d);
    return m.startsWith('077') ? 'orange' : m.startsWith('078') ? 'umniah' : (m.startsWith('079') || m.startsWith('0722')) ? 'zain' : '';
  }
  function carrierChip(v){
    const c = carrierOf(v); if(!c) return '';
    return '<span class="carrier-chip carrier-' + c + '">' + translations['carrier.' + c][currentLang] + '</span>';
  }
  /* phone number = carrier logo + the number inside a framed box (logo files: images/carriers/<zain|orange|umniah>.png; falls back to the carrier name) */
  function carrierLogoHtml(v){
    const c = carrierOf(v); if(!c) return '<span class="op-logo op-none"></span>';
    const nm = translations['carrier.' + c][currentLang];
    return '<span class="op-logo op-' + c + '" data-name="' + escapeHtml(nm) + '"><img src="images/carriers/' + c + '.png" alt="' + escapeHtml(nm) + '" loading="lazy" onerror="this.parentNode.classList.add(\'nologo\');this.remove()"></span>';
  }
  function numBoxHtml(v, cls){
    return '<div class="numrow' + (cls ? ' ' + cls : '') + '">' + carrierLogoHtml(v) + '<div class="numbox">' + escapeHtml(fmtMobile(v)) + '</div></div>';
  }
  function listingCardHtml(item){
    if(item.isPackage) return packageCardHtml(item);
    const badgeKey = item.type === 'plate' ? 'listings.plateBadge' : 'listings.numberBadge';
    const badgeLabel = translations[badgeKey][currentLang];
    const metaLabel = item.seed ? translations['listings.demo'][currentLang] : (item.created ? new Date(item.created).toLocaleDateString('en-GB') : translations['listings.justNow'][currentLang]);
    const priceLabel = currentLang === 'ar' ? '\u062f\u064a\u0646\u0627\u0631' : 'JOD';
    const valueBlock = item.type === 'plate'
      ? plateHtml(item.code, item.number, false)
      : numBoxHtml(item.value);
    const T = k => translations[k][currentLang];
    const phoneHtml = !item.phoneMasked ? '' : (true
      ? '<span class="card-phone card-phone-btn" role="button" tabindex="0" data-contact="' + escapeHtml(item.id) + '"><span class="ph-ico">\ud83d\udcde</span><b>' + T('feat.callLabel') + '</b> <span class="ph-num">' + escapeHtml(item.phoneMasked) + '</span></span>'
      : '<span class="card-phone" role="button" tabindex="0" data-contact="' + escapeHtml(item.id) + '"><span class="ph-ico">\ud83d\udcde</span><span class="ph-num">' + escapeHtml(item.phoneMasked) + '</span></span>');
    return '<a class="listing-card' + (item.featured ? ' is-featured' : '') + (item.sold ? ' is-sold' : '') + '" href="' + listingHref(item) + '">' +
      (item.featured ? '<span class="feat-star" title="' + T('feat.badge') + '">\u2605</span>' : '') +
      favBtnHtml(item.id) +
      '<div class="card-visual">' + valueBlock + (item.sold ? '<span class="sold-corner"><span class="sold-ribbon">' + T('sold.label') + '</span></span>' : '') + '</div>' +
      '<div class="price">' + priceText(item) + '</div>' +
      phoneHtml +
      '<div class="meta">' + metaLabel + '</div>' +
      '</a>';
  }

  /* ============ favorites (per account, stored in Supabase) ============ */
  let favs = new Set(), favUser = null;
  function favBtnHtml(id){
    const on = favs.has(String(id));
    return '<span class="fav-btn' + (on ? ' on' : '') + '" role="button" tabindex="0" data-fav="' + escapeHtml(id) + '" title="' + translations['fav.title'][currentLang] + '">' + (on ? '\u2665' : '\u2661') + '</span>';
  }
  function paintFavs(){
    document.querySelectorAll('.fav-btn').forEach(b => { const on = favs.has(b.getAttribute('data-fav')); b.classList.toggle('on', on); b.textContent = on ? '\u2665' : '\u2661'; });
  }
  async function syncFavorites(){
    if(!currentUser || !sb){ if(favs.size){ favs = new Set(); favUser = null; paintFavs(); } return; }
    if(favUser === currentUser.id) return;
    favUser = currentUser.id;
    try{
      const {data, error} = await sb.from('xp_favorites').select('listing_id');
      if(error) throw error;
      favs = new Set(data.map(r => String(r.listing_id)));
      paintFavs();
      if(document.getElementById('dashRoot') && dashTab === 'favorites') renderDashboard();
    }catch(err){ console.warn('favorites:', err); }
  }
  async function toggleFav(id){
    if(!currentUser){ openAuth('login', null, 'login.favNeeded'); return; }
    id = String(id);
    const had = favs.has(id);
    if(had) favs.delete(id); else favs.add(id);
    paintFavs();
    try{
      const res = had ? await sb.from('xp_favorites').delete().eq('listing_id', id) : await sb.from('xp_favorites').insert({listing_id:id});
      if(res.error) throw res.error;
      if(had && document.getElementById('dashRoot') && dashTab === 'favorites') renderDashboard();
    }catch(err){
      console.warn(err);
      if(had) favs.add(id); else favs.delete(id);
      paintFavs();
    }
  }
  async function dashFavoritesHtml(){
    const T = k => translations[k][currentLang];
    await loadRemoteListings();
    const items = sortFeatured(userListings.filter(i => favs.has(String(i.id))));
    if(!items.length) return '<div class="dash-card"><h2>' + T('dash.favorites') + '</h2><p class="dash-note">' + T('dash.noFavs') + '</p></div>';
    return '<div class="dash-card"><h2>' + T('dash.favorites') + '</h2><div class="listings-grid fav-grid">' + items.map(safeCard).join('') + '</div></div>';
  }

  /* several plates/numbers listed together = one package card */
  function groupPackages(items, all){
    const out = [], done = new Set();
    items.forEach(i => {
      if(!i.pkgId){ out.push(i); return; }
      if(done.has(i.pkgId)) return; done.add(i.pkgId);
      const mem = all.filter(x => x.pkgId === i.pkgId && x.type === i.type).sort((a,b) => String(a.id).localeCompare(String(b.id)));
      const first = mem[0] || i;
      out.push(Object.assign({}, first, {isPackage:true, members:mem, featured:mem.some(x => x.featured), sold:mem.some(x => x.sold)}));
    });
    return out;
  }
  function packageCardHtml(item){
    const T = k => translations[k][currentLang];
    const mem = item.members, shown = mem.slice(0, 10), extra = mem.length - shown.length;
    const hasTotal = !!(item.price !== '' && item.price != null && !isNaN(parseFloat(item.price)));
    {
      const isPl = item.type === 'plate';
      const ownOf = m => (m.ownPrice !== '' && m.ownPrice != null && !isNaN(parseFloat(m.ownPrice)));
      const anyOwn = !hasTotal && mem.some(ownOf);
      const ncell = m => '<div class="' + (isPl ? 'pkg-ncell pkg-cell' : 'pkg-ncell') + '">' + (isPl ? plateHtml(m.code, m.number, false) : numBoxHtml(m.value)) + (anyOwn ? '<div class="pkg-cellprice">' + priceText({price: ownOf(m) ? m.ownPrice : ''}) + '</div>' : '') + '</div>';
      const bottom = hasTotal ? priceText(item) : (anyOwn ? '' : priceText({price: ''}));
      const cnt = T(isPl ? 'bundle.plates' : 'bundle.numbers').replace('{n}', mem.length);
      const ph = !item.phoneMasked ? '' : '<span class="card-phone' + ' card-phone-btn' + '" role="button" tabindex="0" data-contact="' + escapeHtml(item.id) + '"><span class="ph-ico">\ud83d\udcde</span>' + '<b>' + T('feat.callLabel') + '</b> ' + '<span class="ph-num">' + escapeHtml(item.phoneMasked) + '</span></span>';
      return '<a class="listing-card pkg-card pkg-card-num' + (item.featured ? ' is-featured' : '') + (item.sold ? ' is-sold' : '') + '" href="' + listingHref(item) + '">' +
        (item.featured ? '<span class="feat-star" title="' + T('feat.badge') + '">\u2605</span>' : '') + favBtnHtml(item.id) +
        '<div class="pkg-title">' + T('bundle.offer') + '</div>' +
        '<div class="pkg-frame' + (bottom ? ' pkg-has-bottom' : '') + (anyOwn ? ' pkg-has-own' : '') + '" style="--n:' + Math.min(mem.length, 6) + '"><div class="pkg-ngrid">' + mem.slice(0, 6).map(ncell).join('') + '</div>' +
        (bottom ? '<div class="pkg-price pkg-price-bottom">' + bottom + '</div>' : '') +
        (item.sold ? '<span class="sold-corner"><span class="sold-ribbon">' + T('sold.label') + '</span></span>' : '') + '</div>' +
        '<div class="pkg-count">' + cnt + '</div>' + ph +
        '<div class="meta">' + (item.created ? new Date(item.created).toLocaleDateString('en-GB') : '') + '</div></a>';
    }
    const cp = m => { const own = (m.ownPrice !== '' && m.ownPrice != null && !isNaN(parseFloat(m.ownPrice))); if(!own && hasTotal) return ''; return '<div class="pkg-cellprice">' + priceText({price: own ? m.ownPrice : ''}) + '</div>'; };
    const cell = m => m.type === 'plate' ? '<div class="pkg-cell">' + plateHtml(m.code, m.number, false) + cp(m) + '</div>' : '<div class="pkg-cell pkg-numcell"><span class="pkg-numtxt">' + escapeHtml(fmtMobile(m.value)) + '</span>' + cp(m) + '</div>';
    const count = T(item.type === 'plate' ? 'bundle.plates' : 'bundle.numbers').replace('{n}', mem.length);
    const phoneHtml = !item.phoneMasked ? '' : '<span class="card-phone' + ' card-phone-btn' + '" role="button" tabindex="0" data-contact="' + escapeHtml(item.id) + '"><span class="ph-ico">\ud83d\udcde</span>' + '<b>' + T('feat.callLabel') + '</b> ' + '<span class="ph-num">' + escapeHtml(item.phoneMasked) + '</span></span>';
    return '<a class="listing-card pkg-card' + (item.featured ? ' is-featured' : '') + (item.sold ? ' is-sold' : '') + '" href="' + listingHref(item) + '">' +
      (item.featured ? '<span class="feat-star" title="' + T('feat.badge') + '">\u2605</span>' : '') + favBtnHtml(item.id) +
      '<div class="pkg-title">' + T('bundle.offer') + '</div>' +
      '<div class="pkg-frame" style="--n:' + Math.min(shown.length, 6) + '"><div class="pkg-grid">' + shown.map(cell).join('') + '</div>' +
      (extra > 0 ? '<div class="pkg-more">' + T('bundle.more').replace('{n}', extra) + '</div>' : '') +
      (item.sold ? '<span class="sold-corner"><span class="sold-ribbon">' + T('sold.label') + '</span></span>' : '') + '</div>' +
      (hasTotal ? '<div class="pkg-price">' + priceText(item) + '</div>' : '') + '<div class="pkg-count">' + count + '</div>' + phoneHtml +
      '<div class="meta">' + (item.created ? new Date(item.created).toLocaleDateString('en-GB') : '') + '</div></a>';
  }
  let bundleType = 'plate';
  function setBundleType(t){
    bundleType = t;
    const ab = document.getElementById('bundleAddBtn'); if(ab) ab.href = 'add.html?type=' + t + '&mode=multi' + (currentLang === 'ar' ? '&lang=ar' : '');
    document.querySelectorAll('#bundleTabs .catalog-tab').forEach(b => b.classList.toggle('active', b.dataset.bt === t));
    renderListings();
  }
  function renderListings(){
    const grid = document.getElementById('listingsGrid');
    if(!grid) return; // homepage has no listing grid
    const empty = document.getElementById('listingsEmpty');
    const ab2 = document.getElementById('bundleAddBtn'); if(ab2) ab2.href = 'add.html?type=' + bundleType + '&mode=multi' + (currentLang === 'ar' ? '&lang=ar' : '');
    if(!listingsReady){   // neutral loading state: nothing clickable until the real listings arrive
      const bar0 = document.getElementById('resultsBar'); if(bar0) bar0.style.display = 'none';
      empty.style.display = 'none';
      grid.setAttribute('aria-busy', 'true');
      grid.innerHTML = '<div class="listings-loading" role="status">' + translations['listings.loading'][currentLang] + '</div>';
      return;
    }
    grid.removeAttribute('aria-busy');

    const isBundle = PAGE_TYPE === 'bundle';
    let items = isBundle ? userListings.filter(i => i.pkgId && i.type === bundleType) : userListings.filter(i => i.type === PAGE_TYPE && !i.pkgId);
    const note = document.getElementById('searchNote');
    if(note) note.style.display = 'none';
    const crit = isBundle ? {} : searchCriteria();
    const active = Object.keys(crit).length > 0;
    if(active){
      const exact = items.filter(i => creditsFor(i, crit).every(x => x >= 1));
      if(exact.length){ items = exact; }
      else {
        items = closestMatches(items, crit);
        if(note && items.length){ note.textContent = translations['search.closest'][currentLang]; note.style.display = 'block'; }
      }
    }

    const bar = ensureResultsBar(grid);
    if(items.length === 0){
      grid.innerHTML = '';
      if(bar) bar.style.display = 'none';
      empty.style.display = 'block';
      if(isBundle && !active){   // clear next steps instead of a dead end
        empty.removeAttribute('data-i18n');
        const T0 = k => translations[k][currentLang];
        const browse = bundleType === 'number' ? 'numbers.html' : 'plates.html', q = currentLang === 'ar' ? '?lang=ar' : '';
        empty.innerHTML = '<p>' + T0('bundles.emptyTitle') + '</p><div class="empty-actions"><a class="btn btn-ghost" href="' + browse + q + '">' + T0('bundles.browse') + '</a><a class="btn btn-gold" href="add.html?type=' + bundleType + '&mode=multi' + (currentLang === 'ar' ? '&lang=ar' : '') + '">' + T0('bundles.add') + '</a></div>';
        return;
      }
      empty.setAttribute('data-i18n', active ? 'listings.emptyFiltered' : 'listings.empty');
      empty.textContent = translations[active ? 'listings.emptyFiltered' : 'listings.empty'][currentLang];
      return;
    }
    empty.style.display = 'none';

    if(listingsLoadError && note){ note.textContent = translations['listings.loadErr'][currentLang]; note.style.display = 'block'; }
    items = sortItems(items);
    const allCards = sortFeatured(groupPackages(items, isBundle ? userListings : userListings.filter(i => i.type === PAGE_TYPE)));   // featured ads always come before normal ones
    const soldN = allCards.filter(c => c.sold).length;
    const cards = showSold ? allCards : allCards.filter(c => !c.sold);   // sold ads are hidden unless the visitor asks for them
    if(!cards.length){
      grid.innerHTML = ''; empty.style.display = 'block'; empty.removeAttribute('data-i18n'); empty.textContent = translations['listings.onlySold'][currentLang];
    } else grid.innerHTML = cards.map(safeCard).join('');
    paintResultsBar(bar, cards.length, soldN);
  }
  /* sort order + result count above the grid (featured ads still come first) */
  let sortMode = 'newest';
  let showSold = false;
  function priceNum(i){ const n = parseFloat(i.price); return isNaN(n) ? null : n; }
  function sortItems(list){
    if(sortMode === 'newest') return list.slice().sort((a,b) => new Date(b.created||0) - new Date(a.created||0));
    const dir = sortMode === 'priceAsc' ? 1 : -1;
    return list.slice().sort((a,b) => { const x = priceNum(a), y = priceNum(b); if(x === null && y === null) return 0; if(x === null) return 1; if(y === null) return -1; return (x - y) * dir; });
  }
  function ensureResultsBar(grid){
    let bar = document.getElementById('resultsBar');
    if(!bar){ bar = document.createElement('div'); bar.id = 'resultsBar'; bar.className = 'results-bar'; grid.parentNode.insertBefore(bar, grid); }
    return bar;
  }
  function paintResultsBar(bar, n, soldN){
    if(!bar) return;
    const T = k => translations[k][currentLang];
    bar.style.display = '';
    bar.innerHTML = '<span class="results-count" aria-live="polite">' + (n === 1 ? T('results.one') : T('results.count').replace('{n}', n)) + '</span>' +
      '<label class="sort-wrap"><span>' + T('sort.label') + '</span><select id="sortSel" aria-label="' + escapeHtml(T('sort.label')) + '">' +
      ['newest','priceAsc','priceDesc'].map(k => '<option value="' + k + '"' + (k === sortMode ? ' selected' : '') + '>' + T('sort.' + k) + '</option>').join('') + '</select></label>' +
      (soldN ? '<label class="sold-toggle"><input type="checkbox" id="showSoldChk"' + (showSold ? ' checked' : '') + '> <span>' + T('sold.show') + '</span></label>' : '');
    const sc = document.getElementById('showSoldChk'); if(sc) sc.onchange = function(){ showSold = this.checked; renderListings(); };
    document.getElementById('sortSel').onchange = function(){ sortMode = this.value; renderListings(); };
  }


  /* ============ upload modal ============ */
  function goAdd(type, mode, e){
    if(e && e.preventDefault) e.preventDefault();
    closeMobileNav && closeMobileNav();
    window.location.href = 'add.html?type=' + type + '&mode=' + mode + (currentLang === 'ar' ? '&lang=ar' : '');
  }
  function openUpload(type, e){
    if(e && e.preventDefault) e.preventDefault();
    return goAdd(type, 'single');
    /* (old pop-up below is no longer used) */
    if(!currentUser){ openAuth('login', null, true); return; }
    currentUploadType = type;
    document.getElementById('uploadOverlay').classList.add('open');
    document.getElementById('uploadForm').style.display='block';
    document.getElementById('uploadSuccess').classList.remove('show');
    document.getElementById('uploadTitle').setAttribute('data-i18n', type === 'plate' ? 'upload.title.plate' : 'upload.title.number');

    const isPlate = type === 'plate';
    document.getElementById('plateFields').style.display = isPlate ? 'block' : 'none';
    document.getElementById('numberFieldWrap').style.display = isPlate ? 'none' : 'block';
    document.getElementById('upCode').required = isPlate;
    document.getElementById('upNumber').required = isPlate;
    document.getElementById('upValue').required = !isPlate;

    document.getElementById('upCode').value = '';
    document.getElementById('upNumber').value = '';
    document.getElementById('upValue').value = '';
    document.getElementById('upPrice').value = '';
    const pc=document.getElementById('upPromo'); if(pc) pc.value=''; const fch=document.getElementById('upFeatured'); if(fch){ fch.checked=false; toggleFeatured(); }
    document.getElementById('uploadErrorBanner').classList.remove('show');
    ['upCode','upNumber','upValue','upPrice'].forEach(id=>{
      document.getElementById(id).classList.remove('field-invalid');
    });
    applyTranslations(currentLang);
  }
  function closeUpload(){
    document.getElementById('uploadOverlay').classList.remove('open');
  }

  const FEATURED_PRICES = {'2w':7, '1m':10, 'forever':15};
  const CLIQ_ALIAS = '';   // put your CliQ alias here, e.g. 'XPLATEJO'
  function toggleFeatured(){
    const on = document.getElementById('upFeatured').checked;
    document.getElementById('featOptions').style.display = on ? 'block' : 'none';
    document.querySelector('.feat-box').classList.toggle('on', on);
    if(on) updateFeatTotal();
  }
  function updateFeatTotal(){
    const r = document.querySelector('input[name=featPlan]:checked');
    document.getElementById('featTotal').textContent = r ? FEATURED_PRICES[r.value] : '';
    document.querySelectorAll('.feat-opt').forEach(l=>l.classList.toggle('sel', l.querySelector('input').checked));
  }
  async function submitUpload(e){
    e.preventDefault();
    const AR='٠١٢٣٤٥٦٧٨٩', FA='۰۱۲۳۴۵۶۷۸۹';
    const norm = v => String(v).replace(/[٠-٩۰-۹]/g, d=>{ const i=AR.indexOf(d); return i>-1 ? i : FA.indexOf(d); }).trim();
    const isPlate = currentUploadType === 'plate';
    const ids = isPlate ? ['upCode','upNumber','upPrice'] : ['upValue','upPrice'];
    ids.forEach(id=>{ const el=document.getElementById(id); el.value = norm(el.value); if(id==='upCode'||id==='upNumber') el.value = el.value.toUpperCase().replace(/[^0-9XYZ]/g,'');
      if(id==='upValue') el.value = el.value.replace(/\D/g,''); });
    { const pr=document.getElementById('upPrice'); pr.value = pr.value.replace(/[,\u066c\u060c\s]/g,'').replace(/\u066b/g,'.').replace(/[^0-9.]/g,''); }
    const checks = {
      upCode:  v => /^\d{1,2}$/.test(v) ? (+v>=1 && +v<=99) : /^[0-9XYZ]{1,2}$/.test(v),
      upNumber:v => /^[0-9XYZ]{1,5}$/.test(v),
      upValue: v => /^(07[789]\d{7}|0722\d{6})$/.test(v),
      upPrice: v => v === '' || (/^\d+(\.\d+)?$/.test(v) && +v>0)
    };
    let valid = true;
    ids.forEach(id=>{
      const el = document.getElementById(id);
      if(!checks[id](el.value)){ valid = false; el.classList.add('field-invalid'); }
      else el.classList.remove('field-invalid');
    });

    if(!valid){ showBanner('uploadErrorBanner','upload.errorBanner'); return false; }
    showBanner('uploadErrorBanner', null);
    if(!sb || !currentUser){ closeUpload(); openAuth('login', null, true); return false; }

    const price = document.getElementById('upPrice').value === '' ? null : Number(document.getElementById('upPrice').value);
    const row = currentUploadType === 'plate'
      ? { type:'plate', code:document.getElementById('upCode').value, number:document.getElementById('upNumber').value, price }
      : { type:'number', value:document.getElementById('upValue').value, price };
    const featOn = document.getElementById('upFeatured').checked;
    const featPlan = featOn ? document.querySelector('input[name=featPlan]:checked').value : null;
    if(featOn && !(document.getElementById('upPromo').value||'').trim()){ showBanner('uploadErrorBanner','feat.codeNeeded'); return false; }   // featured = activation code only (for now)
    if(featPlan) row.featured_plan = featPlan;
    let newItem = null, featuredSkipped = false, wasUpdated = false, promoOk = false;
    const submitBtn = document.querySelector('#uploadForm .modal-submit'); submitBtn.disabled = true;
    try{
      let data, error;
      ({data, error} = await sb.rpc('xp_publish_listing', {p_type:row.type, p_code:row.code||null, p_number:row.number||null, p_value:row.value||null, p_price:row.price, p_plan:featPlan, p_promo:(document.getElementById('upPromo').value||'').trim() || null}));
      if(error && /already_listed/.test(error.message||'')){ showBanner('uploadErrorBanner','upload.dupErr'); return false; }
      if(error && /featured|xp_publish_listing|function/i.test(error.message||'') && !/duplicate|unique/i.test(error.message||'')){   // SQL not installed yet: old behaviour
        ({data, error} = await sb.from('xp_listings').insert(row).select().single());
      } else if(!error){ wasUpdated = !!data._updated; promoOk = !!data._promo; }
      if(error && /duplicate|unique/i.test(error.message||'')){ showBanner('uploadErrorBanner','upload.dupErr'); return false; }
      if(error && featPlan && /featured/i.test(error.message||'')){   // featured columns not installed yet: publish as a normal ad
        delete row.featured_plan; featuredSkipped = true;
        ({data, error} = await sb.from('xp_listings').insert(row).select().single());
      }
      if(error) throw error;
      newItem = rowToItem(data);
      userListings = userListings.filter(x => x.id !== newItem.id && !(x.type === newItem.type && itemKey(x) === itemKey(newItem)));   // never show the same number twice
      userListings.unshift(newItem);
      userListings = sortFeatured(userListings);
    }catch(err){
      console.warn(err);
      const em = String((err && err.message) || '');
      showBanner('uploadErrorBanner', /rate_limited/.test(em) ? 'upload.rateErr' : (/banned/.test(em) ? 'upload.bannedErr' : 'upload.serverErr'));
      return false;
    }finally{ submitBtn.disabled = false; }
    if(typeof PAGE_TYPE !== 'undefined' && PAGE_TYPE === currentUploadType) renderListings();
    if(document.getElementById('dashRoot')) renderDashboard();

    document.getElementById('uploadForm').style.display='none';
    document.getElementById('uploadSuccess').classList.add('show');
    const sh = document.querySelector('#uploadSuccess h3'), sp = document.querySelector('#uploadSuccess > p');
    if(sh && sp){ sh.setAttribute('data-i18n', wasUpdated ? 'upload.updatedTitle' : 'upload.successTitle'); sp.setAttribute('data-i18n', wasUpdated ? 'upload.updatedDesc' : 'upload.successDesc'); sh.textContent = translations[sh.getAttribute('data-i18n')][currentLang]; sp.textContent = translations[sp.getAttribute('data-i18n')][currentLang]; }
    const payBox = document.getElementById('featPayBox');
    if(payBox){
      const promoTyped = !!(document.getElementById('upPromo').value||'').trim();
      if(featPlan && promoOk){
        payBox.innerHTML = '<h4>★ ' + translations['feat.promoOk'][currentLang] + '</h4>';
        payBox.style.display = 'block';
      } else if(featPlan && !featuredSkipped){
        payBox.innerHTML = '<p><b>' + translations['feat.promoBad'][currentLang] + '</b></p>';
        payBox.style.display = 'block';
      } else if(newItem && !newItem.featured){ payBox.innerHTML = featureOfferHtml(newItem.id, 'featOfferUp'); payBox.style.display = 'block'; }
      else { payBox.style.display = 'none'; payBox.innerHTML=''; }
    }

    const viewLink = document.getElementById('uploadViewLink');
    if(viewLink){
      viewLink.href = (currentUploadType === 'plate' ? 'plates.html' : 'numbers.html') + (currentLang === 'ar' ? '?lang=ar' : '');
      viewLink.style.display = 'inline-block';
    }
    return false;
  }

  /* ============ info modal ============ */
  function openInfo(key, e){
    e.preventDefault();
    document.getElementById('infoOverlay').classList.add('open');
    document.getElementById('infoTitle').setAttribute('data-i18n', 'nav.' + key);
    document.getElementById('infoBody').innerHTML = translations['info.' + key + '.body'][currentLang];
    document.getElementById('infoBody').setAttribute('data-i18n-html-key', key);
    applyTranslations(currentLang);
  }

  /* "How does the site work?" video popup: the video element is created on first open, never autoplays, pauses on close */
  function openHow(e){
    if(e) e.preventDefault();
    if(typeof closeMobileNav === 'function') closeMobileNav();
    var ov = document.getElementById('howOverlay');
    if(!ov){
      ov = document.createElement('div'); ov.className = 'modal-overlay'; ov.id = 'howOverlay';
      ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-labelledby','howTitle');
      ov.innerHTML = '<div class="modal how-modal"><button type="button" class="modal-close" id="howX" aria-label="Close">\u2715</button>' +
        '<h3 id="howTitle"></h3><div class="how-frame"></div>' +
        '<button type="button" class="btn btn-ghost how-close" id="howClose"><span id="howCloseTxt"></span></button></div>';
      document.body.appendChild(ov);
      ov.addEventListener('click', function(ev){ if(ev.target === ov) closeHow(); });
      document.getElementById('howX').addEventListener('click', closeHow);
      document.getElementById('howClose').addEventListener('click', closeHow);
      document.addEventListener('keydown', function(ev){ if(ev.key === 'Escape') closeHow(); });
    }
    var lang = currentLang === 'ar' ? 'ar' : 'en';
    document.getElementById('howTitle').textContent = translations['how.title'][currentLang];
    document.getElementById('howCloseTxt').textContent = translations['how.close'][currentLang];
    var fr = ov.querySelector('.how-frame'), v = fr.querySelector('video');
    if(!v){ v = document.createElement('video'); v.controls = true; v.playsInline = true; v.setAttribute('playsinline',''); v.preload = 'metadata'; fr.appendChild(v); }
    var src = 'video/how_it_works_' + lang + '.mp4?v=2';
    if(v.getAttribute('data-src') !== src){ v.pause(); v.setAttribute('data-src', src); v.poster = 'video/poster_' + lang + '.jpg?v=2'; v.src = src; }
    ov.classList.add('open');
    document.getElementById('howClose').focus();
  }
  function closeHow(){
    var ov = document.getElementById('howOverlay'); if(!ov) return;
    var v = ov.querySelector('video'); if(v) v.pause();
    ov.classList.remove('open');
  }
  function closeInfo(){
    document.getElementById('infoOverlay').classList.remove('open');
  }

  /* ============ accounts (Supabase Auth; username -> internal email) ============ */
  const USER_RE = /^[A-Za-z0-9_.]{3,20}$/;
  const PHONE_RE = /^\+?[0-9\s-]{7,16}$/;
  /* every country: ISO code -> international dialling code (names come from the browser in the page language) */
  const COUNTRY_CODES = 'AF:93,AL:355,DZ:213,AS:1684,AD:376,AO:244,AI:1264,AG:1268,AR:54,AM:374,AW:297,AU:61,AT:43,AZ:994,BS:1242,BH:973,BD:880,BB:1246,BY:375,BE:32,BZ:501,BJ:229,BM:1441,BT:975,BO:591,BA:387,BW:267,BR:55,IO:246,VG:1284,BN:673,BG:359,BF:226,BI:257,KH:855,CM:237,CA:1,CV:238,KY:1345,CF:236,TD:235,CL:56,CN:86,CO:57,KM:269,CK:682,CR:506,HR:385,CU:53,CW:599,CY:357,CZ:420,CD:243,DK:45,DJ:253,DM:1767,DO:1809,TL:670,EC:593,EG:20,SV:503,GQ:240,ER:291,EE:372,SZ:268,ET:251,FK:500,FO:298,FJ:679,FI:358,FR:33,PF:689,GA:241,GM:220,GE:995,DE:49,GH:233,GI:350,GR:30,GL:299,GD:1473,GU:1671,GT:502,GG:44,GN:224,GW:245,GY:592,HT:509,HN:504,HK:852,HU:36,IS:354,IN:91,ID:62,IR:98,IQ:964,IE:353,IM:44,IL:972,IT:39,CI:225,JM:1876,JP:81,JE:44,JO:962,KZ:7,KE:254,KI:686,XK:383,KW:965,KG:996,LA:856,LV:371,LB:961,LS:266,LR:231,LY:218,LI:423,LT:370,LU:352,MO:853,MG:261,MW:265,MY:60,MV:960,ML:223,MT:356,MH:692,MR:222,MU:230,MX:52,FM:691,MD:373,MC:377,MN:976,ME:382,MS:1664,MA:212,MZ:258,MM:95,NA:264,NR:674,NP:977,NL:31,NC:687,NZ:64,NI:505,NE:227,NG:234,KP:850,MK:389,MP:1670,NO:47,OM:968,PK:92,PW:680,PS:970,PA:507,PG:675,PY:595,PE:51,PH:63,PL:48,PT:351,PR:1787,QA:974,CG:242,RO:40,RU:7,RW:250,KN:1869,LC:1758,VC:1784,WS:685,SM:378,ST:239,SA:966,SN:221,RS:381,SC:248,SL:232,SG:65,SX:1721,SK:421,SI:386,SB:677,SO:252,ZA:27,KR:82,SS:211,ES:34,LK:94,SD:249,SR:597,SE:46,CH:41,SY:963,TW:886,TJ:992,TZ:255,TH:66,TG:228,TO:676,TT:1868,TN:216,TR:90,TM:993,TC:1649,TV:688,UG:256,UA:380,AE:971,GB:44,US:1,UY:598,UZ:998,VU:678,VA:379,VE:58,VN:84,YE:967,ZM:260,ZW:263'.split(',').map(x=>x.split(':'));
  function buildCountries(){
    const sel = document.getElementById('regCountry'); if(!sel) return;
    const keep = sel.value || '962', lang = (document.documentElement.lang === 'ar') ? 'ar' : 'en';
    let dn = null; try{ dn = new Intl.DisplayNames([lang], {type:'region'}); }catch(e){}
    const rows = COUNTRY_CODES.map(([iso, dial]) => { let name = iso; try{ name = (dn && dn.of(iso)) || iso; }catch(e){} return {iso, dial, name}; });
    rows.sort((a,b) => a.name.localeCompare(b.name, lang));
    const jo = rows.findIndex(r => r.iso === 'JO'); if(jo > 0) rows.unshift(rows.splice(jo, 1)[0]);   // Jordan first
    sel.innerHTML = rows.map(r => '<option value="' + r.dial + '" data-iso="' + r.iso + '">' + r.name + ' (+' + r.dial + ')</option>').join('');
    const same = rows.find(r => r.dial === keep); sel.value = same ? same.dial : '962';
  }
  /* national number -> digits only, without the leading 0 people type locally */
  function nationalDigits(v){ return String(v||'').replace(/\D/g,'').replace(/^0+/, ''); }

  function setErr(id, key){
    const el=document.getElementById(id); if(!el) return;
    if(key){ el.setAttribute('data-i18n',key); el.textContent=translations[key][currentLang]; el.style.display='block'; }
    else { el.removeAttribute('data-i18n'); el.textContent=''; el.style.display='none'; }
  }
  function showBanner(id, key){
    const el=document.getElementById(id); if(!el) return;
    if(key){ el.setAttribute('data-i18n',key); el.textContent=translations[key][currentLang]; el.classList.add('show'); }
    else el.classList.remove('show');
  }
  function markInvalid(inputId, bad){ const i=document.getElementById(inputId); if(i) i.classList.toggle('field-invalid', !!bad); }

  function refreshAuthUI(){
    const g=document.getElementById('authGuest'), a=document.getElementById('authUser'), chip=document.getElementById('userChip');
    if(!g||!a) return;
    syncFavorites(); checkAdminLink();
    if(currentUser){ g.style.display='none'; a.style.display='inline-flex'; chip.textContent=translations['nav.dashboard'][currentLang]+' \u25be'; chip.title=displayName(currentUser); }
    else { g.style.display='inline-flex'; a.style.display='none'; chip.textContent=''; }
  }
  /* admin link: shown only if the server says this account is an admin (the real check is always server-side) */
  let adminCheckedFor = null;
  async function checkAdminLink(){
    const el = document.getElementById('adminLink');
    if(!el) return;
    if(!currentUser || !sb){ el.style.display = 'none'; adminCheckedFor = null; return; }
    if(adminCheckedFor === currentUser.id) return;
    adminCheckedFor = currentUser.id;
    try{ const {data} = await sb.rpc('xp_is_admin'); el.style.display = data === true ? 'block' : 'none'; }catch(e){ el.style.display = 'none'; }
  }
  let authReady = Promise.resolve();
  async function initAuth(){
    if(!sb) return;
    try{
      const {data} = await sb.auth.getSession();
      currentUser = data.session ? data.session.user : null;
      refreshAuthUI();
      sb.auth.onAuthStateChange((_ev, session)=>{ currentUser = session ? session.user : null; refreshAuthUI(); });
    }catch(e){ console.warn(e); }
  }

  /* optional Cloudflare Turnstile (free CAPTCHA). Leave empty to disable. Also enable it in Supabase > Authentication > Attack Protection. */
  const TURNSTILE_SITE_KEY = '0x4AAAAAAGE7fgTQukL299_T';
  const capIds = {reg:null, login:null}, capTok = {reg:undefined, login:undefined};
  function captchaToken(w){ const t = capTok[w]; capTok[w] = undefined; try{ if(window.turnstile && capIds[w] !== null) window.turnstile.reset(capIds[w]); }catch(e){} return t; }
  function initCaptcha(){
    if(!TURNSTILE_SITE_KEY) return;
    const go = () => {
      [['reg','regCaptcha'],['login','loginCaptcha']].forEach(([w,id]) => {
        const box = document.getElementById(id);
        if(box && capIds[w] === null && window.turnstile) capIds[w] = window.turnstile.render(box, {sitekey:TURNSTILE_SITE_KEY, callback:t => { capTok[w] = t; }, 'expired-callback':() => { capTok[w] = undefined; }});
      });
    };
    if(window.turnstile) return go();
    if(!document.getElementById('tsScript')){
      const sc = document.createElement('script'); sc.id = 'tsScript'; sc.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; sc.async = true; sc.onload = go; document.head.appendChild(sc);
    }
  }
  let regOpenedAt = Date.now();
  function openAuth(mode, e, note){
    regOpenedAt = Date.now(); initCaptcha();
    if(e && e.preventDefault) e.preventDefault();
    document.getElementById('registerOverlay').classList.add('open');
    authFlow.mode = null; authFlow.details = null;
    showAuthPanel(mode==='register' ? 'registerForm' : 'loginForm');
    showBanner('loginErr', null); showBanner('regGlobalErr', null); showBanner('forgotErr', null); showBanner('otpErr', null);
    const ln=document.getElementById('loginNote'); if(ln){ const nk = (typeof note === 'string') ? note : 'login.needed'; ln.setAttribute('data-i18n', nk); ln.textContent = translations[nk][currentLang]; ln.style.display = note ? 'block' : 'none'; }   // note: true = list-an-ad text, or a translation key
    ['regEmailErr','regFirstErr','regLastErr','regPhoneErr','regPasswordErr'].forEach(id=>setErr(id,null));
    document.querySelectorAll('#registerOverlay .field-invalid').forEach(i=>i.classList.remove('field-invalid'));
    setTimeout(()=>{ const f=document.getElementById(mode==='register'?'regEmail':'loginUsername'); if(f) f.focus(); }, 50);
  }
  function openRegister(e){ openAuth('register', e); }
  function closeRegister(){ document.getElementById('registerOverlay').classList.remove('open'); authFlow.details = null; if(authFlow.timer){ clearInterval(authFlow.timer); authFlow.timer = null; } }
  async function logout(e){ if(e) e.preventDefault(); closeUserMenu(); if(sb){ try{ await sb.auth.signOut(); }catch(err){} } currentUser=null; refreshAuthUI(); if(document.getElementById('dashRoot')) renderDashboard(); }

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const authFlow = {mode:null, email:'', details:null, resendAt:0, timer:null};
  const AUTH_PANELS = ['registerForm','loginForm','forgotForm','otpForm','registerSuccess'];
  function showAuthPanel(name){
    AUTH_PANELS.forEach(id => {
      const el = document.getElementById(id); if(!el) return;
      if(id === 'registerSuccess') el.classList.toggle('show', name === id); else el.style.display = id === name ? 'block' : 'none';
    });
    if(name !== 'otpForm' && authFlow.timer){ clearInterval(authFlow.timer); authFlow.timer = null; }
  }
  function displayName(user, profile){
    const m = (user && user.user_metadata) || {};
    const f = (profile && profile.first_name) || m.first_name || '', l = (profile && profile.last_name) || m.last_name || '';
    return (f + ' ' + l).trim();
  }
  function finishAuth(titleKey, descKey){
    const p = document.getElementById('registerSuccess');
    const h = p.querySelector('h3'), d = p.querySelector('p');
    h.setAttribute('data-i18n', titleKey); h.textContent = translations[titleKey][currentLang];
    d.setAttribute('data-i18n', descKey); d.textContent = translations[descKey][currentLang];
    showAuthPanel('registerSuccess');
    authFlow.details = null;
    if(document.getElementById('dashRoot')) initDashboard();
  }
  function backToRegister(errId, errKey, inputId){
    showAuthPanel('registerForm');
    if(errId){ setErr(errId, errKey); markInvalid(inputId, true); }
  }

  async function submitRegister(e){
    e.preventDefault();
    showBanner('regGlobalErr', null);
    const hp = document.getElementById('regWebsite');
    if((hp && hp.value) || (Date.now() - regOpenedAt) < 2500){   // bot behaviour: hidden field filled / form submitted instantly -> pretend success, create nothing
      document.getElementById('registerForm').style.display='none';
      document.getElementById('registerSuccess').classList.add('show');
      return false;
    }
    if(!sb){ showBanner('regGlobalErr','auth.offline'); return false; }
    const email=document.getElementById('regEmail').value.trim().toLowerCase();
    const first=document.getElementById('regFirst').value.trim();
    const last=document.getElementById('regLast').value.trim();
    const dial=(document.getElementById('regCountry')||{}).value || '962', nat=nationalDigits(document.getElementById('regPhone').value);
    const phone='+'+dial+nat;
    const pw=document.getElementById('regPassword').value;
    let ok=true;

    if(!EMAIL_RE.test(email)){ setErr('regEmailErr','modal.emailErr'); markInvalid('regEmail',true); ok=false; } else { setErr('regEmailErr',null); markInvalid('regEmail',false); }
    if(first.length<2){ setErr('regFirstErr','modal.nameErr'); markInvalid('regFirst',true); ok=false; } else { setErr('regFirstErr',null); markInvalid('regFirst',false); }
    if(last.length<2){ setErr('regLastErr','modal.nameErr'); markInvalid('regLast',true); ok=false; } else { setErr('regLastErr',null); markInvalid('regLast',false); }
    if(nat.length < 7 || (dial.length + nat.length) > 15){ setErr('regPhoneErr','modal.phoneErr'); markInvalid('regPhone',true); ok=false; } else { setErr('regPhoneErr',null); markInvalid('regPhone',false); }
    if(pw.length<6){ setErr('regPasswordErr','modal.passwordErr'); markInvalid('regPassword',true); ok=false; } else { setErr('regPasswordErr',null); markInvalid('regPassword',false); }
    const agreeBox=document.getElementById('regAgree');
    if(agreeBox && !agreeBox.checked){ setErr('regAgreeErr','modal.agreeNeeded'); ok=false; } else { setErr('regAgreeErr',null); }
    if(!ok) return false;

    const btn=document.querySelector('#registerForm .modal-submit'); btn.disabled=true;
    try{
      const ph = await sb.rpc('xp_phone_available', {p: phone});
      if(ph.error) throw ph.error;
      if(ph.data === false){ setErr('regPhoneErr','modal.phoneTaken'); markInvalid('regPhone',true); return false; }   // this phone already belongs to another account
      const details = {first, last, phone, pw};
      if(currentUser && String(currentUser.email||'').toLowerCase() === email){ await completeSignup(details); return false; }   // email already verified in an earlier attempt
      const {error} = await sb.auth.signInWithOtp({email, options:{shouldCreateUser:true, captchaToken: captchaToken('reg')}});
      if(error){ showBanner('regGlobalErr', (error.status === 429 || /rate|too many|seconds/i.test(error.message||'')) ? 'auth.rate' : 'auth.genericErr'); return false; }
      startOtp('register', email, details);
    }catch(err){ console.warn(err); showBanner('regGlobalErr','auth.genericErr'); }
    finally{ btn.disabled=false; }
    return false;
  }

  function startOtp(mode, email, details){
    authFlow.mode = mode; authFlow.email = email; authFlow.details = details; authFlow.resendAt = Date.now() + 60000;
    document.getElementById('otpEmailShow').textContent = email;
    document.getElementById('otpCode').value = '';
    document.getElementById('otpNewPw').value = '';
    document.getElementById('otpPwField').style.display = mode === 'reset' ? 'block' : 'none';
    showBanner('otpErr', null);
    showAuthPanel('otpForm');
    tickResend();
    authFlow.timer = setInterval(tickResend, 1000);
    setTimeout(()=>{ const f=document.getElementById('otpCode'); if(f) f.focus(); }, 50);
  }
  function tickResend(){
    const a = document.getElementById('otpResend'); if(!a) return;
    const left = Math.ceil((authFlow.resendAt - Date.now()) / 1000);
    if(left > 0){ a.removeAttribute('data-i18n'); a.textContent = translations['otp.resendIn'][currentLang].replace('{s}', left); a.style.opacity = '.5'; }
    else { a.setAttribute('data-i18n','otp.resend'); a.textContent = translations['otp.resend'][currentLang]; a.style.opacity = ''; }
  }
  async function resendOtp(e){
    if(e && e.preventDefault) e.preventDefault();
    if(!sb || !authFlow.email || Date.now() < authFlow.resendAt) return;
    authFlow.resendAt = Date.now() + 60000; tickResend();
    try{
      const {error} = await sb.auth.signInWithOtp({email: authFlow.email, options:{shouldCreateUser: authFlow.mode === 'register', captchaToken: captchaToken(authFlow.mode === 'register' ? 'reg' : 'login')}});
      if(error && (error.status === 429 || /rate|too many/i.test(error.message||''))) showBanner('otpErr','auth.rate');
      else if(!error){ showBanner('otpErr', null); }
    }catch(err){ showBanner('otpErr','auth.genericErr'); }
  }

  async function submitOtp(e){
    e.preventDefault();
    showBanner('otpErr', null);
    if(!sb || !authFlow.email) return false;
    const code = document.getElementById('otpCode').value.replace(/\D/g,'');
    if(!/^[0-9]{6}$/.test(code)){ showBanner('otpErr','otp.bad'); return false; }
    let np = '';
    if(authFlow.mode === 'reset'){ np = document.getElementById('otpNewPw').value; if(np.length < 6){ showBanner('otpErr','modal.passwordErr'); return false; } }
    const btn = document.querySelector('#otpForm .modal-submit'); btn.disabled = true;
    try{
      const {data, error} = await sb.auth.verifyOtp({email: authFlow.email, token: code, type:'email'});
      if(error || !data || !data.session){ showBanner('otpErr', (error && error.status === 429) ? 'auth.rate' : 'otp.bad'); return false; }
      currentUser = data.session.user; refreshAuthUI();
      if(authFlow.mode === 'reset'){
        const r = await sb.auth.updateUser({password: np});
        if(r.error) throw r.error;
        finishAuth('otp.resetDoneTitle','otp.resetDoneDesc');
      } else {
        await completeSignup(authFlow.details);
      }
    }catch(err){ console.warn(err); showBanner('otpErr','auth.genericErr'); }
    finally{ btn.disabled = false; }
    return false;
  }

  /* after the email is verified: create the profile (checked again on the server), then set the password */
  async function completeSignup(d){
    const {data, error} = await sb.rpc('xp_complete_signup', {p_first:d.first, p_last:d.last, p_phone:d.phone});
    if(error) throw error;
    if(data === 'phone_taken'){ backToRegister('regPhoneErr','modal.phoneTaken','regPhone'); return; }
    if(data === 'invalid' || data === 'unverified'){ backToRegister(); showBanner('regGlobalErr','auth.genericErr'); return; }
    if(data === 'ok'){
      const r = await sb.auth.updateUser({password:d.pw, data:{first_name:d.first, last_name:d.last, phone:d.phone}});
      if(r.error) throw r.error;
      if(r.data && r.data.user) currentUser = r.data.user;
      refreshAuthUI();
      document.getElementById('regPassword').value = '';
      finishAuth('modal.successTitle','modal.successDesc');
      return;
    }
    finishAuth('otp.existsTitle','otp.existsDesc');   // 'exists': this email already has an account; the password is not touched
  }

  function openForgot(e){
    if(e && e.preventDefault) e.preventDefault();
    showBanner('forgotErr', null);
    showAuthPanel('forgotForm');
    setTimeout(()=>{ const f=document.getElementById('forgotEmail'); if(f) f.focus(); }, 50);
  }
  async function submitForgot(e){
    e.preventDefault();
    showBanner('forgotErr', null);
    if(!sb){ showBanner('forgotErr','auth.offline'); return false; }
    const email = document.getElementById('forgotEmail').value.trim().toLowerCase();
    if(!EMAIL_RE.test(email)){ showBanner('forgotErr','modal.emailErr'); return false; }
    const btn = document.querySelector('#forgotForm .modal-submit'); btn.disabled = true;
    try{
      const {error} = await sb.auth.signInWithOtp({email, options:{shouldCreateUser:false, captchaToken: captchaToken('login')}});
      if(error && (error.status === 429 || /rate|too many|seconds/i.test(error.message||''))){ showBanner('forgotErr','auth.rate'); return false; }
      /* any other error (for example an unknown email) is hidden on purpose: the next screen looks the same either way */
      startOtp('reset', email, null);
    }catch(err){ showBanner('forgotErr','auth.genericErr'); }
    finally{ btn.disabled = false; }
    return false;
  }

  async function submitLogin(e){
    e.preventDefault();
    showBanner('loginErr', null);
    if(!sb){ showBanner('loginErr','auth.offline'); return false; }
    const id=document.getElementById('loginUsername').value.trim(), pw=document.getElementById('loginPassword').value;
    if(!id || !pw){ showBanner('loginErr','login.err'); return false; }
    const isEmail = id.includes('@');
    if(!isEmail && !/^\+?[0-9 \-]{7,16}$/.test(id)){ showBanner('loginErr','login.err'); return false; }   // login is by email or phone only
    const btn=document.querySelector('#loginForm .modal-submit'); btn.disabled=true;
    try{
      let data, error;
      if(isEmail){
        ({data, error} = await sb.auth.signInWithPassword({ email: id.toLowerCase(), password: pw, options:{ captchaToken: captchaToken('login') } }));
      }else{
        /* phone: a server function finds the email that belongs to the number and returns a session */
        const r = await fetch(SUPABASE_URL + '/functions/v1/phone-login', { method:'POST', headers:{ 'Content-Type':'application/json', 'apikey': SUPABASE_KEY }, body: JSON.stringify({ phone: id, password: pw, captchaToken: captchaToken('login') }) });
        const j = await r.json().catch(()=>({}));
        if(r.ok && j.access_token){
          const s2 = await sb.auth.setSession({ access_token: j.access_token, refresh_token: j.refresh_token });
          data = s2.data; error = s2.error;
        }else{
          error = { status: r.status, message: j.error === 'banned' ? 'banned' : (j.error === 'rate' ? 'rate limit' : 'invalid credentials') };
          data = {};
        }
      }
      if(error || !data.session){
        const msg = String((error && error.message) || ''), st = error && error.status;
        console.warn('login failed:', error);
        if(/banned|suspend/i.test(msg)) showBanner('loginErr','auth.bannedErr');
        else if(/confirm/i.test(msg)) showBanner('loginErr','login.err');
        else if(!error || /invalid|credentials/i.test(msg) || st === 400 || st === 401) showBanner('loginErr','login.err');
        else if(st === 429 || /rate|too many/i.test(msg)) showBanner('loginErr','auth.rate');
        else showBanner('loginErr','auth.offline');
        return false;
      }
      currentUser = data.session.user; refreshAuthUI();
      document.getElementById('loginPassword').value='';
      closeRegister();
      if(document.getElementById('dashRoot')) initDashboard();
    }catch(err){ showBanner('loginErr','auth.genericErr'); }
    finally{ btn.disabled=false; }
    return false;
  }

  /* ============ listing detail page ============ */
  let detailItem = null, detailSeller = null, detailState = 'loading';

  function toWhatsAppNumber(phone){
    let d = String(phone||'').replace(/[^0-9]/g,'');
    if(d.startsWith('00')) d = d.slice(2);
    else if(d.startsWith('0')) d = '962' + d.slice(1);
    else if(/^7[0-9]{8}$/.test(d)) d = '962' + d;      // 79xxxxxxx saved without the leading 0
    return d;
  }
  function maskPhone(phone){
    const p = String(phone||'').replace(/\s+/g,'');
    return p.length > 3 ? p.slice(0, p.length-3) + 'xxx' : p;
  }
  function fmtMobile(v){ const d = String(v||'').toUpperCase().replace(/[^0-9XYZ]/g,''); return /^07[0-9XYZ]{8}$/.test(d) ? d.slice(0,3)+' '+d.slice(3,6)+' '+d.slice(6) : String(v||''); }
  /* per-listing SEO: title, description, canonical, social tags and structured data (never includes the seller phone) */
  function setMeta(sel, attr, val){ let m = document.querySelector(sel); if(!m){ m = document.createElement('meta'); const k = sel.match(/\[(name|property)="([^"]+)"\]/); m.setAttribute(k[1], k[2]); document.head.appendChild(m); } m.setAttribute(attr, val); }
  function applyListingSeo(it, label){
    const ar = currentLang === 'ar';
    const cr = it.type === 'plate' ? '' : carrierOf(it.value);
    const CR = {zain:['زين','Zain'], orange:['أورانج','Orange'], umniah:['أمنية','Umniah']}[cr];
    const kind = it.type === 'plate' ? (ar ? 'لوحة سيارة' : 'License plate') : (CR ? (ar ? 'رقم ' + CR[0] + ' مميز' : CR[1] + ' VIP number') : (ar ? 'رقم هاتف مميز' : 'VIP phone number'));
    const priceN = parseFloat(it.price);
    const hasPrice = !isNaN(priceN) && priceN > 0;
    const priceTxt = hasPrice ? (ar ? ' بسعر ' + priceN.toLocaleString('en-US') + ' دينار أردني' : ' for ' + priceN.toLocaleString('en-US') + ' JOD') : '';
    const title = kind + ' ' + label + (ar ? ' للبيع في الأردن' : ' for sale in Jordan') + ' | ' + (ar ? 'سوق الأرقام' : 'Souq Al Arqam');
    const desc = kind + ' ' + label + (ar ? ' للبيع' : ' for sale') + priceTxt + (ar ? '. تواصل مباشرة مع البائع على سوق الأرقام.' : '. Contact the seller directly on Souq Al Arqam.');
    document.title = title; window.__dynTitle = true;
    /* the crawlable copy is listings/<id>.html (tools/gen-listings.mjs, every 6 h). Point to it from the static page itself,
       and from listing.html once the ad is old enough to have been generated; a brand-new ad keeps its own URL meanwhile */
    const ageH = (Date.now() - new Date(it.created || 0).getTime()) / 36e5;
    const url = (window.LISTING_ID || (!it.seed && !it.sold && ageH > 12))
      ? 'https://souqalarqam.com/listings/' + encodeURIComponent(String(it.id).toLowerCase()) + '.html'
      : 'https://souqalarqam.com/listing.html?id=' + encodeURIComponent(it.id);
    setMeta('meta[name="description"]', 'content', desc);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', desc);
    setMeta('meta[property="og:url"]', 'content', url);
    let c = document.querySelector('link[rel="canonical"]'); if(!c){ c = document.createElement('link'); c.rel = 'canonical'; document.head.appendChild(c); } c.href = url;
    const old = document.getElementById('listingLd'); if(old) old.remove();
    if(it.seed){ setMeta('meta[name="robots"]', 'content', 'noindex'); return; }   // sample listings must not be indexed
    const ld = {'@context':'https://schema.org', '@type':'Product', name: kind + ' ' + label, description: desc, url: url, category: it.type === 'plate' ? 'Vehicle license plate' : 'Mobile phone number'};
    if(hasPrice) ld.offers = {'@type':'Offer', priceCurrency:'JOD', price: String(priceN), availability: it.sold ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock', url: url};
    if(!hasPrice) return;   // Product needs offers (an Offer needs a price), else Search Console flags it
    const sc = document.createElement('script'); sc.type = 'application/ld+json'; sc.id = 'listingLd'; sc.textContent = JSON.stringify(ld); document.head.appendChild(sc);
  }
  function itemLabel(item){ return item.type === 'plate' ? item.code + ' - ' + item.number : fmtMobile(item.value); }

  let detailFeat = null;
  const PLAN_RANK = {'2w':1, '1m':2, 'forever':3};
  async function initListingPage(){
    const root = document.getElementById('listingDetail');
    if(!root) return;
    const id = new URLSearchParams(window.location.search).get('id') || window.LISTING_ID || '';   // static pages (listings/<id>.html) carry their id
    detailState = 'loading';
    if(id.startsWith('seed-')){
      detailItem = seedListings.find(x=>x.id===id) || null;
      detailSeller = null;
      detailState = detailItem ? 'ok' : 'missing';
    } else if(sb && /^[0-9a-f-]{36}$/i.test(id)){
      try{
        const {data, error} = await sb.rpc('xp_listing_detail', {lid:id});
        if(error) throw error;
        const r = Array.isArray(data) ? data[0] : data;
        if(r){
          detailItem = rowToItem(r);
          detailSeller = {first:r.first_name, last:r.last_name, username:r.username, phone:r.phone, locked:r.phone_locked||null, verified:!!r.verified, dealer:!!r.dealer, sellerId:r.seller_id||null};
          detailState = 'ok';
        } else detailState = 'missing';
      }catch(err){ console.warn(err); detailState = 'error'; }
    } else detailState = (!sb && /^[0-9a-f-]{36}$/i.test(id)) ? 'error' : 'missing';   // no database client (blocked script): cannot tell, so not 'missing'
    detailFeat = null;
    if(sb && detailState === 'ok' && !id.startsWith('seed-')){
      try{
        await authReady;
        const {data} = await sb.from('xp_listings').select('user_id,featured_plan,featured_status,featured_until,featured_request').eq('id', id).maybeSingle();
        if(data && currentUser && data.user_id === currentUser.id) detailFeat = data;   // owner only
      }catch(err){ console.warn(err); }
    }
    await loadRemoteListings();
    renderListingPage();
  }

  function renderListingPage(){
    const root = document.getElementById('listingDetail');
    if(!root) return;
    const T = k => translations[k][currentLang];
    const msg = document.getElementById('detailMsg');
    const body = document.getElementById('detailBody');
    if(detailState !== 'ok'){
      body.style.display = 'none'; msg.style.display = 'block';
      /* a static page (listings/<id>.html) keeps its pre-rendered summary while loading or if the database is unreachable */
      if(window.LISTING_ID && detailState !== 'missing'){ msg.style.display = 'block'; return; }
      msg.textContent = T(detailState === 'loading' ? 'detail.loading' : (detailState === 'error' ? 'auth.genericErr' : 'detail.notFound'));
      if(detailState === 'missing') setMeta('meta[name="robots"]', 'content', 'noindex');   // no soft-404s for unknown or removed ids (a failed load is temporary: no noindex)
      return;
    }
    msg.style.display = 'none'; body.style.display = 'block';
    const it = detailItem;
    const label = itemLabel(it);
    const priceLabel = currentLang === 'ar' ? '\u062f\u064a\u0646\u0627\u0631' : 'JOD';

    applyListingSeo(it, label);
    document.getElementById('detailTitle').innerHTML = T(it.type === 'plate' ? 'detail.title.plate' : 'detail.title.number').replace('{x}', '<bdi dir="ltr">' + escapeHtml(label) + '</bdi>');
    const crumb = document.getElementById('detailCrumbType');
    crumb.textContent = T(it.type === 'plate' ? 'nav.plates.crumb' : 'nav.numbers.crumb');
    crumb.setAttribute('href', (it.type === 'plate' ? 'plates.html' : 'numbers.html') + (currentLang === 'ar' ? '?lang=ar' : ''));

    document.getElementById('detailVisual').innerHTML = (it.type === 'plate'
      ? plateHtml(it.code, it.number, true)
      : '<div class="numrow numrow-lg">' + carrierLogoHtml(it.value) + '<div class="number-lg">' + escapeHtml(fmtMobile(it.value)) + '</div></div>') + favBtnHtml(it.id) +
      '<div class="img-actions"><button type="button" class="btn btn-ghost" onclick="plateImage(\'download\', this)">\u2b07 ' + T('img.download') + '</button>' +
      '<button type="button" class="btn btn-ghost" onclick="plateImage(\'share\', this)">\u2197 ' + T('img.share') + '</button></div>';

    const sellerName = detailSeller ? (detailSeller.first + ' ' + detailSeller.last) : 'Souq Al Arqam';
    const snEl = document.getElementById('sellerName');
    snEl.textContent = sellerName;
    snEl.classList.add('seller-link'); snEl.setAttribute('role','button'); snEl.setAttribute('tabindex','0'); snEl.onclick = openSellerPage;   // the name itself opens the seller's page
    snEl.onkeydown = ev => { if(ev.key === 'Enter' || ev.key === ' ') openSellerPage(ev); };
    if(detailSeller && (detailSeller.dealer || detailSeller.verified)){   // green = dealer, blue = verified person (set by the admin)
      const dl = !!detailSeller.dealer;
      snEl.insertAdjacentHTML('beforeend', ' <span class="vbadge ' + (dl ? 'vb-green' : 'vb-blue') + '" title="' + escapeHtml(T(dl ? 'badge.dealer' : 'badge.verified')) + '" aria-label="' + escapeHtml(T(dl ? 'badge.dealer' : 'badge.verified')) + '"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>');
    }
    const dateStr = it.created ? new Date(it.created).toLocaleDateString('en-GB') : '';
    let pk = document.getElementById('detailPkg');
    if(!pk){ pk = document.createElement('div'); pk.id = 'detailPkg'; document.getElementById('detailPrice').insertAdjacentElement('afterend', pk); }
    const mem = it.pkgId ? userListings.filter(x => x.pkgId === it.pkgId && x.type === it.type) : [];
    pk.innerHTML = mem.length > 1 ? '<div class="pkg-grid" style="margin-top:12px">' + mem.map(m => m.type === 'plate' ? '<a class="pkg-cell" href="' + listingHref(m) + '">' + plateHtml(m.code, m.number, false) + '</a>' : '<a class="pkg-ncell" href="' + listingHref(m) + '">' + numBoxHtml(m.value) + '</a>').join('') + '</div>' : '';
    document.getElementById('detailPrice').innerHTML = detailPriceText(it) + (it.sold ? ' <span class="sold-badge">' + T('sold.label') + '</span>' : '');
    const dcar = document.getElementById('detailCarrier'); if(dcar) dcar.innerHTML = '';

    wireShare();
    const sl = document.getElementById('sellerAdsLink');
    if(sl){ const ok = !!(detailSeller && detailSeller.sellerId); sl.style.display = ok ? '' : 'none'; if(ok) sl.href = sellerUrl(detailSeller.sellerId); sl.onclick = ok ? null : (e => e.preventDefault()); }
    const btn = document.getElementById('contactBtn');
    if(detailSeller && detailSeller.phone){
      btn.disabled = false;
      btn.innerHTML = escapeHtml(T('detail.showContact')) + ' <bdi dir="ltr" style="unicode-bidi:isolate">' + escapeHtml(maskPhone(detailSeller.phone)) + '</bdi>';
      btn.onclick = function(){ openContact(detailItem, detailSeller); };
    } else if(detailSeller && detailSeller.locked === 'login'){
      btn.disabled = false;
      btn.textContent = T('detail.loginToSee');
      btn.onclick = function(){ openAuth('login', null, 'login.contactNeeded'); };
    } else if(detailSeller && detailSeller.locked === 'limit'){
      btn.disabled = true;
      btn.textContent = T('detail.phoneLimit');
      btn.onclick = null;
    } else if(it.seed){
      btn.disabled = true;
      btn.textContent = T('detail.demoAd');
      btn.onclick = null;
    } else if(detailSeller){
      btn.disabled = true;
      btn.textContent = T('detail.sellerNoPhone');
      btn.onclick = null;
    } else {
      btn.disabled = true;
      btn.textContent = T('detail.noContact');
      btn.onclick = null;
    }
    const rb = document.getElementById('reportBtn');
    if(rb){ rb.style.display = (it.seed || detailFeat) ? 'none' : 'inline-block'; rb.onclick = reportListing; }

    /* featured box intentionally not shown on the listing page */

    const sim = userListings.filter(x => x.id !== it.id && x.type === it.type && !x.sold)
      .sort((a,b)=> (it.type==='plate' ? (b.code===it.code) - (a.code===it.code) : 0))
      .slice(0, 6);
    const simWrap = document.getElementById('similarWrap');
    simWrap.style.display = sim.length ? 'block' : 'none';
    document.getElementById('similarGrid').innerHTML = sim.map(safeCard).join('');
  }

  const REPORT_REASONS = [['scam','Scam or fraud','احتيال أو نصب'],['fake','Fake or misleading ad','إعلان وهمي أو مضلل'],['price','Wrong price or details','سعر أو بيانات غير صحيحة'],['sold','Already sold','تم بيعه'],['offensive','Offensive or inappropriate content','محتوى مسيء أو غير لائق'],['other','Other','سبب آخر']];
  async function reportListing(){
    if(!detailItem || !sb) return;
    if(!currentUser){ openAuth('login', null, 'login.reportNeeded'); return; }
    const rb = document.getElementById('reportBtn');
    let box = document.getElementById('reportBox');
    if(box){ box.style.display = box.style.display === 'none' ? 'flex' : 'none'; return; }
    box = document.createElement('div'); box.id = 'reportBox'; box.className = 'report-box';
    const sel = document.createElement('select'); sel.id = 'reportReason'; sel.setAttribute('aria-label', translations['report.reason'][currentLang]);
    REPORT_REASONS.forEach(r => { const o = document.createElement('option'); o.value = r[0]; o.textContent = currentLang === 'ar' ? r[2] : r[1]; sel.appendChild(o); });
    const send = document.createElement('button'); send.type = 'button'; send.className = 'rep-btn'; send.textContent = translations['report.send'][currentLang];
    const msg = document.createElement('span'); msg.className = 'rep-msg';
    send.onclick = async () => {
      send.disabled = true;
      const {error} = await sb.rpc('xp_report_listing', {lid: detailItem.id, p_reason: sel.value});
      if(error){ send.disabled = false; msg.textContent = translations['auth.genericErr'][currentLang]; }
      else { box.textContent = translations['report.done'][currentLang]; if(rb) rb.style.display = 'none'; }
    };
    box.append(sel, send, msg);
    rb.insertAdjacentElement('afterend', box);
  }

  function inApp(){ return !!(window.SouqApp && window.SouqApp.native); }
  function featPriceLabel(p){
    if(inApp()) return (window.SouqApp.prices && window.SouqApp.prices[p]) || '';
    return FEATURED_PRICES[p] + ' ' + translations['pkg.jod'][currentLang];
  }
  /* In the app a featured ad is bought through the App Store / Google Play only (store rules): no codes. */
  async function storeBuy(lid, plan, retried){
    const NP = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.NativePurchases;
    if(!NP || !sb) throw new Error('NO_STORE');
    const a = await sb.functions.invoke('iap-intent', {body:{listing_id:lid, plan:plan}});
    if(a.error || !a.data || !a.data.token) throw new Error('INTENT');
    const tx = await NP.purchaseProduct({productIdentifier:a.data.product, productType:'inapp', appAccountToken:a.data.token, isConsumable:true, quantity:1});
    const job = {intent:a.data.token, transaction_id:String(tx.transactionId)};
    try{ localStorage.setItem('souq_iap_pending', JSON.stringify(job)); }catch(e){}
    const res = await storeVerify(job);
    // The store handed back an older, unfinished purchase (it belongs to another ad and is now settled).
    // This ad is not featured yet, so run one fresh purchase instead of reporting success.
    if(res && res.replay){
      if(retried) throw new Error('REPLAY');
      return storeBuy(lid, plan, true);
    }
  }
  // Tell the store a purchase is settled on our side, so the same product can be bought again (iOS only).
  // Returns a short status string (shown to the server log on the next call, so a failure can be diagnosed).
  async function storeFinish(txId){
    const C = window.Capacitor, NP = C && C.Plugins && C.Plugins.NativePurchases;
    if(!NP || !C.getPlatform || C.getPlatform() !== 'ios') return 'skip';
    const id = String(txId); let out = [];
    // Run both: acknowledgePurchase finishes the StoreKit 2 transaction on iOS; finishTransaction is kept as well.
    for(const [name, args] of [['acknowledgePurchase', {purchaseToken:id}], ['finishTransaction', {transactionId:id}]]){
      if(typeof NP[name] !== 'function'){ out.push(name + ':missing'); continue; }
      try{ await NP[name](args); out.push(name + ':ok'); }
      catch(e){ out.push(name + ':' + String((e && (e.message || e.code)) || e).slice(0, 80)); }
    }
    return out.join(',');
  }
  let lastFinish = '';
  async function storeVerify(job){
    const v = await sb.functions.invoke('iap-verify', {body: lastFinish ? Object.assign({diag:lastFinish}, job) : job});
    if(v.error || !v.data || !v.data.ok) throw new Error('VERIFY');
    try{ localStorage.removeItem('souq_iap_pending'); }catch(e){}
    lastFinish = await storeFinish(job.transaction_id);
    return v.data;
  }
  // A purchase that was paid but not confirmed to our server (network dropped) is retried at the next start.
  async function retryPendingPurchase(){
    if(!inApp() || !sb) return;
    let job = null; try{ job = JSON.parse(localStorage.getItem('souq_iap_pending') || 'null'); }catch(e){}
    if(job) try{ await storeVerify(job); }catch(e){}
  }
  function featOpts(minRank, name){
    const T = k => translations[k][currentLang];
    const plans = ['2w','1m'].filter(p => PLAN_RANK[p] > minRank);
    return plans.map((p,i)=> '<label class="feat-opt' + (i===0?' sel':'') + '"><input type="radio" name="' + name + '" value="' + p + '"' + (i===0?' checked':'') + ' onchange="document.querySelectorAll(\'.feat-opt\').forEach(l=>l.classList.toggle(\'sel\', l.querySelector(\'input\').checked))"><span class="feat-name">' + T('feat.' + p) + '</span><span class="feat-price">' + featPriceLabel(p) + '</span></label>').join('');
  }
  function renderFeatureBox(){
    const box = document.getElementById('featureBox'); if(!box) return;
    if(!detailFeat){ box.style.display = 'none'; return; }
    const T = k => translations[k][currentLang];
    const f = detailFeat;
    const active = f.featured_status === 'active' && (!f.featured_until || new Date(f.featured_until) > new Date());
    if(!active && f.featured_status !== 'pending'){ box.style.display = 'none'; return; }   // no "make your ad featured" box on non-featured ads
    const pendingPlan = (!active && f.featured_status === 'pending') ? f.featured_plan : (active ? f.featured_request : null);
    let h = '';
    if(active){
      h += '<h3>★ ' + T('feat.activeNow') + '</h3><p>' + (f.featured_until ? T('feat.until') + ' ' + new Date(f.featured_until).toLocaleDateString('en-GB') : T('feat.forever')) + '</p>';
    } else h += '<h3>' + T('feat.boxTitle') + '</h3><p>' + T('feat.boxDesc') + '</p>';
    if(pendingPlan){
      h += '<p class="feat-note"><b>' + T('feat.' + pendingPlan) + ' - ' + FEATURED_PRICES[pendingPlan] + ' ' + T('pkg.jod') + '</b><br>' + T('feat.reqSent') + '</p>' +
           '<a href="#" class="btn btn-ghost" onclick="openInfo(\'contact\', event)">' + T('feat.payBtn') + '</a>';
    } else {
      const rank = active ? (PLAN_RANK[f.featured_plan] || 0) : 0;
      const opts = featOpts(rank, 'featReq');
      if(opts){
        h += (active ? '<h4>' + T('feat.upTitle') + '</h4>' : '<h4>' + T('feat.pricesTitle') + '</h4>') + opts +
             (inApp() ? '' : '<div class="feat-promo"><label>' + T('feat.promoLabel') + '</label><input type="text" id="featReqCode" autocomplete="off" dir="ltr" placeholder="CODE"></div>') + '<button type="button" class="btn btn-gold" onclick="requestFeatured()">' + T(active ? 'feat.upBtn' : 'feat.reqBtn') + '</button><p id="featReqMsg" class="feat-note"></p>';
      }
    }
    box.innerHTML = h; box.style.display = 'block';
  }
  async function requestFeatured(){
    const r = document.querySelector('input[name=featReq]:checked'); if(!r || !detailItem) return;
    const msg = document.getElementById('featReqMsg');
    if(inApp()){
      if(msg) msg.textContent = translations['feat.buying'][currentLang];
      try{ await storeBuy(detailItem.id, r.value); location.reload(); }
      catch(e){ console.warn(e); if(msg) msg.textContent = translations['feat.buyFail'][currentLang]; }
      return;
    }
    const code = ((document.getElementById('featReqCode')||{}).value || '').trim();
    if(!code){ if(msg) msg.textContent = translations['feat.codeNeeded'][currentLang]; return; }
    const {data, error} = await sb.rpc('xp_request_featured', {lid: detailItem.id, plan: r.value, p_promo: code});
    if(error){ console.warn(error); if(msg) msg.textContent = translations['feat.reqErr'][currentLang]; return; }
    if(data !== true){ if(msg) msg.textContent = translations['feat.promoBad'][currentLang]; return; }
    location.reload();
  }

  /* Optional "make it featured" step shown right after an ad is published (website: activation code; app: store purchase). */
  function featureOfferHtml(id, name){
    const T = k => translations[k][currentLang];
    return '<div class="feat-offer" data-id="' + id + '"><h4>★ ' + T('feat.offerTitle') + '</h4><p class="feat-note">' + T('feat.offerDesc') + '</p>' + featOpts(0, name) +
      (inApp() ? '' : '<div class="feat-promo"><label>' + T('feat.promoLabel') + '</label><input type="text" class="promo-in" autocomplete="off" dir="ltr" placeholder="CODE"></div>') +
      '<button type="button" class="btn btn-gold" onclick="featureOfferGo(\'' + id + '\', \'' + name + '\')">' + T('feat.reqBtn') + '</button> ' +
      '<button type="button" class="btn btn-ghost" onclick="this.closest(\'.feat-offer\').style.display=\'none\'">' + T('feat.skip') + '</button><p class="feat-note feat-offer-msg"></p></div>';
  }
  async function featureOfferGo(id, name){
    const T = k => translations[k][currentLang];
    const box = document.querySelector('.feat-offer[data-id="' + id + '"]'); if(!box) return;
    const r = box.querySelector('input[name="' + name + '"]:checked'), msg = box.querySelector('.feat-offer-msg'); if(!r) return;
    if(inApp()){
      msg.textContent = T('feat.buying');
      try{ await storeBuy(id, r.value); box.innerHTML = '<h4>★ ' + T('feat.activeNow') + '</h4>'; }
      catch(e){ console.warn(e); msg.textContent = T('feat.buyFail'); }
      return;
    }
    const code = (box.querySelector('.promo-in').value || '').trim();
    if(!code){ msg.textContent = T('feat.codeNeeded'); return; }
    const {data, error} = await sb.rpc('xp_request_featured', {lid:id, plan:r.value, p_promo:code});
    if(error){ console.warn(error); msg.textContent = T('feat.reqErr'); return; }
    if(data !== true){ msg.textContent = T('feat.promoBad'); return; }
    box.innerHTML = '<h4>★ ' + T('feat.promoOk') + '</h4>';
  }

  /* ===== the seller's own page (opens in a new tab) ===== */
  function sellerUrl(id){ return 'seller.html?id=' + encodeURIComponent(id) + (currentLang === 'ar' ? '&lang=ar' : ''); }
  function openSellerPage(e){
    if(e && e.preventDefault) e.preventDefault();
    if(detailSeller && detailSeller.sellerId) window.open(sellerUrl(detailSeller.sellerId), '_blank', 'noopener');
    return false;
  }
  async function initSellerPage(){
    const root = document.getElementById('sellerPage'); if(!root) return;
    const sid = new URLSearchParams(window.location.search).get('id') || '';
    sellerPage = {state:'loading', info:null, items:[]};
    if(sb && /^[0-9a-f-]{36}$/i.test(sid)){
      try{
        const [i, l] = await Promise.all([sb.rpc('xp_seller_info', {sid}), sb.rpc('xp_seller_listings', {sid})]);
        if(i.error) throw i.error; if(l.error) throw l.error;
        const info = Array.isArray(i.data) ? i.data[0] : i.data;
        if(info){ sellerPage = {state:'ok', info, items:(l.data || []).map(rowToItem)}; } else sellerPage.state = 'missing';
      }catch(err){ console.warn(err); sellerPage.state = 'error'; }
    } else sellerPage.state = 'missing';
    window.onLangChange = renderSellerPage;
    renderSellerPage();
  }
  let sellerPage = {state:'loading', info:null, items:[]};
  let sellerShowSold = false;
  function renderSellerPage(){
    const T = k => translations[k][currentLang];
    const msg = document.getElementById('sellerMsg'), body = document.getElementById('sellerBody');
    if(!msg || !body) return;
    if(sellerPage.state !== 'ok'){
      body.style.display = 'none'; msg.style.display = 'block';
      msg.textContent = T(sellerPage.state === 'loading' ? 'detail.loading' : (sellerPage.state === 'error' ? 'auth.genericErr' : 'seller.missing'));
      return;
    }
    const inf = sellerPage.info, name = ((inf.first_name || '') + ' ' + (inf.last_name || '')).trim();
    msg.style.display = 'none'; body.style.display = 'block';
    document.title = name + ' | Souq Al Arqam'; window.__dynTitle = true;
    document.getElementById('sellerCrumb').textContent = name;
    document.getElementById('spAvatar').textContent = (name.charAt(0) || '?').toUpperCase();
    const badge = inf.dealer || inf.verified
      ? ' <span class="vbadge ' + (inf.dealer ? 'vb-green' : 'vb-blue') + '" title="' + escapeHtml(T(inf.dealer ? 'badge.dealer' : 'badge.verified')) + '"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' : '';
    document.getElementById('spName').innerHTML = escapeHtml(name) + badge;
    const since = inf.created_at ? T('seller.since') + ' ' + new Date(inf.created_at).toLocaleDateString('en-GB') : '';
    document.getElementById('spSub').textContent = (inf.dealer ? T('badge.dealer') + ' · ' : (inf.verified ? T('badge.verified') + ' · ' : '')) + since;
    const act = document.getElementById('spActions');
    ['spWa','spCall'].forEach(id => { const b = document.getElementById(id); b.style.display = inf.anchor_id ? '' : 'none'; b.onclick = () => showContactForItem(inf.anchor_id); });
    document.getElementById('spShare').onclick = async () => {
      const url = location.href;
      try{ if(navigator.share){ await navigator.share({title: document.title, url}); return; } await navigator.clipboard.writeText(url); const sp = document.getElementById('spShare'); sp.classList.add('done'); setTimeout(()=>sp.classList.remove('done'), 1500); }catch(e){}
    };
    const sec = (type, key) => {
      const list = sortFeatured(sellerPage.items.filter(i => i.type === type && (sellerShowSold || !i.sold)));
      return list.length ? '<h2 class="seller-sec">' + T(key) + ' (' + list.length + ')</h2><div class="listings-grid">' + list.map(safeCard).join('') + '</div>' : '';
    };
    const soldAny = sellerPage.items.some(i => i.sold);
    const html = sec('plate', 'seller.platesTitle') + sec('number', 'seller.numbersTitle');
    document.getElementById('spSections').innerHTML = (soldAny ? '<label class="sold-toggle"><input type="checkbox" id="spShowSold"' + (sellerShowSold ? ' checked' : '') + '> <span>' + T('sold.show') + '</span></label>' : '') + (html || '<p class="seller-none">' + T('seller.none') + '</p>');
    const sc2 = document.getElementById('spShowSold'); if(sc2) sc2.onchange = function(){ sellerShowSold = this.checked; renderSellerPage(); };
  }

  function wireShare(){
    const b = document.getElementById('shareBtn'); if(!b) return;
    b.onclick = async function(){
      const url = location.href, title = document.title;
      try{
        if(navigator.share){ await navigator.share({ title, text: title, url }); return; }
        await navigator.clipboard.writeText(url);
        const old = b.textContent; b.textContent = translations['share.copied'][currentLang];
        setTimeout(()=>{ b.textContent = translations['share.btn'][currentLang]; }, 1800);
      }catch(err){ /* cancelled */ }
    };
  }

  /* ============ contact popup (safety notice + WhatsApp + call) ============ */
  function openContact(item, seller){
    const label = itemLabel(item);
    const num = '+' + toWhatsAppNumber(seller.phone);
    const text = translations['detail.waMessage'][currentLang].replace('{x}', '\u2066' + label + '\u2069');
    document.getElementById('contactWa').href = 'https://wa.me/' + toWhatsAppNumber(seller.phone) + '?text=' + encodeURIComponent(text);
    const call = document.getElementById('contactCall');
    call.href = 'tel:' + num;
    document.getElementById('contactCallNum').textContent = num;
    document.getElementById('contactOverlay').classList.add('open');
  }
  function closeContact(){ document.getElementById('contactOverlay').classList.remove('open'); }

  async function showContactForItem(id){
    if(detailItem && detailItem.id === id && detailSeller){ openContact(detailItem, detailSeller); return; }
    if(!sb) return;
    try{
      const {data, error} = await sb.rpc('xp_listing_detail', {lid:id});
      if(error) throw error;
      const r = Array.isArray(data) ? data[0] : data;
      if(r && r.phone) openContact(rowToItem(r), {phone:r.phone});
      else if(r && r.phone_locked === 'login') openAuth('login', null, 'login.contactNeeded');
      else if(r && r.phone_locked === 'limit') saToast(translations['detail.phoneLimit'][currentLang]);
      else if(r) saToast(translations['detail.sellerNoPhone'][currentLang]);
    }catch(err){ console.warn(err); saToast(translations['auth.genericErr'][currentLang]); }
  }
  function saToast(msg){
    let t = document.getElementById('saToast');
    if(!t){ t = document.createElement('div'); t.id = 'saToast'; t.className = 'sa-toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(saToast._t); saToast._t = setTimeout(function(){ t.classList.remove('show'); }, 3600);
  }
  document.addEventListener('click', function(e){
    const fb = e.target.closest && e.target.closest('.fav-btn');
    if(fb){ e.preventDefault(); e.stopPropagation(); toggleFav(fb.getAttribute('data-fav')); return; }
    const chip = e.target.closest && e.target.closest('.card-phone');
    if(chip){ e.preventDefault(); e.stopPropagation(); showContactForItem(chip.getAttribute('data-contact')); }
  }, true);
  document.addEventListener('keydown', function(e){
    if((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('fav-btn')){ e.preventDefault(); toggleFav(e.target.getAttribute('data-fav')); }
    if((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('card-phone')){
      e.preventDefault(); showContactForItem(e.target.getAttribute('data-contact'));
    }
    if(e.key === 'Escape'){ const o=document.getElementById('contactOverlay'); if(o) o.classList.remove('open'); }
  });

  /* ============ user menu + dashboard ============ */
  function toggleUserMenu(e){ if(e){ e.preventDefault(); e.stopPropagation(); } const d=document.getElementById('userDropdown'); if(d) d.classList.toggle('open'); }
  function closeUserMenu(){ const d=document.getElementById('userDropdown'); if(d) d.classList.remove('open'); }
  document.addEventListener('click', function(e){ if(!e.target.closest || !e.target.closest('#userMenu')) closeUserMenu(); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeUserMenu(); });

  const DASH_TABS = ['profile','membership','plates','numbers','favorites','package'];
  let dashTab = 'profile', dashProfile = null;

  function goDash(tab, e){
    if(e) e.preventDefault();
    closeUserMenu();
    if(document.getElementById('dashRoot')){ showDashTab(tab); return; }
    window.location.href = 'dashboard.html?tab=' + tab + (currentLang === 'ar' ? '&lang=ar' : '');
  }
  async function initDashboard(){
    const t = new URLSearchParams(window.location.search).get('tab');
    dashTab = DASH_TABS.includes(t) ? t : 'profile';
    dashProfile = null;
    renderDashboard();
  }
  function showDashTab(tab){
    dashTab = tab;
    try{ history.replaceState(null, '', 'dashboard.html?tab=' + tab + (currentLang === 'ar' ? '&lang=ar' : '')); }catch(e){}
    renderDashboard();
  }

  async function fetchMyProfile(){
    if(dashProfile || !sb || !currentUser) return dashProfile;
    try{
      const {data, error} = await sb.from('xp_profiles').select('username,first_name,last_name,phone,created_at').eq('id', currentUser.id).single();
      if(error) throw error;
      dashProfile = data;
    }catch(err){ console.warn(err); }
    return dashProfile;
  }
  async function fetchMyListings(type){
    if(!sb || !currentUser) return [];
    const build = cols => { const q = sb.from('xp_listings').select(cols).eq('user_id', currentUser.id).order('created_at', {ascending:false}); return type ? q.eq('type', type) : q; };
    let {data, error} = await build('id,type,code,number,value,price,created_at,featured_plan,featured_status,featured_until,featured_request,hidden,sold,pkg_id,pkg_price');
    if(error) ({data, error} = await build('id,type,code,number,value,price,created_at,featured_plan,featured_status,featured_until,featured_request,hidden,sold'));
    if(error) ({data, error} = await build('id,type,code,number,value,price,created_at,featured_plan,featured_status,featured_until,featured_request,hidden'));
    if(error) ({data, error} = await build('id,type,code,number,value,price,created_at,featured_plan,featured_status,featured_until,featured_request'));
    if(error) ({data, error} = await build('id,type,code,number,value,price,created_at,featured_plan,featured_status,featured_until'));
    if(error) ({data, error} = await build('id,type,code,number,value,price,created_at'));   // featured columns not installed yet
    if(error){ console.warn(error); return []; }
    return data.map(r => { const it = rowToItem(r); it.featured = r.featured_status === 'active' && (!r.featured_until || new Date(r.featured_until) > new Date()); it.featuredPlan = r.featured_plan||null; it.featuredUntil = r.featured_until||null; it.featuredRequest = r.featured_request||null; it.hidden = !!r.hidden; it.sold = !!r.sold; return it; });
  }

  function dashMsg(id, key, ok){
    const el = document.getElementById(id); if(!el) return;
    if(!key){ el.style.display = 'none'; return; }
    el.setAttribute('data-i18n', key);
    el.textContent = translations[key][currentLang];
    el.className = 'dash-msg ' + (ok ? 'ok' : 'err');
    el.style.display = 'block';
  }

  let dashRenderSeq = 0;
  async function renderDashboard(){
    const nav = document.getElementById('dashNav'), panel = document.getElementById('dashPanel');
    if(!nav || !panel) return;
    const T = k => translations[k][currentLang];
    const seq = ++dashRenderSeq;

    if(!currentUser){
      nav.style.display = 'none';
      panel.innerHTML = '<div class="dash-card dash-center"><p>' + T('dash.loginNeeded') + '</p>' +
        '<button class="btn btn-gold" type="button" onclick="openAuth(\'login\', event, true)">' + T('nav.login') + '</button></div>';
      return;
    }
    nav.style.display = '';
    const names = {profile:'dash.profile', membership:'dash.membership', plates:'dash.plates', numbers:'dash.numbers', favorites:'dash.favorites', package:'dash.package'};
    nav.innerHTML = DASH_TABS.map(k => '<button type="button" class="dash-tab' + (k === dashTab ? ' active' : '') + '" onclick="showDashTab(\'' + k + '\')">' + T(names[k]) + '</button>').join('') +
      '<button type="button" class="dash-tab dash-logout" onclick="logout(event)">' + T('nav.logout') + '</button>';

    let html = '';
    if(dashTab === 'profile') html = await dashProfileHtml();
    else if(dashTab === 'membership') html = await dashMembershipHtml();
    else if(dashTab === 'plates' || dashTab === 'numbers') html = await dashListingsHtml(dashTab === 'plates' ? 'plate' : 'number');
    else if(dashTab === 'favorites') html = await dashFavoritesHtml();
    else html = await dashPackageHtml();
    if(seq !== dashRenderSeq) return;      // a newer render superseded this one
    const prof = await fetchMyProfile();
    if(seq !== dashRenderSeq) return;
    const noPhone = prof && !String(prof.phone || '').trim();
    panel.innerHTML = (noPhone ? '<div class="dash-warn" role="alert"><div><b>' + T('dash.noPhoneTitle') + '</b><p>' + T('dash.noPhoneBody') + '</p></div><a class="btn btn-gold" href="mailto:support@souqalarqam.com">' + T('dash.noPhoneBtn') + '</a></div>' : '') + html;
  }

  async function dashProfileHtml(){
    const T = k => translations[k][currentLang];
    const p = await fetchMyProfile();
    if(!p) return '<div class="dash-card">' + T('auth.genericErr') + '</div>';
    const e = escapeHtml;
    const realEmail = (currentUser && currentUser.email) || '';
    return '<div class="dash-card"><h2>' + T('dash.profile') + '</h2>' +
      '<form onsubmit="return submitProfile(event)" novalidate>' +
        (realEmail ? '<div class="field"><label>' + T('modal.email') + '</label><input type="text" value="' + e(realEmail) + '" readonly class="ro" dir="ltr"></div>' : '') +
        '<div class="field"><label>' + T('modal.phone') + '</label><input type="text" value="' + e(p.phone) + '" readonly class="ro" dir="ltr"><div class="hint">' + T('dash.phoneLocked') + '</div></div>' +
        '<div class="field-row">' +
          '<div class="field"><label for="pfFirst">' + T('modal.first') + '</label><input id="pfFirst" type="text" value="' + e(p.first_name) + '"></div>' +
          '<div class="field"><label for="pfLast">' + T('modal.last') + '</label><input id="pfLast" type="text" value="' + e(p.last_name) + '"></div>' +
        '</div>' +
        '<div class="dash-msg" id="profileMsg" style="display:none;"></div>' +
        '<button class="btn btn-gold" type="submit">' + T('dash.save') + '</button>' +
      '</form></div>' +
      '<div class="dash-card"><h2>' + T('dash.changePassword') + '</h2>' +
      '<form onsubmit="return submitPassword(event)" novalidate autocomplete="off">' +
        '<div class="field"><label for="pwCurrent">' + T('dash.currentPassword') + '</label><input id="pwCurrent" type="password" autocomplete="current-password"></div>' +
        '<div class="field-row">' +
          '<div class="field"><label for="pwNew">' + T('dash.newPassword') + '</label><input id="pwNew" type="password" autocomplete="new-password"></div>' +
          '<div class="field"><label for="pwConfirm">' + T('dash.confirmPassword') + '</label><input id="pwConfirm" type="password" autocomplete="new-password"></div>' +
        '</div>' +
        '<div class="dash-msg" id="passwordMsg" style="display:none;"></div>' +
        '<button class="btn btn-gold" type="submit">' + T('dash.updatePassword') + '</button>' +
      '</form></div>' +
      '<div class="dash-card dash-danger"><h2>' + T('dash.deleteAccount') + '</h2><p class="hint">' + T('dash.deleteWarn') + '</p>' +
      '<form onsubmit="return submitDeleteAccount(event)" novalidate autocomplete="off">' +
        '<div class="field"><label for="delPw">' + T('dash.deleteConfirmLabel') + '</label><input id="delPw" type="text" autocomplete="off" autocapitalize="off" spellcheck="false"></div>' +
        '<div class="dash-msg" id="deleteMsg" style="display:none;"></div>' +
        '<button class="btn btn-danger" id="delBtn" type="submit">' + T('dash.deleteBtn') + '</button>' +
      '</form></div>';
  }

  async function submitDeleteAccount(e){
    e.preventDefault();
    const btn = document.getElementById('delBtn'), word = document.getElementById('delPw').value.trim().toLowerCase();
    if(!sb || !currentUser) return false;
    /* typed confirmation (the password check cannot be used here: Supabase's captcha protection rejects a password sign-in without a captcha token) */
    if(word !== 'delete' && word !== 'حذف'){ dashMsg('deleteMsg','dash.deleteBad',false); return false; }
    if(!btn.dataset.armed){          // first press arms the button, the second one deletes
      btn.dataset.armed = '1'; btn.textContent = translations['dash.deleteArm'][currentLang]; dashMsg('deleteMsg', null);
      setTimeout(()=>{ if(btn.isConnected){ delete btn.dataset.armed; btn.textContent = translations['dash.deleteBtn'][currentLang]; } }, 5000);
      return false;
    }
    btn.disabled = true;
    try{
      const chk = await sb.auth.getSession();   // the logged-in session proves who the owner is; the server checks the token again
      if(chk.error || !chk.data || !chk.data.session){ dashMsg('deleteMsg','auth.genericErr',false); return false; }
      const r = await fetch(SUPABASE_URL + '/functions/v1/delete-account', { method:'POST', headers:{ 'Content-Type':'application/json', 'apikey': SUPABASE_KEY, 'Authorization':'Bearer ' + chk.data.session.access_token }, body:'{}' });
      const j = await r.json().catch(()=>({}));
      if(!r.ok){ dashMsg('deleteMsg', j.error === 'admin' ? 'dash.deleteAdmin' : 'auth.genericErr', false); return false; }
      try{ await sb.auth.signOut(); }catch(err){}
      currentUser = null; location.href = './' + (currentLang === 'ar' ? '?lang=ar' : '');
    }catch(err){ dashMsg('deleteMsg','auth.genericErr',false); }
    finally{ btn.disabled = false; delete btn.dataset.armed; if(btn.isConnected) btn.textContent = translations['dash.deleteBtn'][currentLang]; }
    return false;
  }

  async function submitProfile(e){
    e.preventDefault();
    const first = document.getElementById('pfFirst').value.trim(), last = document.getElementById('pfLast').value.trim();
    if(first.length < 2 || last.length < 2){ dashMsg('profileMsg','modal.nameErr',false); return false; }
    if(!sb) { dashMsg('profileMsg','auth.offline',false); return false; }
    try{
      const {error} = await sb.rpc('xp_update_profile', {f:first, l:last});
      if(error) throw error;
      await sb.auth.updateUser({data:{first_name:first, last_name:last}});
      if(dashProfile){ dashProfile.first_name = first; dashProfile.last_name = last; }
      dashMsg('profileMsg','dash.saved',true);
    }catch(err){ console.warn(err); dashMsg('profileMsg','auth.genericErr',false); }
    return false;
  }

  async function submitPassword(e){
    e.preventDefault();
    const cur = document.getElementById('pwCurrent').value, nw = document.getElementById('pwNew').value, cf = document.getElementById('pwConfirm').value;
    if(!cur){ dashMsg('passwordMsg','dash.currentRequired',false); return false; }
    if(nw.length < 6){ dashMsg('passwordMsg','modal.passwordErr',false); return false; }
    if(nw !== cf){ dashMsg('passwordMsg','dash.passwordMismatch',false); return false; }
    if(!sb) { dashMsg('passwordMsg','auth.offline',false); return false; }
    try{
      const re = await sb.auth.signInWithPassword({email: currentUser.email, password: cur});
      if(re.error){ dashMsg('passwordMsg','dash.currentWrong',false); return false; }
      const {error} = await sb.auth.updateUser({password: nw});
      if(error) throw error;
      ['pwCurrent','pwNew','pwConfirm'].forEach(id=>{ document.getElementById(id).value=''; });
      dashMsg('passwordMsg','dash.passwordUpdated',true);
    }catch(err){ console.warn(err); dashMsg('passwordMsg','auth.genericErr',false); }
    return false;
  }

  async function dashMembershipHtml(){
    const T = k => translations[k][currentLang];
    const p = await fetchMyProfile();
    const all = await fetchMyListings(null);
    const nPlates = all.filter(i=>i.type==='plate').length, nNums = all.filter(i=>i.type==='number').length;
    const since = p && p.created_at ? new Date(p.created_at).toLocaleDateString('en-GB') : '-';
    const row = (k, v) => '<div class="dash-row"><span>' + T(k) + '</span><b>' + v + '</b></div>';
    return '<div class="dash-card"><h2>' + T('dash.membership') + '</h2>' +
      row('dash.name', escapeHtml(displayName(currentUser, p))) +
      row('dash.memberSince', since) +
      row('dash.membershipType', T('dash.free')) +
      row('dash.status', '<span class="pill ok">' + T('dash.active') + '</span>') +
      row('dash.platesCount', nPlates) +
      row('dash.numbersCount', nNums) +
      '</div>';
  }

  async function dashPackageHtml(){
    const T = k => translations[k][currentLang];
    const all = await fetchMyListings(null);
    return '<div class="dash-card"><h2>' + T('dash.package') + '</h2>' +
      '<div class="dash-row"><span>' + T('dash.currentPackage') + '</span><b>' + T('dash.free') + '</b></div>' +
      '<div class="dash-row"><span>' + T('dash.activeListings') + '</span><b>' + all.length + '</b></div>' +
      '<div class="dash-actions">' +
      '<a class="btn btn-gold" href="packages.html" onclick="navTo(\'packages.html\', event)">' + T('dash.upgradeLink') + '</a></div></div>';
  }

  async function dashListingsHtml(type){
    const T = k => translations[k][currentLang];
    const items = await fetchMyListings(type);
    const priceLabel = currentLang === 'ar' ? 'دينار' : 'JOD';
    const head = '<div class="dash-head"><h2>' + T(type === 'plate' ? 'dash.plates' : 'dash.numbers') + '</h2>' +
      '<button class="btn btn-gold" type="button" onclick="openUpload(\'' + type + '\', event)">' + T(type === 'plate' ? 'page.uploadCta.plate' : 'page.uploadCta.number') + '</button></div>';
    if(!items.length) return '<div class="dash-card">' + head + '<p class="dash-note">' + T(type === 'plate' ? 'dash.noPlates' : 'dash.noNumbers') + '</p></div>';
    return '<div class="dash-card">' + head + '<div class="my-grid">' + items.map(it => {
      const vis = it.type === 'plate' ? plateHtml(it.code, it.number, false) : numBoxHtml(it.value);
      const date = it.created ? new Date(it.created).toLocaleDateString('en-GB') : '';
      return '<div class="my-item' + (it.featured ? ' is-featured' : '') + (it.sold ? ' is-sold' : '') + '">' + (it.featured ? '<span class="feat-star" title="' + T('feat.badge') + '">\u2605</span>' : '') + favBtnHtml(it.id) + '<div class="card-visual">' + vis + (it.sold ? '<span class="sold-corner"><span class="sold-ribbon">' + T('sold.label') + '</span></span>' : '') + '</div>' +
        '<div class="price">' + priceText(it) + '</div><div class="meta">' + date + '</div>' +
        (it.hidden ? '<p class="feat-note" style="color:var(--danger)">' + T('dash.hiddenNote') + '</p>' : '') +
        '<div class="my-edit" id="me-' + escapeHtml(it.id) + '"><label>' + T('sold.price') + '<input type="text" inputmode="decimal" dir="ltr" class="me-price" value="' + escapeHtml(it.price) + '" placeholder="' + T('sold.pricePh') + '"></label>' +
        '<label>' + T('sold.status') + '<select class="me-sold"><option value="0"' + (it.sold ? '' : ' selected') + '>' + T('sold.available') + '</option><option value="1"' + (it.sold ? ' selected' : '') + '>' + T('sold.sold') + '</option></select></label>' +
        '<button type="button" class="btn btn-gold" onclick="saveMyListing(\'' + escapeHtml(it.id) + '\', this)">' + T('sold.save') + '</button></div>' +
        dashFeatHtml(it) +
        '<div class="my-actions"><a class="btn btn-ghost" href="' + listingHref(it) + '">' + T('dash.view') + '</a>' +
        '<button type="button" class="btn btn-ghost danger" data-del="' + escapeHtml(it.id) + '" onclick="deleteMyListing(this)">' + T('dash.delete') + '</button></div></div>';
    }).join('') + '</div></div>';
  }

  function dashFeatHtml(it){
    const T = k => translations[k][currentLang];
    const id = escapeHtml(it.id);
    const pend = it.featured ? it.featuredRequest : (it.featuredStatus === 'pending' ? it.featuredPlan : null);
    let h = '<div class="dash-feat" id="df-' + id + '">';
    if(pend){
      h += '<div class="meta">⏳ ' + T('feat.pending') + ': ' + T('feat.' + pend) + ' - ' + FEATURED_PRICES[pend] + ' ' + T('pkg.jod') + '</div>';
    } else {
      const rank = it.featured ? (PLAN_RANK[it.featuredPlan] || 0) : 0;
      if(rank < 3){
        h += '<button type="button" class="btn btn-ghost feat-open" onclick="dashFeatToggle(\'' + id + '\', ' + rank + ')">' + T(it.featured ? 'feat.upTitle' : 'feat.reqBtn') + (it.featured ? ' ↑' : ' ★') + '</button>' +
             '<div class="dash-feat-form" style="display:none;"></div>';
      }
    }
    return h + '</div>';
  }
  function dashFeatToggle(id, rank){
    const f = document.querySelector('#df-' + id + ' .dash-feat-form');
    if(!f) return;
    if(f.style.display === 'block'){ f.style.display = 'none'; return; }
    const T = k => translations[k][currentLang];
    f.innerHTML = featOpts(rank, 'featDash-' + id) +
      (inApp() ? '' : '<div class="feat-promo"><label>' + T('feat.promoLabel') + '</label><input type="text" class="promo-in" autocomplete="off" dir="ltr" placeholder="CODE"></div>') +
      '<button type="button" class="btn btn-gold" onclick="dashFeatSend(\'' + id + '\')">' + T(rank ? 'feat.upBtn' : 'feat.reqBtn') + '</button><p class="feat-note"></p>';
    f.style.display = 'block';
  }
  async function dashFeatSend(id){
    const f = document.querySelector('#df-' + id + ' .dash-feat-form');
    const r = f.querySelector('input:checked'); if(!r) return;
    if(inApp()){
      const note = f.querySelector('.feat-note'); note.textContent = translations['feat.buying'][currentLang];
      try{ await storeBuy(id, r.value); renderDashboard(); }
      catch(e){ console.warn(e); note.textContent = translations['feat.buyFail'][currentLang]; }
      return;
    }
    const code = (f.querySelector('.promo-in').value || '').trim();
    if(!code){ f.querySelector('.feat-note').textContent = translations['feat.codeNeeded'][currentLang]; return; }
    const {data, error} = await sb.rpc('xp_request_featured', {lid:id, plan:r.value, p_promo: code || null});
    if(error){ console.warn(error); f.querySelector('.feat-note').textContent = translations['feat.reqErr'][currentLang]; return; }
    if(code && data !== true){ f.querySelector('.feat-note').textContent = translations['feat.promoBad'][currentLang]; setTimeout(renderDashboard, 1800); return; }
    renderDashboard();
  }

  async function saveMyListing(id, btn){
    const T = k => translations[k][currentLang];
    const box = document.getElementById('me-' + id); if(!box || !sb) return;
    const AR='٠١٢٣٤٥٦٧٨٩';
    let pv = box.querySelector('.me-price').value.replace(/[٠-٩]/g, d => AR.indexOf(d)).replace(/[,\u066c\u060c\s]/g,'').replace(/\u066b/g,'.');
    const sold = box.querySelector('.me-sold').value === '1';
    if(pv !== '' && !/^\d+(\.\d+)?$/.test(pv)){ box.querySelector('.me-price').classList.add('field-invalid'); return; }
    box.querySelector('.me-price').classList.remove('field-invalid');
    btn.disabled = true;
    const {error} = await sb.rpc('xp_update_my_listing', {lid:id, p_price: pv === '' || +pv === 0 ? null : Number(pv), p_sold: sold});
    btn.disabled = false;
    if(error){ console.warn(error); btn.textContent = T('auth.genericErr'); return; }
    const it = userListings.find(x => x.id === id);
    if(it){ it.price = pv === '' || +pv === 0 ? '' : pv; it.sold = sold; }
    renderDashboard();
  }
  async function deleteMyListing(btn){
    const T = k => translations[k][currentLang];
    if(!btn.dataset.armed){          // first click arms the button, second click deletes
      btn.dataset.armed = '1'; btn.textContent = T('dash.confirmDelete');
      setTimeout(()=>{ if(btn.isConnected){ delete btn.dataset.armed; btn.textContent = T('dash.delete'); } }, 4000);
      return;
    }
    try{
      const {error} = await sb.from('xp_listings').delete().eq('id', btn.dataset.del);
      if(error) throw error;
      userListings = userListings.filter(i => i.id !== btn.dataset.del);
      renderDashboard();
    }catch(err){ console.warn(err); btn.textContent = T('auth.genericErr'); }
  }

  /* ============ wire up overlay click-to-close (guarded per page) ============ */
  document.addEventListener('DOMContentLoaded', function(){
    try{ retryPendingPurchase(); }catch(e){}
    buildCountries();
    const phoneEl = document.getElementById('regPhone'); if(phoneEl) phoneEl.addEventListener('input', () => { phoneEl.value = phoneEl.value.replace(/[^0-9 ]/g,''); });
    const codeEl = document.getElementById('otpCode'); if(codeEl) codeEl.addEventListener('input', () => { codeEl.value = codeEl.value.replace(/\D/g,'').slice(0,6); });
    ['registerOverlay','uploadOverlay','infoOverlay','contactOverlay'].forEach(id=>{
      const el = document.getElementById(id);
      if(el){
        el.addEventListener('click', function(e){
          if(e.target === el){
            if(id === 'registerOverlay') closeRegister();
            if(id === 'uploadOverlay') closeUpload();
            if(id === 'infoOverlay') closeInfo();
            if(id === 'contactOverlay') closeContact();
          }
        });
      }
    });


    /* plate digits use a condensed font; if it cannot load, CSS squeezes the fallback font instead */
    (function(){
      const mark = ()=>document.documentElement.classList.add('no-cond');
      if(document.fonts && document.fonts.load){
        document.fonts.load('700 1em "Barlow Condensed"').then(f=>{ if(!f || !f.length) mark(); }).catch(mark);
      } else mark();
    })();
    applyTranslations(currentLang);
    renderSearchPanel();
    refreshAuthUI();
    renderListings();
    authReady = initAuth();
    if(document.getElementById('dashRoot')) authReady.then(initDashboard);
    if(document.getElementById('listingDetail')) initListingPage();
    else if(document.getElementById('sellerPage')) initSellerPage();
    else loadRemoteListings().then(()=>{ renderListings(); renderHomeListings(); });
  });

document.addEventListener('DOMContentLoaded', function(){
  var p = (location.pathname.split('/').pop() || 'index.html'); if(p === '') p = 'index.html';
  document.querySelectorAll('.quickbar a').forEach(function(a){ if(a.getAttribute('data-qb') === p) a.classList.add('active'); });
});

/* privacy-friendly visitor counter: a random id kept in this browser, no personal data */
document.addEventListener('DOMContentLoaded', function(){
  try{
    if(!sb || /admin\.html$/.test(location.pathname)) return;
    let v = localStorage.getItem('xp_vid');
    if(!v){ const a = new Uint8Array(12); crypto.getRandomValues(a); v = Array.from(a, b => b.toString(16).padStart(2,'0')).join(''); localStorage.setItem('xp_vid', v); }
    sb.rpc('xp_track_visit', {p_vid: v}).then(function(){}, function(){});
  }catch(e){}
});

/* installable app: register the offline service worker (https only) */
if('serviceWorker' in navigator && location.protocol === 'https:'){ window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(()=>{}); }); }

async function sendContactMail(e){
  e.preventDefault();
  var f=document.getElementById('cuForm'), btn=f.querySelector('button[type=submit]'), st=document.getElementById('cuStatus');
  var L=(typeof currentLang!=='undefined'&&currentLang==='en')?'en':'ar';
  var M={ok:{ar:'تم الإرسال. سيتم التواصل معك بأسرع وقت.',en:'Sent. We will get back to you as soon as possible.'},
    bad:{ar:'تحقق من الاسم والبريد الإلكتروني والرسالة.',en:'Please check your name, email and message.'},
    rate:{ar:'أرسلت عدة رسائل مؤخراً. حاول لاحقاً.',en:'You sent several messages recently. Please try later.'},
    err:{ar:'تعذّر الإرسال. حاول مرة أخرى.',en:'Could not send. Please try again.'}};
  var show=function(k,good){st.textContent=M[k][L];st.className='cu-status '+(good?'ok':'bad');};
  btn.disabled=true;
  try{
    var r=await fetch('https://cjuxikvqdablznqhslpm.supabase.co/functions/v1/contact',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({name:document.getElementById('cuName').value,email:document.getElementById('cuEmail').value,message:document.getElementById('cuMsg').value,website:document.getElementById('cuWeb').value,lang:L})});
    if(r.ok){ show('ok',true); f.reset(); }
    else if(r.status===429) show('rate',false);
    else if(r.status===400) show('bad',false);
    else show('err',false);
  }catch(err){ show('err',false); }
  btn.disabled=false; return false;
}
