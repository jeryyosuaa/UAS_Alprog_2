/**
 * app.js
 * Pengendali utama aplikasi:
 * - Manajemen tema Gelap/Terang (localStorage + preferensi sistem)
 * - Routing berbasis hash (#beranda, #topik, #detail/<id>, #linimasa, #kalender, #glosarium, #faq, #kuis)
 * - Delegasi event untuk seluruh interaksi UI
 */
(() => {
  const appContainer = document.getElementById("appContainer");
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  let appData = null;
  let topikFilters = { kategori: "semua", agama: "semua", tingkat: "semua" };
  let detailDepthMode = "ringkas";

  /* =========================================================
     1. MANAJEMEN MODE GELAP & TERANG
     ========================================================= */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("harmoni-theme", theme);
    if (theme === "dark") {
      themeIcon.textContent = "☀️";
      themeLabel.textContent = "Terang";
    } else {
      themeIcon.textContent = "🌙";
      themeLabel.textContent = "Gelap";
    }
  }

  function initTheme() {
    const saved = localStorage.getItem("harmoni-theme");
    if (saved === "dark" || saved === "light") {
      applyTheme(saved);
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      applyTheme(prefersDark ? "dark" : "light");
    }
  }

  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  /* =========================================================
     2. NAVIGASI MOBILE
     ========================================================= */
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  function closeMobileMenu() {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  function updateActiveNav(route) {
    const normalized = route === "detail" ? "topik" : route;
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.toggle("active", link.dataset.route === normalized);
    });
  }

  /* =========================================================
     3. ROUTING & RENDER HALAMAN
     ========================================================= */
  function renderRoute() {
    if (!appData) return;

    const rawHash = window.location.hash.replace(/^#/, "") || "beranda";
    const [route, param] = rawHash.split("/");

    updateActiveNav(route);
    closeMobileMenu();

    switch (route) {
      case "beranda":
        appContainer.innerHTML = Views.renderBeranda(appData);
        break;
      case "topik":
        appContainer.innerHTML = Views.renderDaftarTopik(appData, topikFilters);
        break;
      case "detail":
        appContainer.innerHTML = Views.renderDetailTopik(appData, param, detailDepthMode);
        break;
      case "linimasa":
        appContainer.innerHTML = Features.renderLinimasa(appData);
        break;
      case "kalender":
        appContainer.innerHTML = Features.renderKalender(appData);
        break;
      case "glosarium":
        appContainer.innerHTML = Features.renderGlosarium(appData);
        break;
      case "faq":
        appContainer.innerHTML = Features.renderFAQ(appData);
        break;
      case "kuis":
        appContainer.innerHTML = Features.renderKuis(appData);
        break;
      default:
        appContainer.innerHTML = Views.renderBeranda(appData);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* =========================================================
     4. DELEGASI EVENT INTERAKTIF
     ========================================================= */
  appContainer.addEventListener("click", (e) => {
    const katCard = e.target.closest("[data-goto-kategori]");
    if (katCard) {
      topikFilters = { kategori: katCard.dataset.gotoKategori, agama: "semua", tingkat: "semua" };
      window.location.hash = "#topik";
      return;
    }

    const agamaPill = e.target.closest("[data-goto-agama]");
    if (agamaPill) {
      topikFilters = { kategori: "semua", agama: agamaPill.dataset.gotoAgama, tingkat: "semua" };
      window.location.hash = "#topik";
      return;
    }

    const filterKatBtn = e.target.closest("[data-filter-kat]");
    if (filterKatBtn) {
      topikFilters.kategori = filterKatBtn.dataset.filterKat;
      appContainer.innerHTML = Views.renderDaftarTopik(appData, topikFilters);
      return;
    }

    const depthBtn = e.target.closest("[data-depth-mode]");
    if (depthBtn) {
      detailDepthMode = depthBtn.dataset.depthMode;
      const topikId = depthBtn.dataset.topikId;
      appContainer.innerHTML = Views.renderDetailTopik(appData, topikId, detailDepthMode);
      return;
    }

    const tlAgama = e.target.closest("[data-tl-agama]");
    if (tlAgama) {
      Features.updateState({ timelineAgama: tlAgama.dataset.tlAgama });
      appContainer.innerHTML = Features.renderLinimasa(appData);
      return;
    }
    const tlItem = e.target.closest("[data-tl-id]");
    if (tlItem) {
      Features.updateState({ selectedTimelineId: tlItem.dataset.tlId });
      appContainer.innerHTML = Features.renderLinimasa(appData);
      return;
    }

    const hrAgama = e.target.closest("[data-hr-agama]");
    if (hrAgama) {
      Features.updateState({ holidayAgama: hrAgama.dataset.hrAgama });
      appContainer.innerHTML = Features.renderKalender(appData);
      return;
    }
    const hrCard = e.target.closest("[data-hr-id]");
    if (hrCard) {
      Features.updateState({ selectedHolidayId: hrCard.dataset.hrId });
      appContainer.innerHTML = Features.renderKalender(appData);
      return;
    }

    const faqKat = e.target.closest("[data-faq-kat]");
    if (faqKat) {
      Features.updateState({ faqKategori: faqKat.dataset.faqKat });
      appContainer.innerHTML = Features.renderFAQ(appData);
      return;
    }
    const faqToggle = e.target.closest("[data-faq-toggle]");
    if (faqToggle) {
      const idx = faqToggle.dataset.faqToggle;
      const ans = document.getElementById(`faq-ans-${idx}`);
      const expanded = faqToggle.getAttribute("aria-expanded") === "true";
      faqToggle.setAttribute("aria-expanded", String(!expanded));
      ans.hidden = expanded;
      faqToggle.lastElementChild.textContent = expanded ? "+" : "−";
      return;
    }

    const quizKat = e.target.closest("[data-quiz-kat]");
    if (quizKat) {
      Features.updateState({
        quizKategori: quizKat.dataset.quizKat,
        quizIndex: 0,
        quizScore: 0,
        quizAnswered: false,
        quizSelectedOption: null
      });
      appContainer.innerHTML = Features.renderKuis(appData);
      return;
    }

    const quizOpt = e.target.closest("[data-quiz-opt]");
    if (quizOpt) {
      const st = Features.getState();
      if (st.quizAnswered) return;
      const selectedIdx = Number(quizOpt.dataset.quizOpt);
      const soalList = appData.kuis.filter(
        (q) => st.quizKategori === "semua" || q.kategori === st.quizKategori
      );
      const currentQ = soalList[st.quizIndex];
      const isCorrect = selectedIdx === currentQ.jawaban_benar;

      Features.updateState({
        quizAnswered: true,
        quizSelectedOption: selectedIdx,
        quizScore: isCorrect ? st.quizScore + 1 : st.quizScore
      });
      appContainer.innerHTML = Features.renderKuis(appData);
      return;
    }

    if (e.target.id === "quizNextBtn") {
      const st = Features.getState();
      Features.updateState({
        quizIndex: st.quizIndex + 1,
        quizAnswered: false,
        quizSelectedOption: null
      });
      appContainer.innerHTML = Features.renderKuis(appData);
      return;
    }

    if (e.target.id === "quizRestartBtn") {
      Features.updateState({
        quizIndex: 0,
        quizScore: 0,
        quizAnswered: false,
        quizSelectedOption: null
      });
      appContainer.innerHTML = Features.renderKuis(appData);
    }
  });

  appContainer.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const interactiveCard = e.target.closest("[data-goto-kategori], [data-hr-id]");
      if (interactiveCard) {
        e.preventDefault();
        interactiveCard.click();
      }
    }
  });

  appContainer.addEventListener("change", (e) => {
    if (e.target.id === "filterAgamaSelect") {
      topikFilters.agama = e.target.value;
      appContainer.innerHTML = Views.renderDaftarTopik(appData, topikFilters);
    } else if (e.target.id === "filterTingkatSelect") {
      topikFilters.tingkat = e.target.value;
      appContainer.innerHTML = Views.renderDaftarTopik(appData, topikFilters);
    } else if (e.target.id === "glossaryAgamaSelect") {
      Features.updateState({ glossaryAgama: e.target.value });
      appContainer.innerHTML = Features.renderGlosarium(appData);
    }
  });

  appContainer.addEventListener("input", (e) => {
    if (e.target.id === "glossarySearchInput") {
      const caretPos = e.target.selectionStart;
      Features.updateState({ glossaryQuery: e.target.value });
      appContainer.innerHTML = Features.renderGlosarium(appData);
      const restoredInput = document.getElementById("glossarySearchInput");
      if (restoredInput) {
        restoredInput.focus();
        restoredInput.setSelectionRange(caretPos, caretPos);
      }
    }
  });

  /* =========================================================
     5. INISIALISASI APLIKASI
     ========================================================= */
  async function init() {
    initTheme();
    try {
      appData = await DataLoader.loadContent();
      renderRoute();
      window.addEventListener("hashchange", renderRoute);
    } catch (err) {
      appContainer.innerHTML = `
        <div class="container empty-state">
          <h2>Gagal Memuat Data Konten</h2>
          <p>
            Pastikan proyek dijalankan melalui server lokal (seperti VS Code Live Server) atau GitHub Pages
            agar browser mengizinkan pembacaan file <code>konten.json</code>.
          </p>
        </div>
      `;
    }
  }

  init();
})();
