/* ==========================================================================
   دليل فعاليات الجامعة الافتراضية - main.js
   كل التفاعلية: السلايدر، الفلترة، التحقق من النموذج، الوضع الليلي،
   حفظ التفضيلات في localStorage، زر العودة للأعلى
   ========================================================================== */

/* ==========================================================================
   1) قاعدة بيانات الفعاليات (Mock Data)
   نضع كل الفعاليات هنا في مكان واحد لسهولة الإدارة. أي صفحة تحتاج
   الفعاليات تستوردها من هذا المتغير العام EVENTS_DATA.
   ========================================================================== */
const EVENTS_DATA = [
  {
    id: 1,
    title: "أسبوع الثقافة العربية",
    category: "culture",
    categoryAr: "ثقافة",
    date: "2026-05-12",
    location: "قاعة المؤتمرات الرئيسية",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900&q=80",
    short: "احتفال بالموروث الثقافي العربي بمشاركة شعراء وفنانين من مختلف الجامعات.",
    full: "ينظم نادي الأدب أسبوعاً ثقافياً متكاملاً يشمل أمسيات شعرية، معارض كتب، عروض مسرحية، وورش كتابة إبداعية. يستهدف الفعالية كل الطلاب المهتمين بالأدب العربي والتراث، وستكون فرصة للتعرف على شخصيات أدبية بارزة.",
    featured: true,
    today: false
  },
  {
    id: 2,
    title: "بطولة كرة القدم الجامعية",
    category: "sports",
    categoryAr: "رياضة",
    date: "2026-05-08",
    location: "الملعب الرئيسي للجامعة",
    image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=900&q=80",
    short: "بطولة سنوية تجمع 16 فريقاً من الكليات المختلفة على لقب الجامعة.",
    full: "البطولة الكروية السنوية تنطلق بمشاركة 16 فريقاً يمثلون كليات الجامعة. مباريات إقصائية مثيرة تمتد على أسبوعين، مع تكريم خاص للفريق الفائز وأفضل لاعب. التشجيع مفتوح لجميع الطلاب والأساتذة.",
    featured: true,
    today: true
  },
  {
    id: 3,
    title: "حفل موسيقي طلابي ربيعي",
    category: "music",
    categoryAr: "موسيقى",
    date: "2026-05-15",
    location: "المسرح المفتوح",
    image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=900&q=80",
    short: "أمسية موسيقية يقدمها الفرقة الموسيقية الجامعية بالتعاون مع موسيقيين ضيوف.",
    full: "تقدم الفرقة الموسيقية الجامعية حفلاً متميزاً يضم مقطوعات تراثية وحديثة بأصوات مواهب طلابية. الحفل يبدأ السابعة مساءً بمشاركة موسيقيين ضيوف من خارج الجامعة. الدخول مجاني للطلاب وأقاربهم.",
    featured: true,
    today: false
  },
  {
    id: 4,
    title: "ورشة برمجة الذكاء الاصطناعي",
    category: "tech",
    categoryAr: "تكنولوجيا",
    date: "2026-05-20",
    location: "مختبر الحاسوب 3",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80",
    short: "ورشة عملية مكثفة لتعلم أساسيات تعلم الآلة باستخدام Python.",
    full: "ورشة تدريبية لمدة يومين تغطي أساسيات الذكاء الاصطناعي وتعلم الآلة. تشمل تطبيقات عملية باستخدام لغة Python ومكتبات مثل scikit-learn و TensorFlow. مفتوحة لطلاب علوم الحاسوب والهندسة. الأماكن محدودة بـ 30 طالباً فقط.",
    featured: false,
    today: false
  },
  {
    id: 5,
    title: "ندوة ريادة الأعمال للشباب",
    category: "education",
    categoryAr: "تعليم",
    date: "2026-05-18",
    location: "قاعة الندوات",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&q=80",
    short: "تجارب ملهمة من رواد أعمال شباب لمساعدة الطلاب على بدء مشاريعهم.",
    full: "ندوة تستضيف ثلاثة من رواد الأعمال الناجحين لمشاركة تجاربهم في تأسيس شركاتهم الناشئة. تتضمن الندوة محاور عن التمويل، التسويق، وبناء الفريق، إضافة إلى جلسة أسئلة مفتوحة. شهادات حضور لجميع المسجلين.",
    featured: false,
    today: false
  },
  {
    id: 6,
    title: "معرض الفنون التشكيلية",
    category: "culture",
    categoryAr: "ثقافة",
    date: "2026-05-25",
    location: "صالة المعارض",
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=900&q=80",
    short: "معرض سنوي يضم أعمال طلاب كلية الفنون من رسم ونحت وتصوير.",
    full: "يستضيف معرض الفنون التشكيلية السنوي أكثر من 80 عملاً فنياً من إبداع طلاب كلية الفنون الجميلة. يشمل المعرض اللوحات الزيتية، النحت، الفوتوغرافيا، والفنون الرقمية. مفتوح للزوار طوال أسبوع كامل بدون رسوم دخول.",
    featured: false,
    today: false
  },
  {
    id: 7,
    title: "مهرجان ربيعي عائلي",
    category: "family",
    categoryAr: "عائلي",
    date: "2026-05-22",
    location: "حدائق الجامعة",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900&q=80",
    short: "يوم ترفيهي للعائلات يضم ألعاباً وعروضاً وأنشطة متنوعة للأطفال.",
    full: "يوم عائلي ممتع في حدائق الجامعة مع أنشطة متنوعة للأطفال والكبار. ركن للألعاب، عروض مسرحية للأطفال، أكشاك طعام، ومسابقات عائلية. الفعالية مجانية ومفتوحة لكل العائلات بمناسبة الاحتفال بقدوم الربيع.",
    featured: false,
    today: false
  },
  {
    id: 8,
    title: "بطولة الشطرنج الجامعية",
    category: "sports",
    categoryAr: "رياضة",
    date: "2026-05-30",
    location: "نادي الطلاب",
    image: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=900&q=80",
    short: "بطولة شطرنج تجمع أفضل اللاعبين من الكليات بنظام السويسري.",
    full: "البطولة الجامعية للشطرنج تنطلق بنظام السويسري على 7 جولات. مفتوحة لجميع طلاب الجامعة من مستوى مبتدئ إلى متقدم. جوائز قيمة للمراكز الأولى الثلاثة، إضافة إلى شهادات مشاركة لجميع المتسابقين.",
    featured: false,
    today: false
  },
  {
    id: 9,
    title: "ملتقى البحث العلمي",
    category: "education",
    categoryAr: "تعليم",
    date: "2026-06-02",
    location: "قاعة الأبحاث",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=900&q=80",
    short: "منصة لطلاب الدراسات العليا لعرض أبحاثهم ومناقشتها مع الأساتذة.",
    full: "ملتقى علمي يجمع طلاب الماجستير والدكتوراه لعرض ملخصات أبحاثهم في جلسات نقاشية مع لجنة من الأساتذة. تشمل المحاور علوم الحاسوب، الهندسة، الإدارة، والعلوم الإنسانية. المشاركة بقبول مسبق.",
    featured: false,
    today: false
  }
];

