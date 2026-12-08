/* ============================================================
   DR. RANIA LOTFI — ADMIN CONTROL PANEL LOGIC
   ============================================================ */

let cms = loadCMS();
let activeTab = "inbox";
let activeCat = "skin";
let bookingFilter = "all";
let adminLang = "ar";

const pinOverlay = document.getElementById("pinOverlay");
const pinForm = document.getElementById("pinForm");
const pinInput = document.getElementById("pinInput");
const pinError = document.getElementById("pinError");
const adminShell = document.getElementById("adminShell");
const saveToast = document.getElementById("saveToast");

// Unlock check
function checkPinLock() {
  const pin = (cms.settings.adminPin || "").trim();
  const unlocked = sessionStorage.getItem("dr_rania_admin_unlocked") === "1";
  if (!pin || unlocked) {
    pinOverlay.hidden = true;
    adminShell.hidden = false;
    hydrateAllFields();
  } else {
    pinOverlay.hidden = false;
    adminShell.hidden = true;
  }
}

pinForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const entered = pinInput.value.trim();
  const expected = (cms.settings.adminPin || "1234").trim();
  if (entered === expected) {
    sessionStorage.setItem("dr_rania_admin_unlocked", "1");
    pinError.textContent = "";
    checkPinLock();

// Sync remote CMS & Bookings from Firebase when configured
if (typeof fetchCMSFromFirebase === "function") {
  fetchCMSFromFirebase().then((remoteCms) => {
    if (remoteCms) {
      localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(remoteCms));
      cms = loadCMS();
      if (!adminShell.hidden) hydrateAllFields();
    }
  });
}
if (typeof fetchBookingsFromFirebase === "function") {
  fetchBookingsFromFirebase().then((remoteBookings) => {
    if (remoteBookings) {
      saveBookings(remoteBookings);
      if (!adminShell.hidden) renderBookingsInbox();
    }
  });
}
  } else {
    pinError.textContent = adminLang === "ar" ? "رمز الدخول غير صحيح" : "Incorrect PIN";
  }
});

// Tab switching
const navItems = document.querySelectorAll(".nav-item");
const tabPanels = document.querySelectorAll(".tab-panel");
const currentTabTitle = document.getElementById("currentTabTitle");

navItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeTab = btn.getAttribute("data-tab");
    navItems.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    tabPanels.forEach((p) => p.classList.remove("active"));
    document.getElementById(`panel-${activeTab}`).classList.add("active");
    currentTabTitle.textContent = btn.querySelector("span")?.textContent.trim() || btn.textContent.trim();
  });
});

