/* ============================================================
   DR. RANIA LOTFI — Live CMS-Connected Site Logic
   ============================================================ */

let cms = loadCMS();
let currentLang = cms.settings.defaultLang || "en";
let currentCategory = "skin";
let currentGalleryCat = "all";

const staticLabels = {
  en: {
    navHome: "Home",
    navPhilosophy: "Philosophy",
    navTreatments: "Treatments",
    navGallery: "Results",
    navAbout: "About",
    navStories: "Stories",
    navContact: "Book Consultation",
    treatEyebrow: "Curated Treatments",
    treatHeading: "Refined procedures <em>tailored to you</em>",
    tabSkin: "Collagen & Glow",
    tabInjectables: "Injectables",
    tabContour: "Lifting & Laser",
    galleryEyebrow: "Clinical Portfolio",
    galleryHeading: "Real results &amp; <em>subtle transformations</em>",
    galAll: "All",
    aboutCta: "Schedule Consultation",
    storiesEyebrow: "Patient Stories",
    storiesHeading: "Trusted by patients <em>across the Kingdom</em>",
    bookEyebrow: "Appointments • KSA",
    bookHeading: "Begin your <em>skin journey</em> today",
    bookDesc: "Leave your details below and our medical coordinator in Saudi Arabia will reach out promptly to arrange your private consultation.",
    detailLocLabel: "Locations",
    detailHoursLabel: "Clinic Hours",
    detailDirectLabel: "Saudi Concierge",
    mapTitle: "Al Sondos Clinics • Jeddah",
    mapOpenBtn: "Open in Google Maps ↗",
    formNameLabel: "Full Name",
    formNamePh: "e.g. Sarah Al-Otaibi",
    formPhoneLabel: "Saudi Mobile / WhatsApp",
    formServiceLabel: "Treatment Interest",
    formDateLabel: "Preferred Day",
    formDatePh: "Select a day",
    optConsult: "Comprehensive Aesthetic Consultation",
    optBooster: "Collagen Biostimulator & Skin Booster",
    optBotox: "Natural Facial Botox",
    optFiller: "Lip & Facial Contouring Filler",
    optLaser: "Laser & Skin Rejuvenation",
    formNotesLabel: "City & Notes (Optional)",
    formNotesPh: "Al Sondos Clinics (Jeddah), morning or evening...",
    formSubmit: "Book via WhatsApp",
    footerCopy: "All Copyright <a href=\"https://instagram.com/solimanmedia\" target=\"_blank\" rel=\"noopener\" class=\"copyright-link\">SolimanMedia</a> 2026",
    bookAction: "Book",
    formSuccess: "Opening WhatsApp with your booking details...",
    formError: "Please enter your name, phone number, and preferred day."
  },
  ar: {
    navHome: "الرئيسية",
    navPhilosophy: "الفلسفة",
    navTreatments: "الخدمات",
    navGallery: "معرض الأعمال",
    navAbout: "عن الدكتورة",
    navStories: "تجارب المراجعات",
    navContact: "احجزي استشارتك",
    treatEyebrow: "الخدمات التخصصية",
    treatHeading: "علاجات مختارة بعناية <em>لإبراز جمالكِ</em>",
    tabSkin: "الكولاجين والنضارة",
    tabInjectables: "الحقن والتجميل",
    tabContour: "الشد والليزر",
    galleryEyebrow: "معرض النتائج والأعمال",
    galleryHeading: "نتائج حقيقية <em>تبرز جمالكِ</em>",
    galAll: "الكل",
    aboutCta: "احجزي استشارتك",
    storiesEyebrow: "تجارب حقيقية",
    storiesHeading: "ثقة نعتز بها <em>في أنحاء المملكة</em>",
    bookEyebrow: "حجز المواعيد • السعودية",
    bookHeading: "ابدئي رحلة <em>العناية ببشرتكِ</em> اليوم",
    bookDesc: "اتركي بياناتكِ وسيتواصل معكِ فريق التنسيق الطبي في المملكة لتحديد الموعد الأنسب لكِ.",
    detailLocLabel: "العيادات",
    detailHoursLabel: "ساعات العمل",
    detailDirectLabel: "الحجز السعودي",
    mapTitle: "عيادات السندس التخصصية • جدة",
    mapOpenBtn: "فتح الموقع في خرائط جوجل ↗",
    formNameLabel: "الاسم الكامل",
    formNamePh: "مثال: سارة العتيبي",
    formPhoneLabel: "رقم الجوال السعودي / واتساب",
    formServiceLabel: "الإجراء المطلوب",
    formDateLabel: "اختيار اليوم / التاريخ",
    formDatePh: "اختاري اليوم المناسب",
    optConsult: "استشارة تجميلية شاملة",
    optBooster: "محفزات الكولاجين وإبر النضارة",
    optBotox: "بوتوكس طبيعي للوجه",
    optFiller: "فيلر الشفاه وتنسيق الملامح",
    optLaser: "جلسات الليزر وتجديد البشرة",
    formNotesLabel: "المدينة وملاحظات (اختياري)",
    formNotesPh: "عيادات السندس (جدة)، صباحاً أم مساءً...",
    formSubmit: "احجزي الآن عبر واتساب",
    footerCopy: "All Copyright <a href=\"https://instagram.com/solimanmedia\" target=\"_blank\" rel=\"noopener\" class=\"copyright-link\">SolimanMedia</a> 2026",
    bookAction: "احجزي",
    formSuccess: "جاري تحويلكِ إلى واتساب بتفاصيل الحجز...",
    formError: "يرجى إدخال الاسم ورقم الجوال واختيار اليوم."
  }
};