/* أيقونات التصنيفات (Bootstrap Icons) */
const CATEGORY_ICONS = {
  culture:   "bi-book",
  sports:    "bi-trophy",
  music:     "bi-music-note-beamed",
  tech:      "bi-cpu",
  education: "bi-mortarboard",
  family:    "bi-people"
};

/* ==========================================================================
   2) أدوات مساعدة (Helpers)
   ========================================================================== */

/* تنسيق التاريخ بالعربية */
function formatDate(dateStr) {
  const months = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
                  "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  const d = new Date(dateStr);
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

/* بناء HTML لبطاقة فعالية واحدة - يستخدمها كل من الرئيسية والفعاليات */
function buildEventCard(event, columnClass = "col-md-6 col-lg-4") {
  const todayClass = event.today ? " today" : "";
  return `
    <div class="${columnClass} mb-4 fade-in-up" data-category="${event.category}" data-date="${event.date}">
      <div class="event-card${todayClass}">
        <div class="event-card-image" style="background-image: url('${event.image}');">
          <span class="event-card-badge">
            <i class="bi ${CATEGORY_ICONS[event.category]}"></i> ${event.categoryAr}
          </span>
          <span class="event-card-date"><i class="bi bi-calendar3"></i> ${formatDate(event.date)}</span>
        </div>
        <div class="event-card-body">
          <h5>${event.title}</h5>
          <div class="event-card-meta">
            <span><i class="bi bi-geo-alt"></i> ${event.location}</span>
          </div>
          <p>${event.short}</p>
          <a href="event.html?id=${event.id}" class="btn btn-primary-custom btn-sm align-self-start">
            التفاصيل <i class="bi bi-arrow-left ms-1"></i>
          </a>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   3) السلايدر (Featured Slider) - الفعاليات البارزة
   نعرض الفعاليات الموسومة featured: true في سلايدر مع تنقل تلقائي.
   ========================================================================== */
function initSlider() {
  const sliderRoot = document.getElementById("featuredSlider");
  if (!sliderRoot) return;  // الصفحة لا تحتوي سلايدر

  const featured = EVENTS_DATA.filter(e => e.featured);
  let currentSlide = 0;
  let autoPlayId = null;

  // بناء الشرائح
  const slidesHTML = featured.map((event, i) => `
    <div class="slide ${i === 0 ? "active" : ""}" data-index="${i}">
      <div class="slide-image" style="background-image: url('${event.image}');"></div>
      <div class="slide-content">
        <span class="badge-cat">
          <i class="bi ${CATEGORY_ICONS[event.category]}"></i> ${event.categoryAr}
        </span>
        <h3>${event.title}</h3>
        <p>${event.short}</p>
        <a href="event.html?id=${event.id}" class="btn btn-accent btn-sm">
          عرض التفاصيل <i class="bi bi-arrow-left ms-1"></i>
        </a>
      </div>
    </div>
  `).join("");

  // بناء النقاط (Dots)
  const dotsHTML = featured.map((_, i) =>
    `<button class="slider-dot ${i === 0 ? "active" : ""}" data-index="${i}" aria-label="الشريحة ${i+1}"></button>`
  ).join("");

  sliderRoot.innerHTML = `
    ${slidesHTML}
    <button class="slider-btn prev" aria-label="السابق"><i class="bi bi-chevron-right"></i></button>
    <button class="slider-btn next" aria-label="التالي"><i class="bi bi-chevron-left"></i></button>
    <div class="slider-dots">${dotsHTML}</div>
  `;

  const slides = sliderRoot.querySelectorAll(".slide");
  const dots = sliderRoot.querySelectorAll(".slider-dot");

  function showSlide(index) {
    slides.forEach((s, i) => s.classList.toggle("active", i === index));
    dots.forEach((d, i) => d.classList.toggle("active", i === index));
    currentSlide = index;
  }

  function nextSlide() { showSlide((currentSlide + 1) % slides.length); }
  function prevSlide() { showSlide((currentSlide - 1 + slides.length) % slides.length); }

  // أحداث الأزرار
  sliderRoot.querySelector(".next").addEventListener("click", () => { nextSlide(); resetAutoPlay(); });
  sliderRoot.querySelector(".prev").addEventListener("click", () => { prevSlide(); resetAutoPlay(); });
  dots.forEach(dot => dot.addEventListener("click", () => {
    showSlide(parseInt(dot.dataset.index));
    resetAutoPlay();
  }));

  // التنقل التلقائي
  function startAutoPlay() { autoPlayId = setInterval(nextSlide, 5000); }
  function resetAutoPlay() { clearInterval(autoPlayId); startAutoPlay(); }
  startAutoPlay();

  // إيقاف عند المرور بالماوس
  sliderRoot.addEventListener("mouseenter", () => clearInterval(autoPlayId));
  sliderRoot.addEventListener("mouseleave", startAutoPlay);
}

/* ==========================================================================
   4) عرض الفعاليات في الصفحة الرئيسية (أحدث 6)
   ========================================================================== */
function renderLatestEvents() {
  const container = document.getElementById("latestEvents");
  if (!container) return;
  const latest = [...EVENTS_DATA]
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 6);
  container.innerHTML = latest.map(e => buildEventCard(e)).join("");
}

/* ==========================================================================
   5) صفحة الفعاليات الكاملة + الفلترة + البحث
   ========================================================================== */
function initEventsPage() {
  const container = document.getElementById("allEvents");
  if (!container) return;

  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");
  const dateFilter = document.getElementById("dateFilter");
  const resultsCount = document.getElementById("resultsCount");
  const noResults = document.getElementById("noResults");

  // استرجاع التفضيل المحفوظ في localStorage (Bonus feature)
  const savedCat = localStorage.getItem("preferredCategory");
  if (savedCat && categoryFilter) categoryFilter.value = savedCat;

  // تطبيق الفلترة
  function applyFilters() {
    const searchTerm = (searchInput?.value || "").trim().toLowerCase();
    const cat = categoryFilter?.value || "all";
    const dateVal = dateFilter?.value || "";

    // حفظ التفضيل
    if (cat !== "all") localStorage.setItem("preferredCategory", cat);
    else localStorage.removeItem("preferredCategory");

    const filtered = EVENTS_DATA.filter(event => {
      const matchSearch = !searchTerm ||
        event.title.toLowerCase().includes(searchTerm) ||
        event.short.toLowerCase().includes(searchTerm) ||
        event.location.toLowerCase().includes(searchTerm);
      const matchCat = cat === "all" || event.category === cat;
      const matchDate = !dateVal || event.date >= dateVal;
      return matchSearch && matchCat && matchDate;
    });

    if (filtered.length === 0) {
      container.innerHTML = "";
      noResults?.classList.remove("d-none");
    } else {
      noResults?.classList.add("d-none");
      container.innerHTML = filtered.map(e => buildEventCard(e)).join("");
    }
    if (resultsCount) resultsCount.textContent = `${filtered.length} فعالية`;
  }

  // ربط الأحداث
  searchInput?.addEventListener("input", applyFilters);
  categoryFilter?.addEventListener("change", applyFilters);
  dateFilter?.addEventListener("change", applyFilters);

  // زر إعادة الضبط
  const resetBtn = document.getElementById("resetFilters");
  resetBtn?.addEventListener("click", () => {
    if (searchInput) searchInput.value = "";
    if (categoryFilter) categoryFilter.value = "all";
    if (dateFilter) dateFilter.value = "";
    localStorage.removeItem("preferredCategory");
    applyFilters();
  });

  // التشغيل الأولي
  applyFilters();

  // قراءة فلتر التصنيف من رابط URL إذا موجود (يأتي من الصفحة الرئيسية)
  const urlParams = new URLSearchParams(window.location.search);
  const catParam = urlParams.get("cat");
  if (catParam && categoryFilter) {
    categoryFilter.value = catParam;
    applyFilters();
  }
}

/* ==========================================================================
   6) صفحة تفاصيل الفعالية - تقرأ المعرف من URL وتعرض البيانات
   ========================================================================== */
function initEventDetailPage() {
  const container = document.getElementById("eventDetail");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const eventId = parseInt(params.get("id"));
  const event = EVENTS_DATA.find(e => e.id === eventId) || EVENTS_DATA[0];

  // تعبئة البيانات
  document.getElementById("eventHero").style.backgroundImage = `url('${event.image}')`;
  document.getElementById("eventTitle").textContent = event.title;
  document.getElementById("eventCategory").innerHTML =
    `<i class="bi ${CATEGORY_ICONS[event.category]}"></i> ${event.categoryAr}`;
  document.getElementById("eventDate").textContent = formatDate(event.date);
  document.getElementById("eventLocation").textContent = event.location;
  document.getElementById("eventDescription").textContent = event.full;
  document.getElementById("pageTitle").textContent = `${event.title} | دليل فعاليات الجامعة الافتراضية`;

  // الفعاليات ذات الصلة (نفس التصنيف، عدا الحالية)
  const related = EVENTS_DATA.filter(e => e.category === event.category && e.id !== event.id).slice(0, 3);
  const relatedContainer = document.getElementById("relatedEvents");
  if (relatedContainer && related.length > 0) {
    relatedContainer.innerHTML = related.map(e => buildEventCard(e, "col-md-4")).join("");
  } else if (relatedContainer) {
    relatedContainer.innerHTML = `<p class="text-center text-muted">لا توجد فعاليات ذات صلة حالياً.</p>`;
  }

  // زر "أضف للتقويم" - ينشئ ملف ICS قابل للتحميل
  document.getElementById("addToCalendar")?.addEventListener("click", () => {
    const start = new Date(event.date).toISOString().replace(/[-:]/g, "").split(".")[0];
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "BEGIN:VEVENT",
      `SUMMARY:${event.title}`,
      `LOCATION:${event.location}`,
      `DESCRIPTION:${event.short}`,
      `DTSTART:${start}Z`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\n");
    const blob = new Blob([ics], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${event.title}.ics`;
    a.click();
    showToast("تم تحميل ملف التقويم بنجاح ✓", "success");
  });

  // زر المشاركة
  document.getElementById("shareEvent")?.addEventListener("click", () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      navigator.share({ title: event.title, text: event.short, url: shareUrl });
    } else {
      navigator.clipboard?.writeText(shareUrl);
      showToast("تم نسخ رابط الفعالية ✓", "success");
    }
  });
}