// Hydrate simple form inputs
function hydrateAllFields() {
  // Branding
  document.getElementById("set_doctorName").value = cms.settings.doctorName;
  document.getElementById("set_defaultLang").value = cms.settings.defaultLang;
  document.getElementById("set_brandSubEn").value = cms.settings.brandSubEn;
  document.getElementById("set_brandSubAr").value = cms.settings.brandSubAr;
  document.getElementById("set_themePreset").value = cms.settings.themePreset;
  document.getElementById("set_adminPin").value = cms.settings.adminPin;
  document.getElementById("set_portraitSrc").value = cms.settings.portraitSrc;
  document.getElementById("adminPortraitPreview").src = cms.settings.portraitSrc;

  // Hero
  document.getElementById("hero_roleEn").value = cms.hero.roleEn;
  document.getElementById("hero_roleAr").value = cms.hero.roleAr;
  document.getElementById("hero_titleEn").value = cms.hero.titleEn;
  document.getElementById("hero_titleAr").value = cms.hero.titleAr;
  document.getElementById("hero_subtitleEn").value = cms.hero.subtitleEn;
  document.getElementById("hero_subtitleAr").value = cms.hero.subtitleAr;
  document.getElementById("hero_ctaEn").value = cms.hero.ctaEn;
  document.getElementById("hero_ctaAr").value = cms.hero.ctaAr;
  document.getElementById("hero_stat1Num").value = cms.hero.stat1Num;
  document.getElementById("hero_stat1LabelEn").value = cms.hero.stat1LabelEn;
  document.getElementById("hero_stat1LabelAr").value = cms.hero.stat1LabelAr;
  document.getElementById("hero_stat2Num").value = cms.hero.stat2Num;
  document.getElementById("hero_stat2LabelEn").value = cms.hero.stat2LabelEn;
  document.getElementById("hero_stat2LabelAr").value = cms.hero.stat2LabelAr;

  // Contact & Socials
  document.getElementById("con_locationsEn").value = cms.contact.locationsEn;
  document.getElementById("con_locationsAr").value = cms.contact.locationsAr;
  document.getElementById("con_hoursEn").value = cms.contact.hoursEn;
  document.getElementById("con_hoursAr").value = cms.contact.hoursAr;
  document.getElementById("con_phoneDisplay").value = cms.contact.phoneDisplay;
  document.getElementById("con_whatsappDigits").value = cms.contact.whatsappDigits;
  document.getElementById("con_bookingMode").value = cms.contact.bookingMode;
  document.getElementById("con_instagram").value = cms.contact.instagram || "";
  document.getElementById("con_tiktok").value = cms.contact.tiktok || "";
  document.getElementById("con_snapchat").value = cms.contact.snapchat || "";
  document.getElementById("con_twitter").value = cms.contact.twitter || "";
  document.getElementById("con_mapsUrl").value = cms.contact.mapsUrl || "";

  // About
  document.getElementById("abt_p1En").value = cms.about.p1En;
  document.getElementById("abt_p1Ar").value = cms.about.p1Ar;
  document.getElementById("abt_p2En").value = cms.about.p2En;
  document.getElementById("abt_p2Ar").value = cms.about.p2Ar;
  document.getElementById("abt_cred1En").value = cms.about.cred1En;
  document.getElementById("abt_cred1Ar").value = cms.about.cred1Ar;
  document.getElementById("abt_cred2En").value = cms.about.cred2En;
  document.getElementById("abt_cred2Ar").value = cms.about.cred2Ar;
  document.getElementById("abt_cred3En").value = cms.about.cred3En;
  document.getElementById("abt_cred3Ar").value = cms.about.cred3Ar;

  renderTreatmentsManager();
  renderGalleryManager();
  renderStoriesManager();
  renderBookingsInbox();
}

function collectFieldsIntoCMS() {
  cms.settings.doctorName = document.getElementById("set_doctorName").value.trim() || "DR. RANIA LOTFI";
  cms.settings.defaultLang = document.getElementById("set_defaultLang").value;
  cms.settings.brandSubEn = document.getElementById("set_brandSubEn").value.trim();
  cms.settings.brandSubAr = document.getElementById("set_brandSubAr").value.trim();
  cms.settings.themePreset = document.getElementById("set_themePreset").value;
  cms.settings.adminPin = document.getElementById("set_adminPin").value.trim();
  cms.settings.portraitSrc = document.getElementById("set_portraitSrc").value.trim() || "assets/dr-rania-lotfi.png";

  cms.hero.roleEn = document.getElementById("hero_roleEn").value;
  cms.hero.roleAr = document.getElementById("hero_roleAr").value;
  cms.hero.titleEn = document.getElementById("hero_titleEn").value;
  cms.hero.titleAr = document.getElementById("hero_titleAr").value;
  cms.hero.subtitleEn = document.getElementById("hero_subtitleEn").value;
  cms.hero.subtitleAr = document.getElementById("hero_subtitleAr").value;
  cms.hero.ctaEn = document.getElementById("hero_ctaEn").value;
  cms.hero.ctaAr = document.getElementById("hero_ctaAr").value;
  cms.hero.stat1Num = document.getElementById("hero_stat1Num").value;
  cms.hero.stat1LabelEn = document.getElementById("hero_stat1LabelEn").value;
  cms.hero.stat1LabelAr = document.getElementById("hero_stat1LabelAr").value;
  cms.hero.stat2Num = document.getElementById("hero_stat2Num").value;
  cms.hero.stat2LabelEn = document.getElementById("hero_stat2LabelEn").value;
  cms.hero.stat2LabelAr = document.getElementById("hero_stat2LabelAr").value;

  cms.contact.locationsEn = document.getElementById("con_locationsEn").value;
  cms.contact.locationsAr = document.getElementById("con_locationsAr").value;
  cms.contact.hoursEn = document.getElementById("con_hoursEn").value;
  cms.contact.hoursAr = document.getElementById("con_hoursAr").value;
  cms.contact.phoneDisplay = document.getElementById("con_phoneDisplay").value;
  cms.contact.whatsappDigits = document.getElementById("con_whatsappDigits").value.replace(/\D/g, "");
  cms.contact.bookingMode = document.getElementById("con_bookingMode").value;
  cms.contact.instagram = document.getElementById("con_instagram").value.trim();
  cms.contact.tiktok = document.getElementById("con_tiktok").value.trim();
  cms.contact.snapchat = document.getElementById("con_snapchat").value.trim();
  cms.contact.twitter = document.getElementById("con_twitter").value.trim();
  cms.contact.mapsUrl = document.getElementById("con_mapsUrl").value.trim();

  cms.about.p1En = document.getElementById("abt_p1En").value;
  cms.about.p1Ar = document.getElementById("abt_p1Ar").value;
  cms.about.p2En = document.getElementById("abt_p2En").value;
  cms.about.p2Ar = document.getElementById("abt_p2Ar").value;
  cms.about.cred1En = document.getElementById("abt_cred1En").value;
  cms.about.cred1Ar = document.getElementById("abt_cred1Ar").value;
  cms.about.cred2En = document.getElementById("abt_cred2En").value;
  cms.about.cred2Ar = document.getElementById("abt_cred2Ar").value;
  cms.about.cred3En = document.getElementById("abt_cred3En").value;
  cms.about.cred3Ar = document.getElementById("abt_cred3Ar").value;
}

