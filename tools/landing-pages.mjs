// Evergreen landing pages: one per mobile carrier and one per plate length.
// Their text stays the same whatever ads exist; the ads on them (grid + static link list) fill in by themselves.
// Used by tools/gen-landing.mjs (builds the pages and their translations) and tools/gen-listings.mjs (link lists, sitemap).
// Edit the copy here, then run: node tools/gen-landing.mjs

const DIGITS_AR = { 1: 'أحادية', 2: 'ثنائية', 3: 'ثلاثية', 4: 'رباعية', 5: 'خماسية' };
const DIGITS_EN = { 1: 'single-digit', 2: 'two-digit', 3: 'three-digit', 4: 'four-digit', 5: 'five-digit' };
const DIGITS_N_AR = { 1: 'خانة واحدة', 2: 'خانتين', 3: 'ثلاث خانات', 4: 'أربع خانات', 5: 'خمس خانات' };
const EXAMPLES = { 1: ['7', '1'], 2: ['77', '12'], 3: ['555', '123'], 4: ['8888', '1234'], 5: ['11111', '12345'] };

const carriers = [
  { key: 'zain', ar: 'زين', en: 'Zain', prefixes: ['079', '0722'], sample: '079 777 7777',
    pAr: 'أرقام زين تبدأ بالبادئة 079 أو 0722، وهي من أكثر الأرقام طلباً لمن يريد رقماً واحداً يحتفظ به سنوات للعمل أو للاستخدام الشخصي.',
    pEn: 'Zain numbers start with 079 or 0722, and are among the most sought-after for anyone who wants one number to keep for years, for business or personal use.' },
  { key: 'orange', ar: 'أورانج', en: 'Orange', prefixes: ['077'], sample: '077 555 5555',
    pAr: 'أرقام أورانج تبدأ بالبادئة 077. إن كانت خدمتك على أورانج، فالرقم المميز على الشبكة نفسها يوفّر عليك تغيير الشبكة.',
    pEn: 'Orange numbers start with 077. If you are already on Orange, a special number on the same network saves you from switching networks.' },
  { key: 'umniah', ar: 'أمنية', en: 'Umniah', prefixes: ['078'], sample: '078 888 8888',
    pAr: 'أرقام أمنية تبدأ بالبادئة 078. تجد هنا أرقام أمنية المميزة التي يعرضها أصحابها للبيع، من المكررة إلى السهلة الحفظ.',
    pEn: 'Umniah numbers start with 078. Here you find the special Umniah numbers their owners are selling, from repeating numbers to easy-to-remember ones.' },
];

const pages = [];

