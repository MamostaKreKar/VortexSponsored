const DB_KEY = "spon_bazar_db_v2";
const SESSION_KEY = "spon_bazar_user_session_v2";
const THEME_KEY = "spon_bazar_theme";
const LANG_KEY = "spon_bazar_lang";

// Admin credentials kept in code only (never shown in UI)
const ADMIN_USER = "AdminDiary";
const ADMIN_PASS = "AdminDiary123456789";

// Full 5-Language Dictionary (Sorani, Badini, Arabic, English, German)
const I18N = {
  ku_so: {
    dir: "rtl",
    authSubtitle: "بەخێربێیت! بۆ بەکارهێنانی سایتەکە ئەکاونت دروست بکە یان بچۆ ژوورەوە.",
    signupTab: "دروستکردنی ئەکاونت",
    loginTab: "چوونەژوورەوە",
    usernameLabel: "ناوی بەکارهێنەر",
    emailLabel: "ئیمەیڵ",
    phoneLabel: "ژمارەی تەلەفۆن",
    passwordLabel: "وشەی نهێنی",
    sendOtpBtn: "ناردنی کۆدی ئیمەیڵ",
    otpSentTo: "کۆدی 6 ژمارەیی نێردرا بۆ:",
    otpLabel: "کۆدەکە لێرە بنووسە",
    verifyOtpBtn: "پشتڕاستکردنەوە و چوونەژوورەوە",
    backBtn: "گەڕانەوە",
    loginIdLabel: "ئیمەیڵ یان ناوی بەکارهێنەر",
    loginBtn: "چوونەژوورەوە",
    adminBtn: "Admin",
    welcomeUser: "بەخێربێیت،",
    welcomeDesc: "لە بەشی Sponsored ڕیکلامە فەرمییەکان ببینە و لە Bazar کاڵاکانت بکڕە و بفرۆشە.",
    guideBtn: "ڕوونکردنەوە",
    sponsoredTab: "✨ Sponsored",
    bazarTab: "🛒 Bazar",
    sponsoredTitle: "سپۆنسەرە فەرمییەکان",
    adminOnlyBadge: "تەنها ئەدمین بڵاویان دەکاتەوە",
    bazarTitle: "بازاڕی کڕین و فرۆشتن",
    addItemBtn: "+ دانانی کاڵا",
    searchPh: "گەڕان بۆ کاڵا لە بازاڕ...",
    settingsTitle: "⚙️ ڕێکخستنەکان (Settings)",
    themeLabel: "شێوازی ڕوکار (ڕەش / سپی)",
    darkTheme: "🌙 ڕەش (Dark)",
    lightTheme: "☀️ سپی (Light)",
    langLabel: "زمان (Language)",
    saveCloseBtn: "پاشەکەوتکردن و داخستن",
    guideModalTitle: "بەخێربێیت بۆ SponBazar! 🎉",
    guideItem1: "Sponsored: هەر کاتێک ئەدمین سپۆنسەرێکی نوێ دادەنێت، ئاگادارکردنەوەت بۆ دێت.",
    guideItem2: "Bazar: دەتوانیت کاڵاکانت دابنێیت بۆ فرۆشتن.",
    guideItem3: "ئەکاونت: ئەگەر لە سایتەکە بچیتە دەرەوە، ئەکاونتەکەت دەمێنێتەوە.",
    gotItBtn: "تێگەیشتم",
    notifTitle: "🔔 ئاگادارکردنەوەکان",
    addBazarTitle: "دانانی کاڵای نوێ",
    bzTitlePh: "ناوی کاڵا",
    bzPricePh: "نرخ",
    bzCatPh: "جۆر (مۆبایل، ئۆتۆمبێل...)",
    bzLocPh: "ناونیشان / شار",
    imgUrlPh: "لینکی وێنە (ئارەزوومەندانە)",
    descPh: "وردەکاری...",
    publishBtn: "بڵاوکردنەوە",
    adminPanelTitle: "🛡️ بەشی ئەدمین",
    adminUserPh: "ناوی ئەدمین",
    adminPassPh: "وشەی نهێنی ئەدمین",
    adminLoginBtn: "چوونەژوورەوەی ئەدمین",
    adminLoggedInMsg: "✅ چوویتە ژوورەوە وەک ئەدمین",
    spCompanyPh: "ناوی کۆمپانیا / پەیج",
    spNamePh: "ناوی سپۆنسەر",
    spProductPh: "ناوی کاڵا",
    spPricePh: "نرخ یان ئۆفەر (ئارەزوومەندانە)",
    publishSponsorBtn: "بڵاوکردنەوەی سپۆنسەر",
    emptySponsored: "هێشتا هیچ سپۆنسەرێک بڵاونەکراوەتەوە.",
    emptyBazar: "هیچ کاڵایەک لە بازاڕدا نییە."
  },
  ku_ba: {
    dir: "rtl",
    authSubtitle: "ب خێر هاتی! بۆ بکارئینانا سایتێ ئەکاونتەکێ چێکە یان بچە ژۆر.",
    signupTab: "چێکرنا ئەکاونتی",
    loginTab: "چوونا ژۆر",
    usernameLabel: "ناڤێ بکارئینەری",
    emailLabel: "ئیمەیڵ",
    phoneLabel: "ژمارا تەلەفۆنێ",
    passwordLabel: "پەیڤا نهێنی",
    sendOtpBtn: "هنارتنا کۆدێ ئیمەیڵی",
    otpSentTo: "کۆدێ 6 ژمارەیی هاتە هنارتن بۆ:",
    otpLabel: "کۆدی ل ڤێرە بنڤیسە",
    verifyOtpBtn: "پشتڕاستکرن و چوونا ژۆر",
    backBtn: "زڤڕین",
    loginIdLabel: "ئیمەیڵ یان ناڤێ بکارئینەری",
    loginBtn: "چوونا ژۆر",
    adminBtn: "Admin",
    welcomeUser: "ب خێر هاتی،",
    welcomeDesc: "د بەشێ Sponsored دا ڕێکلامێن فەرمی ببینە و د Bazar دا کەلوپەلان بکڕە و بفرۆشە.",
    guideBtn: "ڕۆهنکرن",
    sponsoredTab: "✨ Sponsored",
    bazarTab: "🛒 Bazar",
    sponsoredTitle: "سپۆنسەرێن فەرمی",
    adminOnlyBadge: "بتنێ ئەدمین بەڵاڤ دکەت",
    bazarTitle: "بازارێ کڕین و فرۆتنێ",
    addItemBtn: "+ دانانا کەلوپەلی",
    searchPh: "لێگەڕیان د بازاریدا...",
    settingsTitle: "⚙️ ڕێکخستن (Settings)",
    themeLabel: "ڕەنگێ سایتێ (ڕەش / سپی)",
    darkTheme: "🌙 ڕەش (Dark)",
    lightTheme: "☀️ سپی (Light)",
    langLabel: "زمان (Language)",
    saveCloseBtn: "پاشکەفتکرن و گرتن",
    guideModalTitle: "ب خێر هاتی بۆ SponBazar! 🎉",
    guideItem1: "Sponsored: هەر دەمێ ئەدمین سپۆنسەرەکا نوی دانیت دێ ئاگەهداری بۆ تە هێت.",
    guideItem2: "Bazar: دشێی کەلوپەلێن خۆ دانێی بۆ فرۆتنێ.",
    guideItem3: "ئەکاونت: ئەگەر ژ سایتێ دەربکەڤی ژی ئەکاونتێ تە دمینیت.",
    gotItBtn: "تێگەهشتم",
    notifTitle: "🔔 ئاگەهداری",
    addBazarTitle: "دانانا کەلوپەلێ نوی",
    bzTitlePh: "ناڤێ کەلوپەلی",
    bzPricePh: "بها",
    bzCatPh: "جۆر (مۆبایل، ترۆمبێل...)",
    bzLocPh: "ناڤونیشان / باژێڕ",
    imgUrlPh: "لینکێ وێنەی (ئارەزوومەندانە)",
    descPh: "هویری...",
    publishBtn: "بەڵاڤکرن",
    adminPanelTitle: "🛡️ بەشێ ئەدمینی",
    adminUserPh: "ناڤێ ئەدمینی",
    adminPassPh: "پەیڤا نهێنی یا ئەدمینی",
    adminLoginBtn: "چوونا ژۆر یا ئەدمینی",
    adminLoggedInMsg: "✅ تو چوویە ژۆر وەک ئەدمین",
    spCompanyPh: "ناڤێ کۆمپانیا / پەیجی",
    spNamePh: "ناڤێ سپۆنسەری",
    spProductPh: "ناڤێ کەلوپەلی",
    spPricePh: "بها یان ئۆفەر",
    publishSponsorBtn: "بەڵاڤکرنا سپۆنسەرێ",
    emptySponsored: "هێشتا چ سپۆنسەر نەهاتینە بەڵاڤکرن.",
    emptyBazar: "چ کەلوپەل د بازاریدا نینن."
  },
  ar: {
    dir: "rtl",
    authSubtitle: "مرحباً! قم بإنشاء حساب أو تسجيل الدخول لاستخدام الموقع.",
    signupTab: "إنشاء حساب",
    loginTab: "تسجيل الدخول",
    usernameLabel: "اسم المستخدم",
    emailLabel: "البريد الإلكتروني",
    phoneLabel: "رقم الهاتف",
    passwordLabel: "كلمة المرور",
    sendOtpBtn: "إرسال رمز التحقق",
    otpSentTo: "تم إرسال الرمز إلى:",
    otpLabel: "أدخل الرمز هنا",
    verifyOtpBtn: "تأكيد والدخول",
    backBtn: "رجوع",
    loginIdLabel: "البريد الإلكتروني أو اسم المستخدم",
    loginBtn: "دخول",
    adminBtn: "Admin",
    welcomeUser: "مرحباً،",
    welcomeDesc: "شاهد الإعلانات الرسمية في Sponsored واشترِ وبِع في Bazar.",
    guideBtn: "شرح",
    sponsoredTab: "✨ Sponsored",
    bazarTab: "🛒 Bazar",
    sponsoredTitle: "الإعلانات الممولة الرسمية",
    adminOnlyBadge: "ينشرها الأدمن فقط",
    bazarTitle: "سوق البيع والشراء",
    addItemBtn: "+ إضافة منتج",
    searchPh: "ابحث في السوق...",
    settingsTitle: "⚙️ الإعدادات (Settings)",
    themeLabel: "المظهر (داكن / فاتح)",
    darkTheme: "🌙 داكن (Dark)",
    lightTheme: "☀️ فاتح (Light)",
    langLabel: "اللغة (Language)",
    saveCloseBtn: "حفظ وإغلاق",
    guideModalTitle: "مرحباً بك في SponBazar! 🎉",
    guideItem1: "Sponsored: يصلك إشعار فوراً عند نشر أي إعلان جديد.",
    guideItem2: "Bazar: يمكنك عرض منتجاتك للبيع بسهولة.",
    guideItem3: "الحساب: يبقى حسابك مسجلاً حتى بعد مغادرة الموقع.",
    gotItBtn: "فهمت",
    notifTitle: "🔔 الإشعارات",
    addBazarTitle: "إضافة منتج جديد",
    bzTitlePh: "اسم المنتج",
    bzPricePh: "السعر",
    bzCatPh: "الفئة",
    bzLocPh: "العنوان / المدينة",
    imgUrlPh: "رابط الصورة (اختياري)",
    descPh: "التفاصيل...",
    publishBtn: "نشر",
    adminPanelTitle: "🛡️ لوحة الأدمن",
    adminUserPh: "اسم الأدمن",
    adminPassPh: "كلمة مرور الأدمن",
    adminLoginBtn: "دخول الأدمن",
    adminLoggedInMsg: "✅ تم الدخول كأدمن",
    spCompanyPh: "اسم الشركة",
    spNamePh: "اسم المعلن",
    spProductPh: "اسم المنتج",
    spPricePh: "السعر أو العرض",
    publishSponsorBtn: "نشر الإعلان الممول",
    emptySponsored: "لا توجد إعلانات ممولة حالياً.",
    emptyBazar: "لا توجد منتجات في السوق حالياً."
  },
  en: {
    dir: "ltr",
    authSubtitle: "Welcome! Create an account or log in to continue.",
    signupTab: "Sign Up",
    loginTab: "Login",
    usernameLabel: "Username",
    emailLabel: "Email",
    phoneLabel: "Phone Number",
    passwordLabel: "Password",
    sendOtpBtn: "Send Email Code",
    otpSentTo: "6-digit code sent to:",
    otpLabel: "Enter code here",
    verifyOtpBtn: "Verify & Enter",
    backBtn: "Back",
    loginIdLabel: "Email or Username",
    loginBtn: "Login",
    adminBtn: "Admin",
    welcomeUser: "Welcome,",
    welcomeDesc: "Browse official ads in Sponsored and buy/sell in Bazar.",
    guideBtn: "Guide",
    sponsoredTab: "✨ Sponsored",
    bazarTab: "🛒 Bazar",
    sponsoredTitle: "Official Sponsored Ads",
    adminOnlyBadge: "Admin posts only",
    bazarTitle: "Buy & Sell Market",
    addItemBtn: "+ Post Item",
    searchPh: "Search items in market...",
    settingsTitle: "⚙️ Settings",
    themeLabel: "Appearance (Dark / Light)",
    darkTheme: "🌙 Dark",
    lightTheme: "☀️ Light",
    langLabel: "Language",
    saveCloseBtn: "Save & Close",
    guideModalTitle: "Welcome to SponBazar! 🎉",
    guideItem1: "Sponsored: Get instant notifications when Admin posts a new sponsor.",
    guideItem2: "Bazar: List your items for sale with price and phone.",
    guideItem3: "Account: You stay logged in even after leaving the site.",
    gotItBtn: "Got it",
    notifTitle: "🔔 Notifications",
    addBazarTitle: "Post New Item",
    bzTitlePh: "Item name",
    bzPricePh: "Price",
    bzCatPh: "Category",
    bzLocPh: "Location / City",
    imgUrlPh: "Image URL (optional)",
    descPh: "Details...",
    publishBtn: "Publish",
    adminPanelTitle: "🛡️ Admin Panel",
    adminUserPh: "Admin username",
    adminPassPh: "Admin password",
    adminLoginBtn: "Admin Login",
    adminLoggedInMsg: "✅ Logged in as Admin",
    spCompanyPh: "Company name",
    spNamePh: "Sponsor name",
    spProductPh: "Product name",
    spPricePh: "Price / Offer (optional)",
    publishSponsorBtn: "Publish Sponsor",
    emptySponsored: "No sponsored posts yet.",
    emptyBazar: "No items in the market yet."
  },
  de: {
    dir: "ltr",
    authSubtitle: "Willkommen! Erstelle ein Konto oder melde dich an.",
    signupTab: "Registrieren",
    loginTab: "Anmelden",
    usernameLabel: "Benutzername",
    emailLabel: "E-Mail",
    phoneLabel: "Telefonnummer",
    passwordLabel: "Passwort",
    sendOtpBtn: "E-Mail-Code senden",
    otpSentTo: "6-stelliger Code gesendet an:",
    otpLabel: "Code eingeben",
    verifyOtpBtn: "Bestätigen & Starten",
    backBtn: "Zurück",
    loginIdLabel: "E-Mail oder Benutzername",
    loginBtn: "Anmelden",
    adminBtn: "Admin",
    welcomeUser: "Willkommen,",
    welcomeDesc: "Entdecke offizielle Anzeigen in Sponsored und handle in Bazar.",
    guideBtn: "Anleitung",
    sponsoredTab: "✨ Sponsored",
    bazarTab: "🛒 Bazar",
    sponsoredTitle: "Offizielle Sponsoren",
    adminOnlyBadge: "Nur vom Admin",
    bazarTitle: "Marktplatz (Kaufen & Verkaufen)",
    addItemBtn: "+ Artikel einstellen",
    searchPh: "Im Marktplatz suchen...",
    settingsTitle: "⚙️ Einstellungen",
    themeLabel: "Design (Dunkel / Hell)",
    darkTheme: "🌙 Dunkel",
    lightTheme: "☀️ Hell",
    langLabel: "Sprache",
    saveCloseBtn: "Speichern & Schließen",
    guideModalTitle: "Willkommen bei SponBazar! 🎉",
    guideItem1: "Sponsored: Erhalte Benachrichtigungen bei neuen Sponsoren.",
    guideItem2: "Bazar: Stelle deine Artikel mit Preis und Nummer ein.",
    guideItem3: "Konto: Du bleibst dauerhaft angemeldet.",
    gotItBtn: "Verstanden",
    notifTitle: "🔔 Benachrichtigungen",
    addBazarTitle: "Neuen Artikel erstellen",
    bzTitlePh: "Artikelname",
    bzPricePh: "Preis",
    bzCatPh: "Kategorie",
    bzLocPh: "Ort / Stadt",
    imgUrlPh: "Bild-URL (optional)",
    descPh: "Beschreibung...",
    publishBtn: "Veröffentlichen",
    adminPanelTitle: "🛡️ Admin-Bereich",
    adminUserPh: "Admin-Benutzername",
    adminPassPh: "Admin-Passwort",
    adminLoginBtn: "Admin-Login",
    adminLoggedInMsg: "✅ Als Admin angemeldet",
    spCompanyPh: "Firmenname",
    spNamePh: "Sponsor-Name",
    spProductPh: "Produktname",
    spPricePh: "Preis / Angebot (optional)",
    publishSponsorBtn: "Sponsor veröffentlichen",
    emptySponsored: "Noch keine Sponsoren vorhanden.",
    emptyBazar: "Noch keine Artikel vorhanden."
  }
};