function showToast(msg) {
  saveToast.textContent = msg;
  setTimeout(() => {
    saveToast.textContent = "";
  }, 3000);
}

document.getElementById("saveAllBtn").addEventListener("click", () => {
  collectFieldsIntoCMS();
  saveCMS(cms);
  showToast(adminLang === "ar" ? "✓ تم الحفظ وتحديث الموقع" : "✓ Saved & synced to live site");
});

const CLOUDINARY_CLOUD_NAME = "ccnaucox";
const CLOUDINARY_UPLOAD_PRESET = "drrrania_img";

async function uploadImageToCloudinary(file) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
    method: "POST",
    body: formData
  });
  const data = await res.json();
  if (!res.ok || !data.secure_url) {
    throw new Error(data.error?.message || "Cloudinary upload failed");
  }
  return data.secure_url.includes("/f_auto,q_auto/")
    ? data.secure_url
    : data.secure_url.replace("/upload/", "/upload/f_auto,q_auto/");
}

// Portrait File Upload (Cloudinary f_auto,q_auto)
document.getElementById("portraitFileInput").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  showToast(adminLang === "ar" ? "جاري رفع الصورة على السحابة..." : "Uploading to cloud...");
  try {
    const cloudUrl = await uploadImageToCloudinary(file);
    document.getElementById("set_portraitSrc").value = cloudUrl;
    document.getElementById("adminPortraitPreview").src = cloudUrl;
    cms.settings.portraitSrc = cloudUrl;
    saveCMS(cms);
    showToast(adminLang === "ar" ? "✓ تم رفع الصورة وحفظها" : "✓ Uploaded & saved");
  } catch (err) {
    showToast(adminLang === "ar" ? "فشل الرفع على Cloudinary" : "Cloud upload failed");
  }
});

// ================= TREATMENTS CRUD =================
document.querySelectorAll(".cat-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCat = btn.getAttribute("data-cat");
    renderTreatmentsManager();
  });
});