for (const c of carriers) {
  const pre = c.prefixes.join(' و'), preEn = c.prefixes.join(' and ');
  const others = carriers.filter((o) => o.key !== c.key);
  pages.push({
    slug: `numbers-${c.key}`, template: 'numbers.html', type: 'number', listTitle: `أرقام ${c.ar} المعروضة للبيع حالياً`,
    preset: { carrier: c.key }, match: { carrier: c.key },
    i18n: {
      title: { ar: `أرقام ${c.ar} مميزة للبيع في الأردن (${pre}) | سوق الأرقام`, en: `Special ${c.en} Numbers for Sale in Jordan (${preEn}) | Souq Al Arqam` },
      desc: { ar: `أرقام ${c.ar} مميزة للبيع في الأردن تبدأ بـ ${pre}: أرقام مكررة ومتسلسلة وسهلة الحفظ يعرضها أصحابها مباشرة. تصفّح الأرقام وتواصل مع البائع.`,
        en: `Special ${c.en} mobile numbers for sale in Jordan starting with ${preEn}: repeating, sequential and easy-to-remember numbers listed by their owners.` },
      crumb: { ar: `أرقام ${c.ar}`, en: `${c.en} numbers` },
      h1: { ar: `أرقام ${c.ar} مميزة للبيع`, en: `Special ${c.en} numbers for sale` },
      lead: { ar: `أرقام موبايل مميزة على شبكة ${c.ar} (${pre})، يعرضها أصحابها والتجار مباشرة.`, en: `Special mobile numbers on the ${c.en} network (${preEn}), listed directly by owners and dealers.` },
      t: { ar: `كيف تختار رقم ${c.ar} مميزاً`, en: `How to choose a special ${c.en} number` },
      p: { ar: `${c.pAr} الرقم المميز رقم يسهل حفظه: رقم تتكرر فيه الخانة نفسها مثل ${c.sample}، أو رقم متسلسل مثل 1234، أو رقم يُقرأ من الجهتين. هذه الصفحة تعرض أرقام ${c.ar} المعروضة للبيع على سوق الأرقام، وتتحدّث تلقائياً كلما أضاف البائعون أرقاماً جديدة.`,
        en: `${c.pEn} A special number is easy to remember: one digit repeated as in ${c.sample}, a sequence such as 1234, or a number that reads the same both ways. This page shows the ${c.en} numbers for sale on Souq Al Arqam and updates by itself whenever sellers add new ones.` },
      p2: { ar: `استخدم خيارات البحث لتحديد ما يحتويه الرقم أو ما يبدأ أو ينتهي به، أو حدّد السعر المناسب لك. تبحث عن شبكة أخرى؟ تصفّح ${others.map((o) => `<a href="numbers-${o.key}.html">أرقام ${o.ar} المميزة</a>`).join(' و')}، أو <a href="numbers.html">كل أرقام الموبايل</a>.`,
        en: `Use the search options to choose what the number contains, starts or ends with, or set your price range. Looking for another network? Browse ${others.map((o) => `<a href="numbers-${o.key}.html">special ${o.en} numbers</a>`).join(' and ')}, or <a href="numbers.html">all mobile numbers</a>.` },
      q1: { ar: `كيف أنقل رقم ${c.ar} إلى اسمي؟`, en: `How do I transfer a ${c.en} number to my name?` },
      a1: { ar: `يتم نقل ملكية الرقم لدى شركة ${c.ar} وفق إجراءاتها. تحقّق من الإجراءات والرسوم مع ${c.ar} مباشرة، واتفق مع البائع على إتمام النقل قبل دفع المبلغ كاملاً.`,
        en: `The number is transferred at ${c.en}, following its own procedure. Check the steps and fees with ${c.en} directly, and agree with the seller to complete the transfer before you pay in full.` },
      q2: { ar: 'كيف أتواصل مع صاحب الرقم؟', en: 'How do I contact the owner of the number?' },
      a2: { ar: 'افتح الإعلان وسجّل الدخول لعرض بيانات التواصل، ثم تحدّث مع البائع بالاتصال أو واتساب وتفاوض معه مباشرة.', en: 'Open the listing and log in to see the contact details, then talk to the seller by call or WhatsApp and negotiate directly.' },
      q3: { ar: `عندي رقم ${c.ar} مميز، كيف أعرضه للبيع؟`, en: `I have a special ${c.en} number. How do I sell it?` },
      a3: { ar: 'اضغط «أضف رقم» وأدخل الرقم والسعر، فيظهر إعلانك للمشترين ويتواصلون معك مباشرة.', en: 'Tap "Add a number", enter the number and the price, and your listing is shown to buyers, who contact you directly.' },
    },
  });
}