const htmlEl = document.documentElement;
const langToggle = document.getElementById("langToggle");
const treatmentsList = document.getElementById("treatmentsList");
const tabBtns = document.querySelectorAll(".tab-btn");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileDrawer = document.getElementById("mobileDrawer");
const bookingForm = document.getElementById("bookingForm");
const formFeedback = document.getElementById("formFeedback");
const treatmentSelect = document.getElementById("treatmentSelect");

function populateTreatmentSelect() {
  if (!treatmentSelect) return;
  const isAr = currentLang === "ar";
  const allVisible = [
    ...(cms.treatments.skin || []),
    ...(cms.treatments.injectables || []),
    ...(cms.treatments.contour || [])
  ].filter((t) => t.visible !== false);

  const consultOpt = `<option value="consultation">${isAr ? "استشارة جلدية وتجميلية شاملة" : "Comprehensive Dermatology & Aesthetic Consultation"}</option>`;
  const dynamicOpts = allVisible
    .map((t) => `<option value="${t.id}">${isAr ? t.titleAr : t.titleEn}</option>`)
    .join("");
  treatmentSelect.innerHTML = consultOpt + dynamicOpts;
}

function renderTreatments() {
  const items = (cms.treatments[currentCategory] || []).filter((t) => t.visible !== false);
  const bookLabel = staticLabels[currentLang].bookAction;
  const isAr = currentLang === "ar";

  treatmentsList.innerHTML = items
    .map((item, idx) => {
      const num = String(idx + 1).padStart(2, "0");
      const title = isAr ? item.titleAr : item.titleEn;
      const duration = isAr ? item.durationAr : item.durationEn;
      const desc = isAr ? item.descAr : item.descEn;
      return `
        <div class="treatment-row">
          <span class="treatment-num">${num}</span>
          <div>
            <h3 class="treatment-title">${title}</h3>
            <span class="treatment-duration">${duration}</span>
          </div>
          <p class="treatment-desc">${desc}</p>
          <a href="#booking" class="treatment-book-link" data-preselect="${item.id}">
            ${bookLabel}
          </a>
        </div>
      `;
    })
    .join("");

  treatmentsList.querySelectorAll(".treatment-book-link").forEach((link) => {
    link.addEventListener("click", () => {
      const val = link.getAttribute("data-preselect");
      if (val && treatmentSelect) {
        treatmentSelect.value = val;
      }
    });
  });
}

let gallerySlideIndex = 0;
let galleryAutoTimer = null;

function getVisibleCardsCount() {
  return window.innerWidth <= 980 ? 1 : 3;
}