function renderTreatmentsManager() {
  const container = document.getElementById("treatmentsManagerList");
  const list = cms.treatments[activeCat] || [];

  container.innerHTML = list
    .map((item, idx) => `
      <div class="item-editor-card">
        <div class="item-editor-head">
          <strong>#${idx + 1} — ${item.titleAr || item.titleEn}</strong>
          <div style="display:flex; gap:8px; align-items:center;">
            <label style="font-size:0.82rem; display:flex; align-items:center; gap:5px; cursor:pointer;">
              <input type="checkbox" ${item.visible !== false ? "checked" : ""} data-t-toggle="${idx}" />
              <span>${adminLang === "ar" ? "ظاهر بالموقع" : "Visible"}</span>
            </label>
            <button type="button" class="btn-danger btn-sm" data-t-del="${idx}">${adminLang === "ar" ? "حذف" : "Delete"}</button>
          </div>
        </div>
        <div class="form-grid-2">
          <div class="field">
            <label>العنوان (EN)</label>
            <input type="text" value="${escapeHtml(item.titleEn)}" data-t-idx="${idx}" data-t-field="titleEn" dir="ltr" />
          </div>
          <div class="field">
            <label>العنوان (AR)</label>
            <input type="text" value="${escapeHtml(item.titleAr)}" data-t-idx="${idx}" data-t-field="titleAr" />
          </div>
          <div class="field">
            <label>المدة / الملاحظة (EN)</label>
            <input type="text" value="${escapeHtml(item.durationEn)}" data-t-idx="${idx}" data-t-field="durationEn" dir="ltr" />
          </div>
          <div class="field">
            <label>المدة / الملاحظة (AR)</label>
            <input type="text" value="${escapeHtml(item.durationAr)}" data-t-idx="${idx}" data-t-field="durationAr" />
          </div>
          <div class="field">
            <label>الوصف (EN)</label>
            <textarea rows="2" data-t-idx="${idx}" data-t-field="descEn" dir="ltr">${escapeHtml(item.descEn)}</textarea>
          </div>
          <div class="field">
            <label>الوصف (AR)</label>
            <textarea rows="2" data-t-idx="${idx}" data-t-field="descAr">${escapeHtml(item.descAr)}</textarea>
          </div>
        </div>
      </div>
    `)
    .join("");

  container.querySelectorAll("[data-t-field]").forEach((input) => {
    input.addEventListener("input", () => {
      const idx = Number(input.getAttribute("data-t-idx"));
      const field = input.getAttribute("data-t-field");
      cms.treatments[activeCat][idx][field] = input.value;
    });
  });

  container.querySelectorAll("[data-t-toggle]").forEach((chk) => {
    chk.addEventListener("change", () => {
      const idx = Number(chk.getAttribute("data-t-toggle"));
      cms.treatments[activeCat][idx].visible = chk.checked;
    });
  });

  container.querySelectorAll("[data-t-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-t-del"));
      cms.treatments[activeCat].splice(idx, 1);
      renderTreatmentsManager();
    });
  });
}

document.getElementById("addTreatmentBtn").addEventListener("click", () => {
  cms.treatments[activeCat].push({
    id: "t-" + Date.now(),
    visible: true,
    optionValue: "consultation",
    titleEn: "New Aesthetic Treatment",
    titleAr: "إجراء تجميلي جديد",
    durationEn: "30 min • Custom protocol",
    durationAr: "٣٠ دقيقة • بروتوكول مخصص",
    descEn: "Describe the procedure benefits here.",
    descAr: "اكتبي وصف وفوائد الإجراء هنا."
  });
  renderTreatmentsManager();
});

