/* ============================================================
   DR. RANIA LOTFY — Shared CMS Data Store (LocalStorage + Defaults)
   ============================================================ */

const CMS_STORAGE_KEY = "dr_rania_lotfi_cms_v8";
const BOOKINGS_STORAGE_KEY = "dr_rania_lotfi_bookings_v1";

const DEFAULT_CMS = {
  settings: {
    doctorName: "DR. RANIA LOTFY",
    brandSubEn: "DERMATOLOGY & AESTHETICS • KSA",
    brandSubAr: "طب الجلدية والتجميل • السعودية",
    defaultLang: "en",
    themePreset: "obsidian-gold",
    adminPin: "RL@2026#KSA!",
    portraitSrc: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728959/vr1fxg1zkoz8ph52uggs.png"
  },
  hero: {
    roleEn: "Dermatology & Aesthetic Medicine • Al Sondos Clinics, Jeddah",
    roleAr: "أخصائية طب الجلدية والتجميل • عيادات السندس، جدة",
    titleEn: "Renewed radiance <br />sculpted with <em>clarity</em><br />and clinical grace.",
    titleAr: "جمالكِ يتجدد <br />بدقةٍ <em>طبية</em><br />وإشراقةٍ طبيعية.",
    subtitleEn: "Private dermatology, collagen biostimulation, and skin-first aesthetic consultations with Dr. Rania Lotfy in Saudi Arabia.",
    subtitleAr: "استشارات جلدية وتجميلية خاصة مع د. رانيا لطفي في المملكة العربية السعودية لتحفيز الكولاجين ونضارة البشرة.",
    ctaEn: "Book Consultation",
    ctaAr: "احجزي استشارتك",
    secondaryEn: "Explore Treatments",
    secondaryAr: "استكشفي العلاجات",
    stat1Num: "+16",
    stat1LabelEn: "Years of Experience in Dermatology",
    stat1LabelAr: "عاماً خبرة بالجلدية والتجميل",
    stat2Num: "KSA",
    stat2LabelEn: "Al Sondos Clinics",
    stat2LabelAr: "عيادات السندس • جدة"
  },
  philosophy: {
    eyebrowEn: "Clinical Philosophy",
    eyebrowAr: "الفلسفة الطبية",
    headingEn: "Lasting beauty <em>begins with healthy skin</em> — never quick fixes.",
    headingAr: "الجمال الدائم <em>يبدأ من صحة البشرة</em> — بعيداً عن الحلول المؤقتة.",
    descEn: "At Dr. Rania Lotfy's clinics in Al Sondos Clinics in Jeddah, every treatment plan starts with deep skin diagnostics and collagen preservation for luminous, natural-looking longevity.",
    descAr: "في عيادات د. رانيا لطفي بعيادات السندس، جدة، نبدأ بتشخيص دقيق للبشرة والحفاظ على الكولاجين الطبيعي لنتائج مشرقة تدوم.",
    pillars: [
      {
        num: "01",
        titleEn: "Collagen First",
        titleAr: "الكولاجين أولاً",
        descEn: "Biostimulators and skin boosters that rebuild your skin's own firmness and natural bounce.",
        descAr: "محفزات الكولاجين وإبر النضارة التي تعيد للبشرة تماسكها ومرونتها الطبيعية."
      },
      {
        num: "02",
        titleEn: "SFDA & FDA Standards",
        titleAr: "معايير SFDA و FDA",
        descEn: "Exclusively authentic European and US injectables approved by the Saudi Food & Drug Authority.",
        descAr: "مواد حقن أصلية معتمدة من هيئة الغذاء والدواء السعودية والعالمية."
      },
      {
        num: "03",
        titleEn: "Tailored for KSA",
        titleAr: "مصممة لمناخ المملكة",
        descEn: "Hydration and pigmentation protocols specifically calibrated for the Kingdom's climate.",
        descAr: "بروتوكولات ترطيب وتوحيد لون مخصصة لطبيعة البشرة في الخليج."
      }
    ]
  },
  about: {
    badgeEn: "Master's in Non-Surgical Aesthetics",
    badgeAr: "ماجستير التجميل اللاجراحي",
    eyebrowEn: "Meet Dr. Rania Lotfy",
    eyebrowAr: "عن الدكتورة رانيا لطفي",
    headingEn: "16 years of dermatology expertise, <em>guided by artistry</em>",
    headingAr: "١٦ عاماً من الخبرة في <em>الجلدية والتجميل</em> اللاجراحي",
    p1En: "Dr. Rania Lotfy holds a Master's Degree in Non-Surgical Aesthetic Medicine with over 16 years of specialized clinical experience in dermatology and aesthetic rejuvenation.",
    p1Ar: "د. رانيا لطفي حاصلة على ماجستير التجميل اللاجراحي، وتمتلك خبرة تمتد لأكثر من ١٦ عاماً في طب الجلدية والتجميل الطبي غير الجراحي.",
    p2En: "Her practice brings together advanced injectables—threads, Botox, fillers, and collagen biostimulators—with premier lifting and laser technologies including Ultherapy, Ultraformer, cold peels, and skin lifting boosters.",
    p2Ar: "تجمع في جلساتها بين تقنيات الحقن المتقدمة كالخيوط التجميلية والبوتوكس والفيلر ومحفزات الكولاجين، وأحدث أجهزة الليزر والالترافورمر والألثيرا وعلاج البشرة والتقشير البارد وإبر الشد والنضارة.",
    cred1En: "Master's Degree in Non-Surgical Aesthetic Medicine",
    cred1Ar: "ماجستير التجميل اللاجراحي",
    cred2En: "16+ Years of Experience in Dermatology & Aesthetic Procedures",
    cred2Ar: "خبرة ١٦ عاماً في طب الجلدية والتجميل",
    cred3En: "Expert in Threads, Botox, Fillers, Collagen, Laser, Ultraformer & Ultherapy",
    cred3Ar: "متخصصة في الخيوط، البوتوكس، الفيلر، محفزات الكولاجين، الليزر، الالترافورمر والألثيرا"
  },
  treatments: {
    skin: [
      {
        id: "t-skin-1",
        visible: true,
        optionValue: "t-skin-1",
        titleEn: "Lifting & Radiance Boosters",
        titleAr: "إبر الشد والنضارة",
        durationEn: "35 min • Firmness & glow",
        durationAr: "٣٥ دقيقة • شد وإشراقة",
        descEn: "Targeted skin lifting and hydration boosters that restore elasticity and luminous texture.",
        descAr: "جلسات إبر الشد والنضارة لإعادة الحيوية والتماسك والإشراقة الطبيعية للبشرة."
      },
      {
        id: "t-skin-2",
        visible: true,
        optionValue: "t-skin-2",
        titleEn: "Medical Cold Peel",
        titleAr: "التقشير البارد",
        durationEn: "30 min • Even skin tone",
        durationAr: "٣٠ دقيقة • توحيد اللون",
        descEn: "Safe clinical cold peel calibrated to treat pigmentation, melasma, and dullness gently.",
        descAr: "تقشير طبي بارد وآمن لعلاج التصبغات والكلف وتوحيد لون البشرة بدون تهيج."
      },
      {
        id: "t-skin-3",
        visible: true,
        optionValue: "t-skin-3",
        titleEn: "Clinical Skin Treatments",
        titleAr: "علاج البشرة والمشاكل الجلدية",
        durationEn: "35 min • Tailored care",
        durationAr: "٣٥ دقيقة • خطة مخصصة",
        descEn: "Comprehensive dermatological protocols for acne, scars, pores, and overall skin health.",
        descAr: "بروتوكولات علاجية متكاملة لمشاكل البشرة وحب الشباب والمسام واستعادة نضارتها."
      }
    ],
    injectables: [
      {
        id: "t-inj-1",
        visible: true,
        optionValue: "t-inj-1",
        titleEn: "Aesthetic Lifting Threads",
        titleAr: "الخيوط التجميلية للشد",
        durationEn: "40 min • Non-surgical lift",
        durationAr: "٤٠ دقيقة • شد بدون جراحة",
        descEn: "Precision non-surgical thread lifting for facial contours, jawline, and midface support.",
        descAr: "شد ورفع ملامح الوجه وخط الفك بالخيوط التجميلية بنتائج فورية وطبيعية."
      },
      {
        id: "t-inj-2",
        visible: true,
        optionValue: "t-inj-2",
        titleEn: "Botox (Expression & Wrinkles)",
        titleAr: "البوتوكس الطبي للتجاعيد",
        durationEn: "20 min • Zero downtime",
        durationAr: "٢٠ دقيقة • بدون فترة نقاهة",
        descEn: "Soft, balanced Botox for forehead, frown, and eye lines while keeping natural expression.",
        descAr: "حقن البوتوكس بدقة عالية لعلاج خطوط الجبهة وحول العين مع الحفاظ على التعبير الطبيعي."
      },
      {
        id: "t-inj-3",
        visible: true,
        optionValue: "t-inj-3",
        titleEn: "Dermal Fillers (Lips, Under-Eye & Contour)",
        titleAr: "الفيلر (الشفاه، تحت العين، وتحديد الوجه)",
        durationEn: "35 min • Immediate harmony",
        durationAr: "٣٥ دقيقة • تناسق فوري",
        descEn: "Natural lip artistry, tear-trough brightening, and jawline/cheek harmonization.",
        descAr: "فيلر الشفاه وتحت العين وتحديد الفك والوجنتين بأعلى معايير الأمان."
      },
      {
        id: "t-inj-4",
        visible: true,
        optionValue: "t-inj-4",
        titleEn: "Collagen Biostimulators",
        titleAr: "محفزات الكولاجين",
        durationEn: "35 min • Long-term renewal",
        durationAr: "٣٥ دقيقة • تجديد طبيعي",
        descEn: "Stimulates natural collagen production to rebuild skin density, firmness, and youthfulness.",
        descAr: "تنشيط إنتاج الكولاجين الطبيعي لشد البشرة وتعزيز امتلائها وتماسكها."
      }
    ],
    contour: [
      {
        id: "t-con-1",
        visible: true,
        optionValue: "t-con-1",
        titleEn: "Ultherapy Skin Lifting",
        titleAr: "جهاز الألثيرا (Ultherapy)",
        durationEn: "50 min • Deep ultrasound lift",
        durationAr: "٥٠ دقيقة • شد عميق",
        descEn: "FDA-cleared micro-focused ultrasound lifting for brow, jawline, chin, and neck.",
        descAr: "تقنية الموجات فوق الصوتية المركزة لشد الوجه والرقبة والحاجب بدون جراحة."
      },
      {
        id: "t-con-2",
        visible: true,
        optionValue: "t-con-2",
        titleEn: "Ultraformer Contouring & Lifting",
        titleAr: "جهاز الالترافورمر (Ultraformer)",
        durationEn: "45 min • Tightening & sculpting",
        durationAr: "٤٥ دقيقة • شد ونحت",
        descEn: "High-intensity focused ultrasound for crisp jawline definition and non-surgical tightening.",
        descAr: "شد البشرة وتحديد خط الفك واللغلوغ بدقة عالية وبدون فترة نقاهة."
      },
      {
        id: "t-con-3",
        visible: true,
        optionValue: "t-con-3",
        titleEn: "Laser Hair Removal",
        titleAr: "ليزر إزالة الشعر",
        durationEn: "25 min • Cooling & gentle",
        durationAr: "٢٥ دقيقة • تبريد مريح وآمن",
        descEn: "Medical-grade laser hair removal calibrated for all skin tones with advanced cooling comfort.",
        descAr: "إزالة الشعر بالليزر الطبي بأحدث أجهزة التبريد المريحة والآمنة لجميع أنواع البشرة."
      },
      {
        id: "t-con-4",
        visible: true,
        optionValue: "t-con-4",
        titleEn: "Pigmentation & Melasma Laser",
        titleAr: "ليزر التصبغات",
        durationEn: "30 min • Even radiant tone",
        durationAr: "٣٠ دقيقة • توحيد وتفتيح اللون",
        descEn: "Targeted Q-switched and toning laser sessions to fade melasma, sun spots, and dark patches.",
        descAr: "جلسات ليزر متخصصة لعلاج التصبغات والكلف وآثار الشمس وتوحيد لون البشرة."
      },
      {
        id: "t-con-5",
        visible: true,
        optionValue: "t-con-5",
        titleEn: "Face & Eyebrow Laser Bleaching",
        titleAr: "خدمات التشقير للوجه والحواجب",
        durationEn: "20 min • Fine hair lightening",
        durationAr: "٢٠ دقيقة • تشقير ناعم بالليزر",
        descEn: "Gentle laser bleaching for fine facial peach fuzz and eyebrows without irritation or thick regrowth.",
        descAr: "تشقير آمن ولطيف لوبر الوجه والحواجب بالليزر بدون تهيج أو تحفيز لنمو الشعر."
      },
      {
        id: "t-con-6",
        visible: true,
        optionValue: "t-con-6",
        titleEn: "Fractional CO2 Laser",
        titleAr: "ليزر الفراكشنال",
        durationEn: "35 min • Pores & scars renewal",
        durationAr: "٣٥ دقيقة • المسام والندبات",
        descEn: "Precision fractional laser resurfacing for acne scars, enlarged pores, and smoother skin texture.",
        descAr: "ليزر الفراكشنال لتجديد سطح البشرة وعلاج آثار حب الشباب والمسام الواسعة."
      }
    ]
  },
  reviews: [
    { src: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728965/wq81wh3hremctjxju5zq.jpg", labelEn: "Google Review • 5.0 ★", labelAr: "تقييم جوجل • ٥.٠ ★" },
    { src: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728965/xicrreur8ixbb28kf8gx.jpg", labelEn: "Google Review • Nose Threads", labelAr: "تقييم جوجل • خيوط الأنف" },
    { src: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728966/wsuhgvec0755zx7zpbbs.jpg", labelEn: "Patient Story • Al Sondos", labelAr: "تجربة مراجعة • عيادات السندس" },
    { src: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728967/oc32so2evaswxm4abxtd.jpg", labelEn: "Google Review • Local Guide", labelAr: "تقييم جوجل • مرشد محلي" },
    { src: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728967/ugf2mbs0m1g7rarjjivv.jpg", labelEn: "Snapchat Feedback", labelAr: "رسالة سناب شات" },
    { src: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728968/to0evgp7btnztv48key9.jpg", labelEn: "Patient Consultation", labelAr: "استشارة ومتابعة" },
    { src: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728969/vhgvpf0cmmyanokscm1l.jpg", labelEn: "Direct Patient Message", labelAr: "رسالة شكر مباشرة" },
    { src: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728970/q3tyrtzmuku1fv7qn6dm.jpg", labelEn: "Clinic Lounge • Skin Glow", labelAr: "عيادات السندس • نضارة البشرة" }
  ],
  stories: [
    {
      id: "s-1",
      quoteEn: "\"Dr. Rania Lotfy recommended collagen biostimulation with a skin booster—my skin at Al Sondos Clinics has never looked this firm and luminous.\"",
      quoteAr: "\"د. رانيا لطفي رشحت لي تحفيز الكولاجين مع جلسة نضارة، وبشرتي في عيادات السندس أصبحت أكثر تماسكاً وإشراقاً.\"",
      authorEn: "Aljohara S.",
      authorAr: "الجوهرة س.",
      tagEn: "Jeddah • Collagen & Glow",
      tagAr: "جدة • كولاجين ونضارة"
    },
    {
      id: "s-2",
      quoteEn: "\"Her touch is so gentle and honest. She explained every detail calmly and my Botox results look completely natural.\"",
      quoteAr: "\"لمستها خفيفة وصادقة جداً. شرحت كل تفصيلة بهدوء ونتيجة البوتوكس طبيعية تماماً.\"",
      authorEn: "Lama A.",
      authorAr: "لمى ع.",
      tagEn: "Jeddah • Soft Botox",
      tagAr: "جدة • بوتوكس ناعم"
    },
    {
      id: "s-3",
      quoteEn: "\"Spotless clinic, authentic products, and attentive follow-up. Dr. Rania truly cares about long-term skin health.\"",
      quoteAr: "\"عيادة راقية ومواد أصلية ومتابعة مستمرة بعد الجلسة. د. رانيا تهتم بصحة البشرة فعلاً.\"",
      authorEn: "Noura K.",
      authorAr: "نورة خ.",
      tagEn: "Jeddah • Laser Toning",
      tagAr: "جدة • ليزر النضارة"
    }
  ],
  contact: {
    locationsEn: "Al Sondos Clinics — Al Fayha, Jeddah",
    locationsAr: "عيادات السندس التخصصية — حي الفيحاء، جدة",
    hoursEn: "Saturday – Thursday | 1:00 PM – 10:00 PM",
    hoursAr: "السبت – الخميس | ١ ظهراً – ١٠ مساءً",
    phoneDisplay: "+966 56 646 2025",
    whatsappDigits: "966566462025",
    bookingMode: "whatsapp",
    instagram: "https://www.instagram.com/dr_ranialotify",
    tiktok: "https://www.tiktok.com/@dr.ranialotfy",
    snapchat: "https://snapchat.com/t/MhU47djK",
    twitter: "https://x.com/DrRanialotfy",
    mapsUrl: ""
  },
  gallery: [
    {
      id: "g-1",
      category: "injectables",
      imageSrc: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728960/kwfvheqhdlxycyyzsiy7.jpg",
      titleEn: "Natural Lip Filler — Before & After",
      titleAr: "فيلر الشفاه بلمسة طبيعية — قبل وبعد",
      tagEn: "Lip Artistry",
      tagAr: "فيلر الشفاه"
    },
    {
      id: "g-2",
      category: "injectables",
      imageSrc: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728961/jblb47li3ffiauk2twmw.jpg",
      titleEn: "Under-Eye Tear Trough Filler",
      titleAr: "نتيجة حقن الفيلر تحت العين",
      tagEn: "Under-Eye",
      tagAr: "تحت العين"
    },
    {
      id: "g-3",
      category: "injectables",
      imageSrc: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728962/jcm3pajivnjfqh9nmvbo.jpg",
      titleEn: "Lip Contour & Volume Balance",
      titleAr: "حقن فيلر شفايف وتحديد الكونتور",
      tagEn: "Lip Filler",
      tagAr: "فيلر شفايف"
    },
    {
      id: "g-4",
      category: "skin",
      imageSrc: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728963/mz1472xeffzrg5lc7ofe.jpg",
      titleEn: "Forehead Expression Botox",
      titleAr: "بوتوكس الجبهة — قبل وبعد",
      tagEn: "Soft Botox",
      tagAr: "بوتوكس الجبهة"
    },
    {
      id: "g-5",
      category: "injectables",
      imageSrc: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728963/h0i2ispcioigftkevfuo.jpg",
      titleEn: "Lip Hydration & Gloss Definition",
      titleAr: "ترطيب وتحديد الشفاه بالفيلر",
      tagEn: "Lip Hydration",
      tagAr: "توريد وترطيب"
    },
    {
      id: "g-6",
      category: "contour",
      imageSrc: "https://res.cloudinary.com/ccnaucox/image/upload/f_auto,q_auto/v1796728964/udhvyf8egxukeywumyx2.jpg",
      titleEn: "Forehead Wrinkles Botox",
      titleAr: "علاج تجاعيد الجبهة بالبوتوكس",
      tagEn: "Botox Care",
      tagAr: "علاج التجاعيد"
    }
  ]
};

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function loadCMS() {
  try {
    const raw = localStorage.getItem(CMS_STORAGE_KEY);
    if (!raw) return deepClone(DEFAULT_CMS);
    const parsed = JSON.parse(raw);
    return {
      settings: { ...DEFAULT_CMS.settings, ...(parsed.settings || {}) },
      hero: { ...DEFAULT_CMS.hero, ...(parsed.hero || {}) },
      philosophy: {
        ...DEFAULT_CMS.philosophy,
        ...(parsed.philosophy || {}),
        pillars: Array.isArray(parsed.philosophy?.pillars) ? parsed.philosophy.pillars : deepClone(DEFAULT_CMS.philosophy.pillars)
      },
      about: { ...DEFAULT_CMS.about, ...(parsed.about || {}) },
      treatments: {
        skin: Array.isArray(parsed.treatments?.skin) ? parsed.treatments.skin : deepClone(DEFAULT_CMS.treatments.skin),
        injectables: Array.isArray(parsed.treatments?.injectables) ? parsed.treatments.injectables : deepClone(DEFAULT_CMS.treatments.injectables),
        contour: Array.isArray(parsed.treatments?.contour) ? parsed.treatments.contour : deepClone(DEFAULT_CMS.treatments.contour)
      },
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : deepClone(DEFAULT_CMS.reviews),
      stories: Array.isArray(parsed.stories) ? parsed.stories : deepClone(DEFAULT_CMS.stories),
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : deepClone(DEFAULT_CMS.gallery),
      contact: { ...DEFAULT_CMS.contact, ...(parsed.contact || {}) }
    };
  } catch (e) {
    return deepClone(DEFAULT_CMS);
  }
}

function saveCMS(data) {
  localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(data));
  if (typeof saveCMSToFirebase === "function") {
    saveCMSToFirebase(data);
  }
}

function resetCMS() {
  localStorage.removeItem(CMS_STORAGE_KEY);
  return deepClone(DEFAULT_CMS);
}

function loadBookings() {
  try {
    const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveBookings(list) {
  localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(list));
}

function addBooking(entry) {
  const list = loadBookings();
  const item = {
    id: "bk-" + Date.now(),
    createdAt: new Date().toISOString(),
    status: "new",
    ...entry
  };
  list.unshift(item);
  saveBookings(list);
  if (typeof addBookingToFirebase === "function") {
    addBookingToFirebase(item);
  }
  return list;
}