function updateCarouselPosition() {
  const track = document.getElementById("galleryGrid");
  const dotsEl = document.getElementById("galleryDots");
  if (!track) return;
  const cards = track.querySelectorAll(".gallery-card");
  if (!cards.length) return;

  const perView = getVisibleCardsCount();
  const maxIndex = Math.max(0, cards.length - perView);
  if (gallerySlideIndex > maxIndex) gallerySlideIndex = 0;
  if (gallerySlideIndex < 0) gallerySlideIndex = maxIndex;

  const cardWidth = cards[0].getBoundingClientRect().width;
  const gap = 24;
  const offset = gallerySlideIndex * (cardWidth + gap);
  const dirSign = document.documentElement.dir === "rtl" ? 1 : -1;
  track.style.transform = `translateX(${dirSign * offset}px)`;

  if (dotsEl) {
    dotsEl.querySelectorAll(".gal-dot").forEach((d, i) => {
      d.classList.toggle("active", i === gallerySlideIndex);
    });
  }
}

function startGalleryAutoPlay() {
  stopGalleryAutoPlay();
  galleryAutoTimer = setInterval(() => {
    const track = document.getElementById("galleryGrid");
    if (!track) return;
    const cards = track.querySelectorAll(".gallery-card");
    const maxIndex = Math.max(0, cards.length - getVisibleCardsCount());
    if (maxIndex === 0) return;
    gallerySlideIndex = gallerySlideIndex >= maxIndex ? 0 : gallerySlideIndex + 1;
    updateCarouselPosition();
  }, 3200);
}

function stopGalleryAutoPlay() {
  if (galleryAutoTimer) {
    clearInterval(galleryAutoTimer);
    galleryAutoTimer = null;
  }
}

function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  const dotsEl = document.getElementById("galleryDots");
  if (!grid) return;
  const isAr = currentLang === "ar";
  const items = (cms.gallery || []).filter((g) => currentGalleryCat === "all" || g.category === currentGalleryCat);
  gallerySlideIndex = 0;

  grid.innerHTML = items
    .map((g) => {
      const title = isAr ? g.titleAr : g.titleEn;
      const tag = isAr ? g.tagAr : g.tagEn;
      const hasImg = g.imageSrc && g.imageSrc.trim().length > 0;
      return `
        <article class="gallery-card" data-gal-img="${hasImg ? g.imageSrc : ""}" data-gal-cap="${title}">
          ${
            hasImg
              ? `<img src="${g.imageSrc}" alt="${title}" loading="lazy" />`
              : `<div class="gallery-placeholder">
                  <span>${cms.settings.doctorName}</span>
                  <small>${isAr ? "أضيفي صورة الحالة من لوحة التحكم" : "Upload case photo in Control Panel"}</small>
                </div>`
          }
          <div class="gallery-overlay">
            <span class="gallery-tag">${tag}</span>
            <h3 class="gallery-title">${title}</h3>
          </div>
        </article>
      `;
    })
    .join("");

  if (dotsEl) {
    const maxIndex = Math.max(0, items.length - getVisibleCardsCount());
    dotsEl.innerHTML = Array.from({ length: maxIndex + 1 }, (_, i) =>
      `<button type="button" class="gal-dot ${i === 0 ? "active" : ""}" data-dot="${i}" aria-label="Slide ${i + 1}"></button>`
    ).join("");
    dotsEl.querySelectorAll(".gal-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        gallerySlideIndex = Number(dot.getAttribute("data-dot"));
        updateCarouselPosition();
        startGalleryAutoPlay();
      });
    });
  }

  const modal = document.getElementById("lightboxModal");
  const modalImg = document.getElementById("lightboxImg");
  const modalCap = document.getElementById("lightboxCaption");

  grid.querySelectorAll(".gallery-card").forEach((card) => {
    card.addEventListener("click", () => {
      const src = card.getAttribute("data-gal-img");
      const cap = card.getAttribute("data-gal-cap");
      if (!src) {
        window.open(cms.contact.instagram || "https://www.instagram.com/dr_ranialotify", "_blank", "noopener");
        return;
      }
      modalImg.src = src;
      modalCap.textContent = cap;
      modal.hidden = false;
    });
  });

  requestAnimationFrame(updateCarouselPosition);
  startGalleryAutoPlay();
}

const galPrevBtn = document.getElementById("galPrevBtn");
const galNextBtn = document.getElementById("galNextBtn");
const galleryCarousel = document.getElementById("galleryCarousel");