// ================= GALLERY MANAGER =================
function renderGalleryManager() {
  const container = document.getElementById("galleryManagerList");
  if (!container) return;
  const list = cms.gallery || [];

  container.innerHTML = list
    .map((g, idx) => `
      <div class="item-editor-card">
        <div class="item-editor-head">
          <strong>#${idx + 1} — ${g.titleAr || g.titleEn}</strong>
          <button type="button" class="btn-danger btn-sm" data-g-del="${idx}">${adminLang === "ar" ? "حذف" : "Delete"}</button>
        </div>
        <div class="portrait-upload-row" style="margin-bottom:14px;">
          <img src="${g.imageSrc || "assets/dr-rania-lotfi.png"}" alt="Preview" class="portrait-thumb" style="height:110px; object-fit:cover;" />
          <div class="portrait-controls">
            <label class="btn-outline-sm" for="galFile_${idx}">${adminLang === "ar" ? "رفع صورة من الجهاز" : "Upload Photo"}</label>
            <input type="file" id="galFile_${idx}" data-g-file="${idx}" accept="image/*" hidden />
            <div class="field" style="margin-top:8px;">
              <label>${adminLang === "ar" ? "أو رابط الصورة (URL)" : "Or Image URL"}</label>
              <input type="text" value="${escapeHtml(g.imageSrc)}" data-g-idx="${idx}" data-g-field="imageSrc" dir="ltr" placeholder="https://..." />
            </div>
          </div>
        </div>
        <div class="form-grid-2">
          <div class="field">
            <label>التصنيف</label>
            <select data-g-idx="${idx}" data-g-field="category">
              <option value="skin" ${g.category === "skin" ? "selected" : ""}>Collagen & Glow</option>
              <option value="injectables" ${g.category === "injectables" ? "selected" : ""}>Injectables</option>
              <option value="contour" ${g.category === "contour" ? "selected" : ""}>Lifting & Laser</option>
            </select>
          </div>
          <div class="field">
            <label>الوسم (AR)</label>
            <input type="text" value="${escapeHtml(g.tagAr)}" data-g-idx="${idx}" data-g-field="tagAr" />
          </div>
          <div class="field">
            <label>العنوان (EN)</label>
            <input type="text" value="${escapeHtml(g.titleEn)}" data-g-idx="${idx}" data-g-field="titleEn" dir="ltr" />
          </div>
          <div class="field">
            <label>العنوان (AR)</label>
            <input type="text" value="${escapeHtml(g.titleAr)}" data-g-idx="${idx}" data-g-field="titleAr" />
          </div>
        </div>
      </div>
    `)
    .join("");

  container.querySelectorAll("[data-g-field]").forEach((input) => {
    const evt = input.tagName === "SELECT" ? "change" : "input";
    input.addEventListener(evt, () => {
      const idx = Number(input.getAttribute("data-g-idx"));
      const field = input.getAttribute("data-g-field");
      cms.gallery[idx][field] = input.value;
    });
  });

  container.querySelectorAll("[data-g-file]").forEach((fileInput) => {
    fileInput.addEventListener("change", async (e) => {
      const idx = Number(fileInput.getAttribute("data-g-file"));
      const file = e.target.files[0];
      if (!file) return;
      showToast(adminLang === "ar" ? "جاري رفع الصورة على Cloudinary..." : "Uploading to Cloudinary...");
      try {
        const cloudUrl = await uploadImageToCloudinary(file);
        cms.gallery[idx].imageSrc = cloudUrl;
        saveCMS(cms);
        renderGalleryManager();
        showToast(adminLang === "ar" ? "✓ تم الرفع والحفظ في قاعدة البيانات" : "✓ Uploaded & synced");
      } catch (err) {
        showToast(adminLang === "ar" ? "فشل الرفع على Cloudinary" : "Upload failed");
      }
    });
  });

  container.querySelectorAll("[data-g-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-g-del"));
      cms.gallery.splice(idx, 1);
      renderGalleryManager();
    });
  });
}

const addGalleryBtn = document.getElementById("addGalleryBtn");
if (addGalleryBtn) {
  addGalleryBtn.addEventListener("click", () => {
    cms.gallery.push({
      id: "g-" + Date.now(),
      category: "skin",
      imageSrc: "",
      titleEn: "New Clinical Result",
      titleAr: "نتيجة علاجية جديدة",
      tagEn: "Skin Radiance",
      tagAr: "نضارة البشرة"
    });
    renderGalleryManager();
  });
}