/* ==========================================================================
   7) نموذج "اتصل بنا" - تحقق وعرض رسالة Bootstrap Alert
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const fields = {
    name:    form.querySelector("#contactName"),
    email:   form.querySelector("#contactEmail"),
    subject: form.querySelector("#contactSubject"),
    message: form.querySelector("#contactMessage")
  };
  const alertBox = document.getElementById("formAlert");

  function setError(field, has) {
    if (!field) return;
    field.classList.toggle("is-invalid", has);
  }

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let valid = true;
    // الاسم: 3 أحرف على الأقل
    if (!fields.name.value.trim() || fields.name.value.trim().length < 3) {
      setError(fields.name, true); valid = false;
    } else setError(fields.name, false);

    // البريد: صيغة صحيحة
    if (!validateEmail(fields.email.value.trim())) {
      setError(fields.email, true); valid = false;
    } else setError(fields.email, false);

    // الموضوع: غير فارغ
    if (!fields.subject.value || fields.subject.value === "") {
      setError(fields.subject, true); valid = false;
    } else setError(fields.subject, false);

    // الرسالة: 10 أحرف على الأقل
    if (!fields.message.value.trim() || fields.message.value.trim().length < 10) {
      setError(fields.message, true); valid = false;
    } else setError(fields.message, false);

    // عرض النتيجة باستخدام Bootstrap Alert
    if (valid) {
      alertBox.className = "alert alert-success mt-3";
      alertBox.innerHTML = `<i class="bi bi-check-circle-fill"></i> تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.`;
      alertBox.classList.remove("d-none");
      form.reset();
    } else {
      alertBox.className = "alert alert-danger mt-3";
      alertBox.innerHTML = `<i class="bi bi-exclamation-triangle-fill"></i> يرجى تصحيح الحقول المظللة بالأحمر.`;
      alertBox.classList.remove("d-none");
    }

    // إخفاء التنبيه بعد 5 ثوانٍ
    setTimeout(() => alertBox.classList.add("d-none"), 5000);
  });

  // تنظيف الخطأ عند الكتابة
  Object.values(fields).forEach(f => {
    f?.addEventListener("input", () => f.classList.remove("is-invalid"));
  });
}

/* ==========================================================================
   8) رسائل Toast صغيرة (تظهر وتختفي)
   ========================================================================== */