if (galPrevBtn && galNextBtn) {
  galPrevBtn.addEventListener("click", () => {
    gallerySlideIndex -= 1;
    updateCarouselPosition();
    startGalleryAutoPlay();
  });
  galNextBtn.addEventListener("click", () => {
    gallerySlideIndex += 1;
    updateCarouselPosition();
    startGalleryAutoPlay();
  });
}

if (galleryCarousel) {
  galleryCarousel.addEventListener("mouseenter", stopGalleryAutoPlay);
  galleryCarousel.addEventListener("mouseleave", startGalleryAutoPlay);
}

window.addEventListener("resize", updateCarouselPosition);

document.querySelectorAll(".gal-tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".gal-tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentGalleryCat = btn.getAttribute("data-galcat");
    renderGallery();
  });
});

const lightboxClose = document.getElementById("lightboxClose");
const lightboxModal = document.getElementById("lightboxModal");
if (lightboxClose && lightboxModal) {
  lightboxClose.addEventListener("click", () => (lightboxModal.hidden = true));
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) lightboxModal.hidden = true;
  });
}

const REVIEW_SCREENSHOTS = [
  { src: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728965/wq81wh3hremctjxju5zq.jpg", labelEn: "Google Review • 5.0 ★", labelAr: "تقييم جوجل • ٥.٠ ★" },
  { src: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728965/xicrreur8ixbb28kf8gx.jpg", labelEn: "Google Review • Nose Threads", labelAr: "تقييم جوجل • خيوط الأنف" },
  { src: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728966/wsuhgvec0755zx7zpbbs.jpg", labelEn: "Patient Story • Al Sondos Clinics", labelAr: "تجربة مراجعة • عيادات السندس" },
  { src: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728967/oc32so2evaswxm4abxtd.jpg", labelEn: "Google Review • Local Guide", labelAr: "تقييم جوجل • مرشد محلي" },
  { src: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728967/ugf2mbs0m1g7rarjjivv.jpg", labelEn: "Snapchat Feedback", labelAr: "رسالة سناب شات" },
  { src: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728968/to0evgp7btnztv48key9.jpg", labelEn: "Patient Consultation", labelAr: "استشارة ومتابعة" },
  { src: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728969/vhgvpf0cmmyanokscm1l.jpg", labelEn: "Direct Patient Message", labelAr: "رسالة شكر مباشرة" },
  { src: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728970/q3tyrtzmuku1fv7qn6dm.jpg", labelEn: "Clinic Lounge • Skin Glow", labelAr: "عيادات السندس • نضارة البشرة" }
];

let currentReviewIdx = 0;

function openReviewLightbox(idx) {
  const lb = document.getElementById("reviewLightbox");
  const img = document.getElementById("rlbImg");
  const cap = document.getElementById("rlbCaption");
  if (!lb || !img) return;
  currentReviewIdx = (idx + REVIEW_SCREENSHOTS.length) % REVIEW_SCREENSHOTS.length;
  const activeReviews = (cms.reviews && cms.reviews.length) ? cms.reviews : REVIEW_SCREENSHOTS;
  currentReviewIdx = (idx + activeReviews.length) % activeReviews.length;
  const item = activeReviews[currentReviewIdx];
  img.src = item.src;
  if (cap) cap.textContent = currentLang === "ar" ? item.labelAr : item.labelEn;
  lb.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeReviewLightbox() {
  const lb = document.getElementById("reviewLightbox");
  if (!lb) return;
  lb.hidden = true;
  document.body.style.overflow = "";
}

(function initReviewLightbox() {
  const lb = document.getElementById("reviewLightbox");
  if (!lb) return;
  document.getElementById("rlbClose")?.addEventListener("click", closeReviewLightbox);
  document.getElementById("rlbPrev")?.addEventListener("click", () => openReviewLightbox(currentReviewIdx - 1));
  document.getElementById("rlbNext")?.addEventListener("click", () => openReviewLightbox(currentReviewIdx + 1));
  lb.addEventListener("click", (e) => {
    if (e.target === lb) closeReviewLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeReviewLightbox();
    if (e.key === "ArrowLeft") openReviewLightbox(currentReviewIdx - 1);
    if (e.key === "ArrowRight") openReviewLightbox(currentReviewIdx + 1);
  });
})();

function renderStories() {
  const grid = document.querySelector(".stories-grid");
  if (!grid) return;
  const isAr = currentLang === "ar";
  const activeReviews = (cms.reviews && cms.reviews.length) ? cms.reviews : REVIEW_SCREENSHOTS;
  grid.innerHTML = activeReviews.map((r, idx) => `
    <article class="review-photo-card reveal is-visible" data-review-idx="${idx}" tabindex="0" role="button" aria-label="${isAr ? r.labelAr : r.labelEn}">
      <div class="review-photo-frame">
        <img src="${r.src}" alt="${isAr ? r.labelAr : r.labelEn}" loading="lazy" decoding="async" />
      </div>
      <div class="review-photo-footer">
        <span class="review-badge">${isAr ? r.labelAr : r.labelEn}</span>
        <span class="review-zoom-hint">${isAr ? "تكبير ↗" : "View ↗"}</span>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".review-photo-card").forEach((card) => {
    card.addEventListener("click", () => openReviewLightbox(Number(card.dataset.reviewIdx)));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openReviewLightbox(Number(card.dataset.reviewIdx));
      }
    });
  });
}

function renderSocialLinks() {
  const container = document.getElementById("clinicSocialLinks");
  if (!container) return;
  const c = cms.contact;
  const links = [
    { label: "WhatsApp", url: c.whatsappDigits ? `https://wa.me/${c.whatsappDigits}` : "" },
    { label: "Instagram", url: c.instagram },
    { label: "TikTok", url: c.tiktok },
    { label: "Snapchat", url: c.snapchat },
    { label: "X / Twitter", url: c.twitter },
    { label: "Google Maps", url: c.mapsUrl }
  ].filter((item) => item.url && item.url.trim().length > 8);

  container.innerHTML = links
    .map((l) => `<a href="${l.url}" target="_blank" rel="noopener" class="clinic-social-pill">${l.label}</a>`)
    .join("");
}

function applyCMSAndLanguage(lang) {
  cms = loadCMS();
  currentLang = lang;
  const isAr = lang === "ar";

  htmlEl.lang = lang;
  htmlEl.dir = isAr ? "rtl" : "ltr";
  document.body.setAttribute("data-theme", cms.settings.themePreset || "obsidian-gold");

  // Static UI labels
  const dict = staticLabels[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key]) el.innerHTML = dict[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.setAttribute("placeholder", dict[key]);
  });

  // Dynamic CMS fields
  document.querySelectorAll(".brand-name, .signature-name, .about-badge-title").forEach((el) => {
    el.textContent = cms.settings.doctorName;
  });
  const brandSubEl = document.querySelector("[data-i18n='brandSub']");
  if (brandSubEl) brandSubEl.textContent = isAr ? cms.settings.brandSubAr : cms.settings.brandSubEn;

  const portrait = cms.settings.portraitSrc || "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728959/vr1fxg1zkoz8ph52uggs.png";
  const heroImg = document.querySelector(".hero-portrait-img");
  const aboutImg = document.querySelector(".about-portrait");
  if (heroImg) heroImg.src = portrait;
  if (aboutImg) aboutImg.src = portrait;

  // Hero
  document.querySelector(".signature-role").textContent = isAr ? cms.hero.roleAr : cms.hero.roleEn;
  document.querySelector(".hero-title").innerHTML = isAr ? cms.hero.titleAr : cms.hero.titleEn;
  document.querySelector(".hero-subtitle").textContent = isAr ? cms.hero.subtitleAr : cms.hero.subtitleEn;
  document.querySelector(".hero-cta-row .btn-gold-pill span").textContent = isAr ? cms.hero.ctaAr : cms.hero.ctaEn;
  document.querySelector(".hero-cta-row .btn-ghost-link").textContent = isAr ? cms.hero.secondaryAr : cms.hero.secondaryEn;

  const statNums = document.querySelectorAll(".footnote-num");
  const statLabels = document.querySelectorAll(".footnote-label");
  if (statNums[0]) statNums[0].textContent = cms.hero.stat1Num;
  if (statLabels[0]) statLabels[0].textContent = isAr ? cms.hero.stat1LabelAr : cms.hero.stat1LabelEn;
  if (statNums[1]) statNums[1].textContent = cms.hero.stat2Num;
  if (statLabels[1]) statLabels[1].textContent = isAr ? cms.hero.stat2LabelAr : cms.hero.stat2LabelEn;

  // Philosophy
  document.querySelector("#philosophy .eyebrow").textContent = isAr ? cms.philosophy.eyebrowAr : cms.philosophy.eyebrowEn;
  document.querySelector("#philosophy .section-heading").innerHTML = isAr ? cms.philosophy.headingAr : cms.philosophy.headingEn;
  document.querySelector("#philosophy .editorial-body p").textContent = isAr ? cms.philosophy.descAr : cms.philosophy.descEn;

  const pillarCards = document.querySelectorAll(".pillar-item");
  cms.philosophy.pillars.forEach((p, idx) => {
    if (!pillarCards[idx]) return;
    pillarCards[idx].querySelector(".pillar-index").textContent = p.num;
    pillarCards[idx].querySelector("h3").textContent = isAr ? p.titleAr : p.titleEn;
    pillarCards[idx].querySelector("p").textContent = isAr ? p.descAr : p.descEn;
  });

  // About
  document.querySelector(".about-badge-sub").textContent = isAr ? cms.about.badgeAr : cms.about.badgeEn;
  document.querySelector("#about .eyebrow").textContent = isAr ? cms.about.eyebrowAr : cms.about.eyebrowEn;
  document.querySelector("#about .section-heading").innerHTML = isAr ? cms.about.headingAr : cms.about.headingEn;
  document.querySelector(".about-lead").textContent = isAr ? cms.about.p1Ar : cms.about.p1En;
  document.querySelector(".about-text").textContent = isAr ? cms.about.p2Ar : cms.about.p2En;
  const creds = document.querySelectorAll(".credentials-list li");
  if (creds[0]) creds[0].textContent = isAr ? cms.about.cred1Ar : cms.about.cred1En;
  if (creds[1]) creds[1].textContent = isAr ? cms.about.cred2Ar : cms.about.cred2En;
  if (creds[2]) creds[2].textContent = isAr ? cms.about.cred3Ar : cms.about.cred3En;

  // Contact
  document.getElementById("cmsLocations").textContent = isAr ? cms.contact.locationsAr : cms.contact.locationsEn;
  document.getElementById("cmsHours").textContent = isAr ? cms.contact.hoursAr : cms.contact.hoursEn;
  document.getElementById("cmsPhone").textContent = cms.contact.phoneDisplay;

  langToggle.querySelector(".lang-label").textContent = lang === "en" ? "عربي" : "EN";
  populateTreatmentSelect();
  renderTreatments();
  renderGallery();
  renderStories();
  renderSocialLinks();
}

langToggle.addEventListener("click", () => {
  applyCMSAndLanguage(currentLang === "en" ? "ar" : "en");
});

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabBtns.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    currentCategory = btn.getAttribute("data-category");
    renderTreatments();
  });
});

mobileMenuBtn.addEventListener("click", () => {
  const isOpen = mobileDrawer.classList.toggle("open");
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
});

mobileDrawer.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    mobileDrawer.classList.remove("open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    mobileDrawer.setAttribute("aria-hidden", "true");
  });
});

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("patientName").value.trim();
  const phone = document.getElementById("patientPhone").value.trim();
  const dateVal = document.getElementById("patientDate").value;
  const treatment = treatmentSelect.value;
  const treatmentLabel = treatmentSelect.options[treatmentSelect.selectedIndex]?.text || treatment;
  const notes = document.getElementById("patientNotes").value.trim();

  if (!name || phone.length < 7 || !dateVal) {
    formFeedback.textContent = staticLabels[currentLang].formError;
    return;
  }

  const formattedDay = new Date(dateVal + "T00:00:00").toLocaleDateString(
    currentLang === "ar" ? "ar-SA" : "en-US",
    { weekday: "long", year: "numeric", month: "short", day: "numeric" }
  );

  // Save to Admin Dashboard Inbox
  addBooking({ name, phone, date: formattedDay, treatment: treatmentLabel, notes });

  // Format clean, structured WhatsApp message
  const waLines = [
    `*طلب حجز جديد — ${cms.settings.doctorName}*`,
    `───────────────`,
    `👤 *الاسم:* ${name}`,
    `📱 *رقم الجوال:* ${phone}`,
    `✨ *الخدمة:* ${treatmentLabel}`,
    `📅 *اليوم المفضل:* ${formattedDay}`
  ];
  if (notes) waLines.push(`📝 *ملاحظات:* ${notes}`);

  const waUrl = `https://wa.me/${cms.contact.whatsappDigits}?text=${encodeURIComponent(waLines.join("\n"))}`;

  if (cms.contact.bookingMode === "whatsapp" || cms.contact.bookingMode === "both") {
    window.open(waUrl, "_blank", "noopener");
  }

  formFeedback.innerHTML = `${staticLabels[currentLang].formSuccess} <a href="${waUrl}" target="_blank" rel="noopener" style="text-decoration:underline; margin-inline-start:6px;">WhatsApp ↗</a>`;
  bookingForm.reset();
  if (patientDateInput) patientDateInput.value = "";
  if (patientDateText) patientDateText.textContent = staticLabels[currentLang].formDatePh;
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Ensure all sections are visible even on fast programmatic scrolls
setTimeout(() => {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
}, 300);