// ================= VISUAL REVIEWS CRUD (Cloudinary + Firebase) =================
function renderStoriesManager() {
  const container = document.getElementById("storiesManagerList");
  if (!container) return;
  cms.reviews = cms.reviews || [];
  container.innerHTML = cms.reviews
    .map((r, idx) => `
      <div class="item-editor-card">
        <div class="item-editor-head" style="gap:8px; flex-wrap:wrap;">
          <strong>#${idx + 1} — ${escapeHtml(r.labelAr || r.labelEn || "Review")}</strong>
          <div style="display:flex; gap:6px; align-items:center;">
            <button type="button" class="btn-outline-sm" data-r-up="${idx}" ${idx === 0 ? "disabled" : ""} title="أعلى">↑</button>
            <button type="button" class="btn-outline-sm" data-r-down="${idx}" ${idx === cms.reviews.length - 1 ? "disabled" : ""} title="أسفل">↓</button>
            <button type="button" class="btn-danger btn-sm" data-r-del="${idx}">${adminLang === "ar" ? "حذف" : "Delete"}</button>
          </div>
        </div>
        <div style="display:flex; gap:14px; align-items:center; flex-wrap:wrap; margin-bottom:12px;">
          <img src="${escapeHtml(r.src)}" alt="Review ${idx + 1}" style="width:78px; height:96px; object-fit:contain; background:#0d0f15; border-radius:10px; border:1px solid rgba(212,175,106,0.35);" />
          <label class="btn-outline-sm" style="cursor:pointer;">
            رفع صورة جديدة (Cloud) ☁️
            <input type="file" accept="image/*" data-r-file="${idx}" hidden />
          </label>
        </div>
        <div class="form-grid-2">
          <div class="field">
            <label>العنوان / الوسم (EN)</label>
            <input type="text" value="${escapeHtml(r.labelEn)}" data-r-idx="${idx}" data-r-field="labelEn" dir="ltr" />
          </div>
          <div class="field">
            <label>العنوان / الوسم (AR)</label>
            <input type="text" value="${escapeHtml(r.labelAr)}" data-r-idx="${idx}" data-r-field="labelAr" />
          </div>
          <div class="field" style="grid-column:1 / -1;">
            <label>رابط الصورة (Cloudinary f_auto,q_auto)</label>
            <input type="text" value="${escapeHtml(r.src)}" data-r-idx="${idx}" data-r-field="src" dir="ltr" />
          </div>
        </div>
      </div>
    `)
    .join("");

  container.querySelectorAll("[data-r-field]").forEach((input) => {
    input.addEventListener("input", () => {
      const idx = Number(input.getAttribute("data-r-idx"));
      const field = input.getAttribute("data-r-field");
      cms.reviews[idx][field] = input.value;
    });
  });

  container.querySelectorAll("[data-r-file]").forEach((fileInput) => {
    fileInput.addEventListener("change", async () => {
      const idx = Number(fileInput.getAttribute("data-r-file"));
      const file = fileInput.files[0];
      if (!file) return;
      showToast(adminLang === "ar" ? "جاري رفع الريفيو على Cloudinary..." : "Uploading review...");
      try {
        const cloudUrl = await uploadImageToCloudinary(file);
        cms.reviews[idx].src = cloudUrl;
        saveCMS(cms);
        renderStoriesManager();
        showToast(adminLang === "ar" ? "✓ تم رفع الصورة وحفظها في قاعدة البيانات" : "✓ Uploaded & saved");
      } catch (err) {
        showToast(adminLang === "ar" ? "فشل الرفع على Cloudinary" : "Upload failed");
      }
    });
  });

  container.querySelectorAll("[data-r-up]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-r-up"));
      if (idx <= 0) return;
      [cms.reviews[idx - 1], cms.reviews[idx]] = [cms.reviews[idx], cms.reviews[idx - 1]];
      saveCMS(cms);
      renderStoriesManager();
    });
  });

  container.querySelectorAll("[data-r-down]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-r-down"));
      if (idx >= cms.reviews.length - 1) return;
      [cms.reviews[idx + 1], cms.reviews[idx]] = [cms.reviews[idx], cms.reviews[idx + 1]];
      saveCMS(cms);
      renderStoriesManager();
    });
  });

  container.querySelectorAll("[data-r-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-r-del"));
      cms.reviews.splice(idx, 1);
      saveCMS(cms);
      renderStoriesManager();
      showToast(adminLang === "ar" ? "✓ تم حذف الريفيو وتحديث قاعدة البيانات" : "✓ Deleted & synced");
    });
  });
}

document.getElementById("addStoryBtn").addEventListener("click", () => {
  cms.reviews = cms.reviews || [];
  cms.reviews.push({
    src: cms.reviews[0]?.src || "",
    labelEn: "Verified Patient Review",
    labelAr: "تقييم مراجعة موثق"
  });
  saveCMS(cms);
  renderStoriesManager();
  showToast(adminLang === "ar" ? "✓ تمت إضافة خانة ريفيو جديدة" : "✓ Review slot added");
});

// ================= BOOKINGS INBOX =================
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    bookingFilter = btn.getAttribute("data-filter");
    renderBookingsInbox();
  });
});

