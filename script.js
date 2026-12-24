const STORAGE_KEY = "vortexstore_sponsors_v1";
const ADMIN_SESSION_KEY = "vortexstore_admin_session_v1";

const DEFAULT_SPONSORS = [
  {
    id: "sp-1",
    name: "Vortex Node",
    category: "VIP",
    url: "https://example.com",
    logo: "",
    badge: "Official Partner",
    desc: "سێرڤەری خێرا و جێگیر بۆ بۆتەکانی دیسکۆرد و پڕۆژەکانی وێب بە پاراستنی DDoS."
  },
  {
    id: "sp-2",
    name: "Neon Edge CDN",
    category: "Hosting",
    url: "https://example.com",
    logo: "",
    badge: "99.99% Uptime",
    desc: "دابەشکردنی ناوەڕۆک بە کەمترین Latency لە ڕۆژهەڵاتی ناوەڕاست و ئەوروپا."
  }
];

let sponsors = loadSponsors();
let activeCategory = "ALL";
let uploadedLogoDataUrl = "";
let toastTimer = null;

// دانانی ساڵی ئێستا لە Footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

function loadSponsors() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_SPONSORS));
      return [...DEFAULT_SPONSORS];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...DEFAULT_SPONSORS];
  } catch {
    return [...DEFAULT_SPONSORS];
  }
}

function saveSponsors() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sponsors));
}

function isAdminLoggedIn() {
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === "true";
}

function syncAdminUI() {
  const logged = isAdminLoggedIn();
  document.body.classList.toggle("is-admin", logged);

  const adminPanel = document.getElementById("adminPanel");
  const logoutBtn = document.getElementById("logoutBtn");
  const toggleBtn = document.getElementById("adminToggleBtn");
  const statusText = document.getElementById("statusText");

  if (adminPanel) adminPanel.classList.toggle("open", logged);
  if (logoutBtn) logoutBtn.style.display = logged ? "inline-flex" : "none";

  if (toggleBtn) {
    toggleBtn.classList.toggle("active-session", logged);
    toggleBtn.textContent = logged ? "✅ Admin Panel" : "🛡️ Admin";
  }

  if (statusText) {
    statusText.textContent = logged ? "Admin Mode" : "Public";
  }
}