for (const d of [1, 2, 3, 4, 5]) {
  const [ex1, ex2] = EXAMPLES[d];
  const others = [1, 2, 3, 4, 5].filter((x) => x !== d);
  pages.push({
    slug: `plates-${d}-digit${d > 1 ? 's' : ''}`, template: 'plates.html', type: 'plate', listTitle: `اللوحات ال${DIGITS_AR[d]} المعروضة للبيع حالياً`,
    preset: { digits: String(d) }, match: { digits: d },
    i18n: {
      title: { ar: `أرقام ولوحات سيارات ${DIGITS_AR[d]} للبيع في الأردن | سوق الأرقام`, en: `${DIGITS_EN[d][0].toUpperCase() + DIGITS_EN[d].slice(1)} License Plates for Sale in Jordan | Souq Al Arqam` },
      desc: { ar: `لوحات سيارات ${DIGITS_AR[d]} للبيع في الأردن: نمر رقمها من ${DIGITS_N_AR[d]} مثل ${ex1} و${ex2}، يعرضها أصحابها مباشرة. تصفّح اللوحات وتواصل مع البائع.`,
        en: `${DIGITS_EN[d][0].toUpperCase() + DIGITS_EN[d].slice(1)} car plates for sale in Jordan, such as ${ex1} and ${ex2}, listed directly by their owners. Browse and contact the seller.` },
      crumb: { ar: `لوحات ${DIGITS_AR[d]}`, en: `${DIGITS_EN[d][0].toUpperCase() + DIGITS_EN[d].slice(1)} plates` },
      h1: { ar: `أرقام سيارات ${DIGITS_AR[d]} للبيع`, en: `${DIGITS_EN[d][0].toUpperCase() + DIGITS_EN[d].slice(1)} car plates for sale` },
      lead: { ar: `لوحات سيارات أردنية رقمها من ${DIGITS_N_AR[d]}، يعرضها أصحابها والتجار مباشرة.`, en: `Jordanian license plates with a ${DIGITS_EN[d]} number, listed directly by owners and dealers.` },
      t: { ar: `ما هي اللوحة ال${DIGITS_AR[d]}؟`, en: `What is a ${DIGITS_EN[d]} plate?` },
      p: { ar: `اللوحة الأردنية رمز ثم رقم. اللوحة ال${DIGITS_AR[d]} يتكون رقمها من ${DIGITS_N_AR[d]}، مثل ${ex1} أو ${ex2}. ${d < 5 ? 'وكلما قلّ عدد خانات الرقم كانت اللوحة أندر، ولذلك تكون أسعارها في العادة أعلى.' : 'وتتميز اللوحة الخماسية حين يكون رقمها مكرراً أو متسلسلاً أو سهل الحفظ.'} هذه الصفحة تعرض اللوحات ال${DIGITS_AR[d]} المعروضة للبيع على سوق الأرقام، وتتحدّث تلقائياً كلما أضاف البائعون لوحات جديدة.`,
        en: `A Jordanian plate is a code followed by a number. A ${DIGITS_EN[d]} plate has a number of ${d} digit${d > 1 ? 's' : ''}, such as ${ex1} or ${ex2}. ${d < 5 ? 'The fewer the digits, the rarer the plate, which is why such plates usually cost more.' : 'A five-digit plate stands out when its number repeats, runs in sequence or is easy to remember.'} This page shows the ${DIGITS_EN[d]} plates for sale on Souq Al Arqam and updates by itself whenever sellers add new ones.` },
      p2: { ar: `اختر الرمز من خيارات البحث، أو ابحث عن رقم يحتوي خانات معيّنة أو يبدأ أو ينتهي بها. تصفّح أيضاً ${others.map((o) => `<a href="plates-${o}-digit${o > 1 ? 's' : ''}.html">اللوحات ال${DIGITS_AR[o]}</a>`).join('، ')}، أو <a href="plates.html">كل لوحات السيارات</a>، أو جرّب <a href="plate-designer.html">رسم لوحة سيارة</a> لترى شكل رقمك.`,
        en: `Choose a code in the search options, or look for a number that contains, starts or ends with certain digits. Also browse ${others.map((o) => `<a href="plates-${o}-digit${o > 1 ? 's' : ''}.html">${DIGITS_EN[o]} plates</a>`).join(', ')}, <a href="plates.html">all license plates</a>, or try <a href="plate-designer.html">drawing a car plate</a> to see how your number looks.` },
      q1: { ar: 'ما الذي يحدد سعر اللوحة؟', en: 'What sets the price of a plate?' },
      a1: { ar: 'يتأثر السعر عادةً بعدد خانات الرقم وشكله: الأرقام المكررة والمتسلسلة مطلوبة أكثر، وكذلك الرمز. على سوق الأرقام يحدد البائع السعر وتتفاوض معه مباشرة.',
        en: 'The price usually depends on how many digits the number has and on its pattern: repeating and sequential numbers are in higher demand, and so is the code. On Souq Al Arqam the seller sets the price and you negotiate directly.' },
      q2: { ar: 'كيف أتواصل مع صاحب اللوحة؟', en: 'How do I contact the plate owner?' },
      a2: { ar: 'افتح الإعلان وسجّل الدخول لعرض بيانات التواصل، ثم تواصل مع البائع بالاتصال أو واتساب.', en: 'Open the listing and log in to see the contact details, then contact the seller by call or WhatsApp.' },
      q3: { ar: 'كيف أشتري لوحة بأمان؟', en: 'How do I buy a plate safely?' },
      a3: { ar: 'قابل البائع شخصياً، ولا تحوّل أي مبلغ مسبقاً، وتحقق من ملكية اللوحة وإجراءات نقل الملكية لدى الجهات الرسمية المختصة قبل الدفع.',
        en: 'Meet the seller in person, do not transfer any money in advance, and verify the plate\'s ownership and the transfer procedure with the competent official authority before paying.' },
    },
  });
}

export const LANDING_PAGES = pages;

// does ad `a` (a feed row) belong on landing page `p`?
export function landingMatch(p, a) {
  if (a.pkg_id || a.type !== p.type) return false;
  if (p.match.carrier) return carrierOf(a.value) === p.match.carrier;
  if (p.match.digits) return String(a.number || '').toUpperCase().replace(/[^0-9XYZ]/g, '').length === p.match.digits;
  return false;
}
// same rule as carrierOf() in script.js
export function carrierOf(v) {
  const d = String(v || '').replace(/[^0-9]/g, '');
  const m = d.startsWith('962') ? '0' + d.slice(3) : (d.startsWith('7') && d.length === 9 ? '0' + d : d);
  return m.startsWith('077') ? 'orange' : m.startsWith('078') ? 'umniah' : (m.startsWith('079') || m.startsWith('0722')) ? 'zain' : '';
}
