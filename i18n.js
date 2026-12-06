/* Arabic / English switch for the home page.
   English is the default. Arabic is chosen with the language link,
   or with ?lang=ar in the address (handy to send to Arabic-speaking clients).
   The choice is remembered on this browser. */
(function () {
  var KEY = 'pf_lang';
  var q = new URLSearchParams(location.search).get('lang');
  var lang = q === 'ar' || q === 'en' ? q : null;
  try { if (lang) localStorage.setItem(KEY, lang); else lang = localStorage.getItem(KEY); } catch (e) {}
  if (lang !== 'ar') lang = 'en';
  var root = document.documentElement;
  if (lang === 'ar') { root.lang = 'ar'; root.dir = 'rtl'; root.classList.add('lang-ar', 'i18n-pending'); }

  var AR = {
    'Apps': 'التطبيقات',
    'Services': 'الخدمات',
    'Experience': 'الخبرات',
    'About': 'عنّي',
    'Contact me': 'تواصل معي',
    'Contact': 'التواصل',
    'Amani Mosa': 'أماني موسى',
    'Amani Mosa. Built with care.': 'أماني موسى. صُنع بعناية.',
    "Hi, I'm": 'أهلاً، أنا',
    'Mobile App Developer': 'مطوّرة تطبيقات موبايل',
    'Android': 'أندرويد',
    'Android & iOS': 'أندرويد و iOS',
    'I bring Flutter apps to life on Android and iOS — Bloc, Cubit and GetX keep the logic clean and scalable, while Firebase, Supabase and REST APIs power everything behind the screens.':
      'أطوّر تطبيقات Flutter تعمل على أندرويد و iOS، مع Bloc و Cubit و GetX لكود نظيف وقابل للتوسّع، و Firebase و Supabase و REST APIs لكل ما يعمل خلف الشاشات.',
    'Available for new projects': 'متاحة لمشاريع جديدة',
    'I turn ideas into': 'أحوّل الأفكار إلى',
    'professional apps.': 'تطبيقات احترافية.',
    'High performance': 'أداء عالٍ',
    'Premium quality': 'جودة مميّزة',
    'Pixel-perfect design': 'تصميم دقيق بكل تفاصيله',
    'View my work': 'شاهد أعمالي',
    'Download CV': 'تحميل السيرة الذاتية',
    'profile views': 'مشاهدة للملف',
    'views': 'مشاهدة',
    'Scroll to see my work': 'مرّر لمشاهدة أعمالي',

    'Selected work': 'أعمال مختارة',
    "Apps I've built": 'تطبيقات صمّمتها وطوّرتها',
    'View case study': 'تفاصيل المشروع',
    'Choose an app': 'اختر تطبيقاً',
    'Previous app': 'التطبيق السابق',
    'Next app': 'التطبيق التالي',
    'Grocery delivery app': 'تطبيق توصيل مقاضي',
    'Customer & driver apps. In a team of 4, I built the notifications system — FCM, deep links and in-app inbox.':
      'تطبيقا الزبون والسائق. قدت فريقاً من 4 أشخاص، وبنيت نظام الإشعارات: FCM والروابط العميقة وصندوق الإشعارات داخل التطبيق.',
    'Community volunteering platform': 'منصّة تطوّع مجتمعية',
    'Connects organizations, volunteers and people in Gaza: opportunities, needs and services, QR attendance and PDF certificates.':
      'تربط المؤسسات والمتطوعين والناس في غزة: فرص واحتياجات وخدمات، وحضور بـ QR وشهادات PDF.',
    'Dental clinic booking app': 'تطبيق حجز مواعيد عيادة أسنان',
    'Book a dentist in a few taps: real-time slots, a live queue, smart waitlist, QR bookings and an AI assistant — in Arabic RTL.':
      'احجز موعداً عند طبيب الأسنان بلمسات قليلة: مواعيد محدّثة لحظياً، وطابور مباشر، وقائمة انتظار ذكية، وحجوزات بـ QR، ومساعد ذكي، وكله بالعربية.',
    'Fashion store app': 'تطبيق متجر أزياء',
    'Shoes and clothes with sizes, a cart, 3 payment methods and a built-in wallet with balance and transaction history.':
      'أحذية وملابس بمقاسات، وسلة مشتريات، و3 طرق دفع، ومحفظة داخلية برصيد وسجل معاملات.',
    'Learning app for kids': 'تطبيق تعليمي للأطفال',
    'Arabic letters, numbers, colors and animals through playful quizzes, daily habit missions, stars and badges.':
      'الحروف العربية والأرقام والألوان والحيوانات من خلال اختبارات ممتعة، ومهام يومية لبناء العادات، ونجوم وشارات.',
    'Barq on three phones: live order tracking, home screen and a store page': 'برق على ثلاث شاشات: تتبّع الطلب مباشرة، والشاشة الرئيسية، وصفحة متجر',
    'Wasl on three phones: opportunities, home screen and a QR attendance code': 'وصل على ثلاث شاشات: الفرص، والشاشة الرئيسية، ورمز حضور QR',
    'Smilo Dental on three phones: live queue, home screen and a booking with QR code': 'Smilo Dental على ثلاث شاشات: الطابور المباشر، والشاشة الرئيسية، وحجز برمز QR',
    'Nova on three phones: product page, home screen and wallet': 'Nova على ثلاث شاشات: صفحة المنتج، والشاشة الرئيسية، والمحفظة',
    'Kids World on three phones: animal quiz, home screen and daily missions': 'Kids World على ثلاث شاشات: اختبار الحيوانات، والشاشة الرئيسية، والمهام اليومية',

    'What I can do': 'ماذا أقدّم',
    "From the first screen in Figma to a working app on Android and iOS — here's how I can help.": 'من أول شاشة في Figma إلى تطبيق يعمل على أندرويد و iOS، هكذا أساعدك.',
    'Cross-platform apps': 'تطبيقات لكل المنصّات',
    'One Flutter codebase that runs smoothly on Android and iOS.': 'كود Flutter واحد يعمل بسلاسة على أندرويد و iOS.',
    'Figma to Flutter': 'من Figma إلى Flutter',
    'Turning your designs into pixel-perfect, responsive screens.': 'أحوّل تصاميمك إلى شاشات دقيقة ومتجاوبة مع كل الأحجام.',
    'REST API integration': 'الربط مع REST APIs',
    'Connecting your app to any backend, with clean data handling.': 'أربط تطبيقك بأي سيرفر، مع تعامل نظيف مع البيانات.',
    'Firebase & Supabase': 'Firebase و Supabase',
    'Sign-in, real-time database and cloud features, set up right.': 'تسجيل الدخول، وقواعد بيانات لحظية، وخدمات سحابية، بإعداد صحيح.',
    'State management': 'إدارة الحالة',
    'Bloc, Cubit or GetX — picking the right one so the app stays organized and easy to scale.': 'Bloc أو Cubit أو GetX، أختار الأنسب ليبقى التطبيق منظّماً وسهل التوسّع.',
    'Clean, reusable code': 'كود نظيف قابل لإعادة الاستخدام',
    'Readable code your app can grow on, now and later.': 'كود واضح يكبر معه تطبيقك، الآن ولاحقاً.',

    'My journey': 'مسيرتي',
    'Training, team work and study that shaped how I build apps today.': 'تدريب وعمل جماعي ودراسة شكّلت طريقتي في بناء التطبيقات اليوم.',
    'Training': 'تدريب',
    'Team lead': 'قيادة فريق',
    'Course': 'دورة',
    'Education': 'تعليم',
    'Sep – Nov 2026': 'سبتمبر – نوفمبر 2026',
    'Jul – Sep 2026': 'يوليو – سبتمبر 2026',
    'Jun – Sep 2023': 'يونيو – سبتمبر 2023',
    'Flutter Developer Trainee': 'متدرّبة تطوير Flutter',
    'Ajyal Association for Creativity & Development · Gaza': 'جمعية أجيال للإبداع والتنمية · غزة',
    'Supported by UNDP': 'بدعم من UNDP',
    'Built complete apps with Clean Architecture, turning Figma designs into responsive screens connected to REST APIs.':
      'بنيت تطبيقات كاملة بـ Clean Architecture، وحوّلت تصاميم Figma إلى شاشات متجاوبة مربوطة بـ REST APIs.',
    'Team Leader & Flutter Developer · Barq': 'قائدة الفريق ومطوّرة Flutter · برق',
    'Led a team of 4 · Customer & driver apps': 'قدت فريقاً من 4 أشخاص · تطبيقا الزبون والسائق',
    'Led the team from planning to delivery, and built the notifications system for both apps: FCM push, deep links and an in-app inbox.':
      'قدت الفريق من التخطيط حتى التسليم، وبنيت نظام الإشعارات للتطبيقين: إشعارات FCM، والروابط العميقة، وصندوق الإشعارات داخل التطبيق.',
    'Leadership': 'القيادة',
    'Advanced Flutter': 'Flutter المتقدّم',
    'Online': 'أونلاين',
    'State management at scale, networking, localization and animations.': 'إدارة الحالة في التطبيقات الكبيرة، والاتصال بالشبكة، ودعم اللغات، والحركات.',
    'Animations': 'الحركات',
    'BSc in Computer Science': 'بكالوريوس علوم الحاسوب',
    'Al-Azhar University · Gaza': 'جامعة الأزهر · غزة',
    'Graduated with a GPA of 83.6%.': 'تخرّجت بمعدل 83.6%.',
    'Data structures': 'هياكل البيانات',
    'Algorithms': 'الخوارزميات',
    'Flutter Fundamentals': 'أساسيات Flutter',
    'Code Center · Gaza': 'Code Center · غزة',
    'Dart and OOP basics, Flutter widgets, layouts, navigation and forms.': 'أساسيات Dart والبرمجة الكائنية، وعناصر Flutter، وتنسيق الشاشات، والتنقّل، والنماذج.',
    'Widgets': 'العناصر',
    'Navigation': 'التنقّل',

    'About me': 'عنّي',
    "Hi, I'm Amani.": 'أهلاً، أنا أماني.',
    'Flutter developer with 3+ years of experience building clean, easy-to-use mobile apps for Android and iOS.':
      'مطوّرة Flutter بخبرة أكثر من 3 سنوات في بناء تطبيقات موبايل واضحة وسهلة الاستخدام لأندرويد و iOS.',
    'I turn ideas and Figma designs into polished Flutter apps that feel simple to use. I pay close attention to every screen, every spacing and every animation, so the final app matches the design and runs smoothly on both Android and iOS.':
      'أحوّل الأفكار وتصاميم Figma إلى تطبيقات Flutter متقنة وسهلة الاستخدام. أهتم بكل شاشة وكل مسافة وكل حركة، ليطابق التطبيق النهائي التصميم ويعمل بسلاسة على أندرويد و iOS.',
    'Behind the screens, I keep the code clean and ready to grow — organizing logic with Bloc, Cubit or GetX, and connecting apps to Firebase, Supabase and REST APIs. What drives me is seeing someone open an app I built and simply get it — no confusion, no friction.':
      'خلف الشاشات، أحافظ على كود نظيف وجاهز للتوسّع: أنظّم المنطق بـ Bloc أو Cubit أو GetX، وأربط التطبيقات بـ Firebase و Supabase و REST APIs. أكثر ما يحفّزني أن يفتح أحدهم تطبيقاً بنيته فيفهمه فوراً، بلا حيرة ولا تعقيد.',
    "Bachelor's in Computer Science": 'بكالوريوس علوم الحاسوب',
    'Al-Azhar University · 2021 — 2025': 'جامعة الأزهر · 2021 — 2025',
    'Tools I use': 'الأدوات التي أستخدمها',

    "Let's build your next app.": 'لنبنِ تطبيقك القادم.',
    'Send me a message or reach out directly — I usually reply within 24 hours.': 'أرسل لي رسالة أو تواصل معي مباشرة، عادةً أردّ خلال 24 ساعة.',
    'Email': 'البريد الإلكتروني',
    'Send a message': 'أرسل رسالة',
    'Your name': 'اسمك',
    'Project type': 'نوع المشروع',
    'Mobile app (Android & iOS)': 'تطبيق موبايل (أندرويد و iOS)',
    'Fix or improve an existing app': 'إصلاح أو تحسين تطبيق موجود',
    'Something else': 'شيء آخر',
    'Tell me about your idea': 'حدّثني عن فكرتك',
    'A few lines about what you want to build…': 'بضعة أسطر عمّا تريد بناءه…',
    'Jane Doe': 'الاسم الكامل',
    'Send message': 'إرسال الرسالة',
    'Thanks!': 'شكراً!',
    "Your message is on its way — I'll get back to you soon.": 'وصلتني رسالتك، وسأردّ عليك قريباً.',
    'Portrait of Amani Mosa': 'صورة أماني موسى',
    'Open menu': 'فتح القائمة',
    'Main': 'القائمة الرئيسية',
    'Footer': 'روابط أسفل الصفحة'
  };

  var ATTRS = ['placeholder', 'aria-label', 'alt', 'title'];
  function tr(s) {
    var t = s.replace(/\s+/g, ' ').trim();
    if (!t || !Object.prototype.hasOwnProperty.call(AR, t)) return null;
    var m = s.match(/^(\s*)[\s\S]*?(\s*)$/);
    return m[1] + AR[t] + m[2];
  }
  function walk(node) {
    if (node.nodeType === 3) {
      var p = node.parentElement;
      if (!p || p.closest('script,style,[data-no-i18n]')) return;
      var v = tr(node.nodeValue); if (v !== null && v !== node.nodeValue) node.nodeValue = v;
      return;
    }
    if (node.nodeType !== 1) return;
    if (node.matches('script,style,[data-no-i18n]')) return;
    ATTRS.forEach(function (a) { var x = node.getAttribute(a); if (x) { var v = tr(x); if (v !== null && v !== x) node.setAttribute(a, v); } });
    for (var c = node.firstChild; c; c = c.nextSibling) walk(c);
  }

  function setLang(l) {
    try { localStorage.setItem(KEY, l); } catch (e) {}
    var u = new URL(location.href); u.searchParams.delete('lang');
    location.href = u.pathname + u.search + u.hash;
  }
  window.PFLang = { lang: lang, set: setLang };

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-lang-toggle]').forEach(function (b) {
      var lbl = b.querySelector('.lang-name');
      if (lbl) lbl.textContent = lang === 'ar' ? 'English' : 'العربية';
      b.classList.toggle('to-en', lang === 'ar');
      b.setAttribute('lang', lang === 'ar' ? 'en' : 'ar');
      b.onclick = function () { setLang(lang === 'ar' ? 'en' : 'ar'); };
    });
    if (lang !== 'ar') return;
    walk(document.body);
    document.title = 'أماني موسى · مطوّرة تطبيقات موبايل';
    new MutationObserver(function (list) {
      list.forEach(function (m) {
        if (m.type === 'characterData') walk(m.target);
        else if (m.type === 'attributes') walk(m.target);
        else m.addedNodes.forEach(walk);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    requestAnimationFrame(function () {
      root.classList.remove('i18n-pending');
      window.dispatchEvent(new Event('resize'));
      window.dispatchEvent(new Event('scroll'));
    });
  });
})();