function renderBookingsInbox() {
  const list = loadBookings();
  const newCount = list.filter((b) => b.status === "new").length;
  document.getElementById("inboxBadge").textContent = newCount;

  const filtered = bookingFilter === "all" ? list : list.filter((b) => b.status === bookingFilter);
  const container = document.getElementById("bookingsContainer");

  if (!filtered.length) {
    container.innerHTML = `<div class="card"><p style="color:var(--text-muted); text-align:center;">${adminLang === "ar" ? "لا توجد طلبات حجز في هذه القائمة حالياً." : "No booking requests in this view yet."}</p></div>`;
    return;
  }

  container.innerHTML = filtered
    .map((b) => {
      const dateStr = new Date(b.createdAt).toLocaleString();
      const digits = (b.phone || "").replace(/\D/g, "");
      const waReply = `https://wa.me/${digits}?text=${encodeURIComponent(`مرحباً ${b.name}، معكِ عيادة د. رانيا لطفي بخصوص طلب حجز (${b.treatment}).`)}`;
      const isConfirmed = b.status === "confirmed";
      return `
        <div class="booking-card">
          <div class="booking-head">
            <div>
              <strong style="font-size:1rem;">${escapeHtml(b.name)}</strong>
              <span style="color:var(--gold-light); margin-inline-start:10px;" dir="ltr">${escapeHtml(b.phone)}</span>
            </div>
            <span class="booking-status ${isConfirmed ? "status-confirmed" : "status-new"}">
              ${isConfirmed ? (adminLang === "ar" ? "مؤكد" : "Confirmed") : (adminLang === "ar" ? "جديد" : "New")}
            </span>
          </div>
          <div style="font-size:0.88rem; color:var(--text-muted);">
            <div>${adminLang === "ar" ? "الإجراء:" : "Service:"} <strong style="color:var(--text);">${escapeHtml(b.treatment)}</strong></div>
            ${b.date ? `<div>${adminLang === "ar" ? "اليوم المفضل:" : "Preferred Day:"} <strong style="color:var(--gold-light);">${escapeHtml(b.date)}</strong></div>` : ""}
            ${b.notes ? `<div>${adminLang === "ar" ? "ملاحظات:" : "Notes:"} ${escapeHtml(b.notes)}</div>` : ""}
            <div style="font-size:0.76rem; margin-top:4px;">${dateStr}</div>
          </div>
          <div class="booking-actions">
            <a href="${waReply}" target="_blank" rel="noopener" class="btn-outline-sm">${adminLang === "ar" ? "رد عبر واتساب" : "Reply on WhatsApp"}</a>
            ${!isConfirmed ? `<button type="button" class="btn-primary btn-sm" data-bk-confirm="${b.id}">${adminLang === "ar" ? "تأكيد الموعد" : "Mark Confirmed"}</button>` : ""}
            <button type="button" class="btn-danger btn-sm" data-bk-del="${b.id}">${adminLang === "ar" ? "حذف" : "Delete"}</button>
          </div>
        </div>
      `;
    })
    .join("");

  container.querySelectorAll("[data-bk-confirm]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-bk-confirm");
      const all = loadBookings().map((b) => (b.id === id ? { ...b, status: "confirmed" } : b));
      saveBookings(all);
      if (typeof updateBookingStatusInFirebase === "function") {
        updateBookingStatusInFirebase(id, "confirmed");
      }
      renderBookingsInbox();
    });
  });

  container.querySelectorAll("[data-bk-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-bk-del");
      const all = loadBookings().filter((b) => b.id !== id);
      saveBookings(all);
      if (typeof deleteBookingInFirebase === "function") {
        deleteBookingInFirebase(id);
      }
      renderBookingsInbox();
    });
  });
}

document.getElementById("addDemoBookingBtn").addEventListener("click", () => {
  addBooking({
    name: "سارة العتيبي",
    phone: "+966 55 123 4567",
    treatment: "Collagen Biostimulator & Skin Booster",
    notes: "الرياض — الفترة المسائية"
  });
  renderBookingsInbox();
});