// Live sync if Admin Panel is open in another tab
window.addEventListener("storage", (e) => {
  if (e.key === CMS_STORAGE_KEY) {
    // Custom Luxury Dark & Gold Calendar Picker
const patientDateInput = document.getElementById("patientDate");
const patientDateBtn = document.getElementById("patientDateBtn");
const patientDateText = document.getElementById("patientDateText");
const customCalendar = document.getElementById("customCalendar");
const calMonthLabel = document.getElementById("calMonthLabel");
const calWeekdays = document.getElementById("calWeekdays");
const calDays = document.getElementById("calDays");
const calPrevMonth = document.getElementById("calPrevMonth");
const calNextMonth = document.getElementById("calNextMonth");

let calViewDate = new Date();
calViewDate.setDate(1);

function renderCustomCalendar() {
  if (!customCalendar || !calDays || !calMonthLabel || !calWeekdays) return;
  const isAr = currentLang === "ar";
  const locale = isAr ? "ar-SA" : "en-US";

  calMonthLabel.textContent = calViewDate.toLocaleDateString(locale, { month: "long", year: "numeric" });

  const weekdays = isAr
    ? ["أحد", "إثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"]
    : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  calWeekdays.innerHTML = weekdays.map((w) => `<span>${w}</span>`).join("");

  const year = calViewDate.getFullYear();
  const month = calViewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let html = "";
  for (let i = 0; i < firstDay; i++) {
    html += `<span></span>`;
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const cellDate = new Date(year, month, d);
    const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const isPast = cellDate < today;
    const isSelected = patientDateInput && patientDateInput.value === iso;
    html += `<button type="button" class="cal-day-btn ${isSelected ? "selected" : ""}" data-iso="${iso}" ${isPast ? "disabled" : ""}>${d}</button>`;
  }
  calDays.innerHTML = html;

  calDays.querySelectorAll(".cal-day-btn:not(:disabled)").forEach((btn) => {
    btn.addEventListener("click", () => {
      const iso = btn.getAttribute("data-iso");
      patientDateInput.value = iso;
      const formatted = new Date(iso + "T00:00:00").toLocaleDateString(locale, {
        weekday: "short",
        month: "short",
        day: "numeric"
      });
      patientDateText.textContent = formatted;
      customCalendar.hidden = true;
      patientDateBtn.setAttribute("aria-expanded", "false");
    });
  });
}

if (patientDateBtn && customCalendar) {
  patientDateBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const willOpen = customCalendar.hidden;
    customCalendar.hidden = !willOpen;
    patientDateBtn.setAttribute("aria-expanded", String(willOpen));
    if (willOpen) renderCustomCalendar();
  });

  calPrevMonth.addEventListener("click", (e) => {
    e.stopPropagation();
    calViewDate.setMonth(calViewDate.getMonth() - 1);
    renderCustomCalendar();
  });

  calNextMonth.addEventListener("click", (e) => {
    e.stopPropagation();
    calViewDate.setMonth(calViewDate.getMonth() + 1);
    renderCustomCalendar();
  });

  document.addEventListener("click", (e) => {
    if (!customCalendar.hidden && !e.target.closest(".date-picker-group")) {
      customCalendar.hidden = true;
      patientDateBtn.setAttribute("aria-expanded", "false");
    }
  });
}

applyCMSAndLanguage(currentLang);

// Hydrate live CMS from Firebase if configured
if (typeof fetchCMSFromFirebase === "function") {
  fetchCMSFromFirebase().then((remoteCms) => {
    if (remoteCms) {
      localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(remoteCms));
      applyCMSAndLanguage(currentLang);
    }
  });
}
  }
});