function getCurrentLang() {
  return localStorage.getItem(LANG_KEY) || "ku_so";
}

function t(key) {
  const lang = getCurrentLang();
  return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
}

function applyLanguage(lang) {
  if (!I18N[lang]) lang = "ku_so";
  localStorage.setItem(LANG_KEY, lang);
  document.documentElement.dir = I18N[lang].dir;
  document.documentElement.lang = lang.startsWith("ku") ? "ku" : lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[lang][key]) el.textContent = I18N[lang][key];
  });

  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    const key = el.getAttribute("data-i18n-ph");
    if (I18N[lang][key]) el.setAttribute("placeholder", I18N[lang][key]);
  });

  const select = document.getElementById("lang-select");
  if (select) select.value = lang;
}

function applyTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
  document.body.classList.toggle("light-theme", theme === "light");
  document.getElementById("theme-dark")?.classList.toggle("active", theme !== "light");
  document.getElementById("theme-light")?.classList.toggle("active", theme === "light");
}

function loadDB() {
  const saved = localStorage.getItem(DB_KEY);
  if (saved) return JSON.parse(saved);
  return { users: [], sponsored: [], bazar: [], notifications: [] };
}

function saveDB(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

function showToast(message) {
  const container = document.getElementById("toast-container");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => el.remove(), 4000);
}

function notifyAllUsers(title, body) {
  const db = loadDB();
  db.notifications.unshift({
    id: Date.now(),
    title,
    body,
    date: new Date().toLocaleString()
  });
  saveDB(db);
  updateNotifBadge();
  showToast(`🔔 ${title}: ${body}`);
}

function updateNotifBadge() {
  const db = loadDB();
  const badge = document.getElementById("notif-badge");
  if (!badge) return;
  if (db.notifications.length > 0) {
    badge.textContent = db.notifications.length;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}