// ================= BACKUP / EXPORT / IMPORT / RESET =================
document.getElementById("exportJsonBtn").addEventListener("click", () => {
  collectFieldsIntoCMS();
  const blob = new Blob([JSON.stringify(cms, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "dr-rania-lotfi-cms-backup.json";
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("importJsonInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const imported = JSON.parse(ev.target.result);
      saveCMS(imported);
      cms = loadCMS();
      hydrateAllFields();
      showToast(adminLang === "ar" ? "✓ تم استيراد البيانات بنجاح" : "✓ Backup imported successfully");
    } catch {
      alert("Invalid JSON file");
    }
  };
  reader.readAsText(file);
});

document.getElementById("resetDefaultBtn").addEventListener("click", () => {
  if (!confirm(adminLang === "ar" ? "هل أنت متأكد من استعادة الإعدادات الافتراضية؟" : "Reset all CMS data to defaults?")) return;
  cms = resetCMS();
  hydrateAllFields();
  showToast(adminLang === "ar" ? "✓ تمت الاستعادة" : "✓ Reset to defaults");
});

// Admin UI Language Switcher
document.getElementById("adminLangBtn").addEventListener("click", () => {
  adminLang = adminLang === "ar" ? "en" : "ar";
  document.documentElement.lang = adminLang;
  document.documentElement.dir = adminLang === "ar" ? "rtl" : "ltr";
  document.getElementById("adminLangBtn").textContent = adminLang === "ar" ? "EN" : "عربي";
  renderTreatmentsManager();
  renderGalleryManager();
  renderStoriesManager();
  renderBookingsInbox();
});

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// Live sync if visitor submits a booking on index.html in another tab
window.addEventListener("storage", (e) => {
  if (e.key === BOOKINGS_STORAGE_KEY) {
    renderBookingsInbox();
  }
});

checkPinLock();

// Sync remote CMS & Bookings from Firebase when configured
if (typeof fetchCMSFromFirebase === "function") {
  fetchCMSFromFirebase().then((remoteCms) => {
    if (remoteCms) {
      localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(remoteCms));
      cms = loadCMS();
      if (!adminShell.hidden) hydrateAllFields();
    }
  });
}
if (typeof fetchBookingsFromFirebase === "function") {
  fetchBookingsFromFirebase().then((remoteBookings) => {
    if (remoteBookings) {
      saveBookings(remoteBookings);
      if (!adminShell.hidden) renderBookingsInbox();
    }
  });
}

// ================= CLOUDINARY UPLOAD CENTER =================
(function initCloudinaryUploadCenter() {
  const fileInput = document.getElementById("cloudCenterFileInput");
  const statusEl = document.getElementById("cloudUploadStatus");
  const resultBox = document.getElementById("cloudResultBox");
  const previewImg = document.getElementById("cloudResultPreview");
  const urlInput = document.getElementById("cloudResultUrl");
  if (!fileInput) return;

  fileInput.addEventListener("change", async () => {
    const file = fileInput.files[0];
    if (!file) return;
    statusEl.textContent = "جاري الرفع إلى Cloudinary (f_auto, q_auto)...";
    try {
      const url = await uploadImageToCloudinary(file);
      urlInput.value = url;
      previewImg.src = url;
      resultBox.style.display = "block";
      statusEl.textContent = "✓ تم الرفع بنجاح بدون سحب ترافيك!";
      showToast("✓ تم رفع الصورة إلى السحابة");
    } catch (err) {
      statusEl.textContent = "✗ تعذر الرفع: " + (err.message || "Error");
    }
  });

  document.getElementById("cloudCopyUrlBtn")?.addEventListener("click", () => {
    if (!urlInput.value) return;
    navigator.clipboard?.writeText(urlInput.value);
    showToast("✓ تم نسخ الرابط");
  });

  document.getElementById("cloudSetPortraitBtn")?.addEventListener("click", () => {
    if (!urlInput.value) return;
    cms.settings.portraitSrc = urlInput.value;
    const setIn = document.getElementById("set_portraitSrc");
    const setPrev = document.getElementById("adminPortraitPreview");
    if (setIn) setIn.value = urlInput.value;
    if (setPrev) setPrev.src = urlInput.value;
    saveCMS(cms);
    showToast("✓ تم تعيين الصورة الرئيسية وحفظها في Firebase");
  });

  document.getElementById("cloudAddGalleryBtn")?.addEventListener("click", () => {
    if (!urlInput.value) return;
    cms.gallery = cms.gallery || [];
    cms.gallery.push({
      id: "gal-" + Date.now(),
      imageSrc: urlInput.value,
      tagEn: "Clinical Result",
      tagAr: "نتيجة علاجية",
      captionEn: "Natural aesthetic enhancement",
      captionAr: "نتيجة تجميلية طبيعية"
    });
    saveCMS(cms);
    renderGalleryManager();
    showToast("✓ تمت الإضافة لمعرض الأعمال وحفظها في Firebase");
  });

  document.getElementById("cloudAddReviewBtn")?.addEventListener("click", () => {
    if (!urlInput.value) return;
    cms.reviews = cms.reviews || [];
    cms.reviews.push({
      src: urlInput.value,
      labelEn: "Verified Patient Review",
      labelAr: "تقييم مراجعة موثق"
    });
    saveCMS(cms);
    renderStoriesManager();
    showToast("✓ تمت الإضافة للريفيوهات وحفظها في Firebase");
  });
})();