function showToast(message, type = "info") {
  let toast = document.getElementById("siteToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "siteToast";
    toast.style.cssText = `
      position: fixed; bottom: 5rem; right: 50%; transform: translateX(50%);
      background: ${type === "success" ? "#10B981" : "#6D28D9"};
      color: white; padding: 0.8rem 1.5rem; border-radius: 12px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.2); z-index: 2000;
      font-weight: 600; opacity: 0; transition: opacity 0.3s;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.opacity = "1";
  setTimeout(() => toast.style.opacity = "0", 2500);
}

/* ==========================================================================
   9) الوضع الليلي (Dark Mode) + حفظ التفضيل
   ========================================================================== */
function initThemeToggle() {
  const toggle = document.getElementById("themeToggle");
  if (!toggle) return;

  // استرجاع التفضيل
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    toggle.innerHTML = '<i class="bi bi-sun-fill"></i>';
  }

  toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    toggle.innerHTML = isDark ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-stars-fill"></i>';
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
}

/* ==========================================================================
   10) زر العودة للأعلى (Scroll-to-top)
   ========================================================================== */
function initScrollTop() {
  const btn = document.getElementById("scrollTop");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("show", window.scrollY > 500);
  });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ==========================================================================
   11) عدّ التصنيفات في الصفحة الرئيسية
   ========================================================================== */
function updateCategoryCounts() {
  const cards = document.querySelectorAll(".category-card[data-cat]");
  cards.forEach(card => {
    const cat = card.dataset.cat;
    const count = EVENTS_DATA.filter(e => e.category === cat).length;
    const countEl = card.querySelector(".count");
    if (countEl) countEl.textContent = `${count} فعالية`;
  });
}

/* ==========================================================================
   12) نقطة الإقلاع - تشغيل كل الوظائف عند تحميل الصفحة
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initSlider();
  renderLatestEvents();
  initEventsPage();
  initEventDetailPage();
  initContactForm();
  initScrollTop();
  updateCategoryCounts();

  // إبراز الرابط النشط في الـ Navbar
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar-custom .nav-link").forEach(link => {
    if (link.getAttribute("href") === path) link.classList.add("active");
  });
});