function handleAdminButton() {
  if (isAdminLoggedIn()) {
    const panel = document.getElementById("adminPanel");
    if (!panel) return;
    panel.classList.toggle("open");
    if (panel.classList.contains("open")) {
      panel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  } else {
    openAdminModal();
  }
}

function openAdminModal() {
  const errorEl = document.getElementById("loginError");
  const userEl = document.getElementById("adminUser");
  const passEl = document.getElementById("adminPass");
  const modal = document.getElementById("adminModal");

  if (errorEl) errorEl.textContent = "";
  if (userEl) userEl.value = "";
  if (passEl) passEl.value = "";
  if (modal) modal.classList.add("open");

  setTimeout(() => userEl?.focus(), 50);
}

function closeAdminModal() {
  const modal = document.getElementById("adminModal");
  if (modal) modal.classList.remove("open");
}

function loginAdmin(e) {
  e.preventDefault();
  const user = document.getElementById("adminUser")?.value.trim() || "";
  const pass = document.getElementById("adminPass")?.value || "";
  const errorEl = document.getElementById("loginError");

  if (user === "Admin" && pass === "Admin12345Admin12345") {
    sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
    closeAdminModal();
    syncAdminUI();
    showToast("بەخێربێیتەوە Admin! دەتوانیت سپۆنسەر بڵاو بکەیتەوە.");
  } else if (errorEl) {
    errorEl.textContent = "ناوی بەکارهێنەر یان پاسۆرد هەڵەیە!";
  }
}

function logoutAdmin() {
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
  resetSponsorForm();
  syncAdminUI();
  showToast("لە ئەکاونتی Admin دەرچوویت.");
}

function handleLogoFile(event) {
  const file = event.target?.files?.[0];
  if (!file) return;

  if (file.size > 900 * 1024) {
    showToast("تکایە وێنەیەک هەڵبژێرە کە لە 900KB کەمتر بێت.");
    event.target.value = "";
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    uploadedLogoDataUrl = String(reader.result || "");
    const logoUrlEl = document.getElementById("spLogoUrl");
    if (logoUrlEl) logoUrlEl.value = "";
    showToast("لۆگۆکە ئامادەیە بۆ بڵاوکردنەوە.");
  };
  reader.readAsDataURL(file);
}

function saveSponsor(e) {
  e.preventDefault();
  if (!isAdminLoggedIn()) {
    openAdminModal();
    return;
  }

  const editId = document.getElementById("editId")?.value || "";
  const name = document.getElementById("spName")?.value.trim() || "";
  const category = document.getElementById("spCategory")?.value || "VIP";
  const url = document.getElementById("spUrl")?.value.trim() || "";
  const logoUrl = document.getElementById("spLogoUrl")?.value.trim() || "";
  const badge = document.getElementById("spBadge")?.value.trim() || "";
  const desc = document.getElementById("spDesc")?.value.trim() || "";
  const logo = uploadedLogoDataUrl || logoUrl || "";

  if (!name || !url || !desc) {
    showToast("تکایە خانە پێویستەکان پڕ بکەرەوە.");
    return;
  }

  if (editId) {
    sponsors = sponsors.map((item) =>
      item.id === editId
        ? { ...item, name, category, url, logo: logo || item.logo, badge, desc }
        : item
    );
    showToast("سپۆنسەرەکە نوێکرایەوە!");
  } else {
    sponsors.unshift({
      id: "sp-" + Date.now(),
      name,
      category,
      url,
      logo,
      badge,
      desc
    });
    showToast("سپۆنسەرەکە بە سەرکەوتوویی بڵاوکرایەوە!");
  }

  saveSponsors();
  resetSponsorForm();
  renderSponsors();
}

function editSponsor(id) {
  if (!isAdminLoggedIn()) {
    openAdminModal();
    return;
  }

  const sp = sponsors.find((item) => item.id === id);
  if (!sp) return;

  const panel = document.getElementById("adminPanel");
  if (panel) panel.classList.add("open");

  document.getElementById("editId").value = sp.id;
  document.getElementById("spName").value = sp.name;
  document.getElementById("spCategory").value = sp.category;
  document.getElementById("spUrl").value = sp.url;
  document.getElementById("spLogoUrl").value = sp.logo.startsWith("data:") ? "" : sp.logo;
  document.getElementById("spBadge").value = sp.badge || "";
  document.getElementById("spDesc").value = sp.desc;
  uploadedLogoDataUrl = sp.logo.startsWith("data:") ? sp.logo : "";

  const submitBtn = document.getElementById("submitSponsorBtn");
  if (submitBtn) submitBtn.textContent = "💾 پاشەکەوتکردنی گۆڕانکاری";

  panel?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function deleteSponsor(id) {
  if (!isAdminLoggedIn()) {
    openAdminModal();
    return;
  }

  if (!confirm("دڵنیایت لە سڕینەوەی ئەم سپۆنسەرە؟")) return;
  sponsors = sponsors.filter((item) => item.id !== id);
  saveSponsors();
  renderSponsors();
  showToast("سپۆنسەرەکە سڕایەوە.");
}

function resetSponsorForm() {
  const form = document.getElementById("sponsorForm");
  if (form) form.reset();

  const editIdEl = document.getElementById("editId");
  if (editIdEl) editIdEl.value = "";

  uploadedLogoDataUrl = "";
  const submitBtn = document.getElementById("submitSponsorBtn");
  if (submitBtn) submitBtn.textContent = "🚀 بڵاوکردنەوەی سپۆنسەر";
}

function setCategory(cat, el) {
  activeCategory = cat;
  document.querySelectorAll("#filterChips .chip").forEach((c) => c.classList.remove("active"));
  el?.classList.add("active");
  renderSponsors();
}

function escapeHTML(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function safeUrl(url) {
  try {
    const parsed = new URL(url);
    return ["http:", "https:"].includes(parsed.protocol) ? parsed.href : "#";
  } catch {
    return "#";
  }
}

function renderSponsors() {
  const q = document.getElementById("searchInput")?.value.trim().toLowerCase() || "";
  const grid = document.getElementById("sponsorsGrid");
  if (!grid) return;

  const totalEl = document.getElementById("totalCount");
  const vipEl = document.getElementById("vipCount");
  if (totalEl) totalEl.textContent = String(sponsors.length);
  if (vipEl) vipEl.textContent = String(sponsors.filter((s) => s.category === "VIP").length);

  const filtered = sponsors.filter((sp) => {
    const matchesCat = activeCategory === "ALL" || sp.category === activeCategory;
    const matchesQuery =
      !q ||
      sp.name.toLowerCase().includes(q) ||
      sp.desc.toLowerCase().includes(q) ||
      sp.category.toLowerCase().includes(q) ||
      (sp.badge || "").toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  if (!filtered.length) {
    grid.innerHTML = `<div class="empty">هیچ سپۆنسەرێک نەدۆزرایەوە لەم پۆلەدا.</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((sp) => {
      const initial = escapeHTML(sp.name.trim().charAt(0).toUpperCase() || "V");
      const logoHtml = sp.logo
        ? `<img src="${escapeHTML(sp.logo)}" alt="${escapeHTML(sp.name)}" />`
        : initial;
      const isVip = sp.category === "VIP";

      return `
        <article class="card ${isVip ? "featured" : ""}">
          <div class="card-top">
            <div class="logo-box">${logoHtml}</div>
            <div class="card-meta">
              <h3>${escapeHTML(sp.name)}</h3>
              <div class="badges">
                <span class="badge ${isVip ? "vip" : ""}">${escapeHTML(sp.category)}</span>
                ${sp.badge ? `<span class="badge">${escapeHTML(sp.badge)}</span>` : ""}
              </div>
            </div>
          </div>
          <p class="card-desc">${escapeHTML(sp.desc)}</p>
          <div class="card-foot">
            <a class="btn btn-sm btn-primary" href="${escapeHTML(safeUrl(sp.url))}" target="_blank" rel="noopener noreferrer">
              سەردانیکردن ↗
            </a>
            <div class="admin-card-controls">
              <button class="btn btn-sm" type="button" onclick="editSponsor('${escapeHTML(sp.id)}')">دەستکاری</button>
              <button class="btn btn-sm btn-danger" type="button" onclick="deleteSponsor('${escapeHTML(sp.id)}')">سڕینەوە</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function exportJSON() {
  const blob = new Blob([JSON.stringify(sponsors, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "vortexstore-sponsors.json";
  a.click();
  URL.revokeObjectURL(url);
  showToast("فایلی JSON دابەزێندرا.");
}

function importJSON(event) {
  const file = event.target?.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || "[]"));
      if (!Array.isArray(parsed)) throw new Error("Invalid format");
      sponsors = parsed;
      saveSponsors();
      renderSponsors();
      showToast("سپۆنسەرەکان بە سەرکەوتوویی هاوردە کران!");
    } catch {
      showToast("فایلی JSON هەڵەیە!");
    }
  };
  reader.readAsText(file);
  event.target.value = "";
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

// داخستنی مۆداڵ بە کلیک لە دەرەوە یان Escape
document.getElementById("adminModal")?.addEventListener("click", (e) => {
  if (e.target.id === "adminModal") closeAdminModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAdminModal();
});

syncAdminUI();
renderSponsors();