// Custom Luxury Dark & Gold Calendar Picker
const patientDateInput = document.getElementById("patientDate");
const patientDateBtn = document.getElementById("patientDateBtn");
const patientDateText = document.getElementById("patientDateText");
const customCalendar = document.getElementById("customCalendar");
const calMonthLabel = document.getElementById("calMonthLabel");
const calWeekdays = document.getElementById("calWeekdays");
const calDays = document.getElementById("calDays");
const calPrevMonth = document.getElementById("calPrevMonth");
const calNextMonth = document.getElementById("calNextMonth");

let calViewDate = new Date();
calViewDate.setDate(1);

function renderCustomCalendar() {
  if (!customCalendar || !calDays || !calMonthLabel || !calWeekdays) return;
  const isAr = currentLang === "ar";
  const locale = isAr ? "ar-SA" : "en-US";

  calMonthLabel.textContent = calViewDate.toLocaleDateString(locale, { month: "long", year: "numeric" });

  const weekdays = isAr
    ? ["أحد", "إثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"]
    : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  calWeekdays.innerHTML = weekdays.map((w) => `<span>${w}</span>`).join("");

  const year = calViewDate.getFullYear();
  const month = calViewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let html = "";
  for (let i = 0; i < firstDay; i++) {
    html += `<span></span>`;
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const cellDate = new Date(year, month, d);
    const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const isPast = cellDate < today;
    const isSelected = patientDateInput && patientDateInput.value === iso;
    html += `<button type="button" class="cal-day-btn ${isSelected ? "selected" : ""}" data-iso="${iso}" ${isPast ? "disabled" : ""}>${d}</button>`;
  }
  calDays.innerHTML = html;

  calDays.querySelectorAll(".cal-day-btn:not(:disabled)").forEach((btn) => {
    btn.addEventListener("click", () => {
      const iso = btn.getAttribute("data-iso");
      patientDateInput.value = iso;
      const formatted = new Date(iso + "T00:00:00").toLocaleDateString(locale, {
        weekday: "short",
        month: "short",
        day: "numeric"
      });
      patientDateText.textContent = formatted;
      customCalendar.hidden = true;
      patientDateBtn.setAttribute("aria-expanded", "false");
    });
  });
}

if (patientDateBtn && customCalendar) {
  patientDateBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const willOpen = customCalendar.hidden;
    customCalendar.hidden = !willOpen;
    patientDateBtn.setAttribute("aria-expanded", String(willOpen));
    if (willOpen) renderCustomCalendar();
  });

  calPrevMonth.addEventListener("click", (e) => {
    e.stopPropagation();
    calViewDate.setMonth(calViewDate.getMonth() - 1);
    renderCustomCalendar();
  });

  calNextMonth.addEventListener("click", (e) => {
    e.stopPropagation();
    calViewDate.setMonth(calViewDate.getMonth() + 1);
    renderCustomCalendar();
  });

  document.addEventListener("click", (e) => {
    if (!customCalendar.hidden && !e.target.closest(".date-picker-group")) {
      customCalendar.hidden = true;
      patientDateBtn.setAttribute("aria-expanded", "false");
    }
  });
}

applyCMSAndLanguage(currentLang);

// Hydrate live CMS from Firebase if configured
if (typeof fetchCMSFromFirebase === "function") {
  fetchCMSFromFirebase().then((remoteCms) => {
    if (remoteCms) {
      localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(remoteCms));
      applyCMSAndLanguage(currentLang);
    }
  });
}
