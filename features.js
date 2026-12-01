/**
 * features.js
 * Fitur interaktif:
 * 1. Linimasa sejarah yang bisa diklik
 * 2. Kalender hari raya beserta penjelasannya
 * 3. Glosarium istilah dengan pencarian
 * 4. FAQ yang dapat disaring per kategori
 * 5. Kuis per kategori dengan penjelasan jawaban
 */
const Features = (() => {
  const { escapeHTML, highlightVerification } = DataLoader;

  let state = {
    timelineAgama: "semua",
    selectedTimelineId: null,
    holidayAgama: "semua",
    selectedHolidayId: null,
    glossaryQuery: "",
    glossaryAgama: "semua",
    faqKategori: "semua",
    quizKategori: "semua",
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    quizSelectedOption: null
  };

  function renderLinimasa(data) {
    const filtered = data.linimasa.filter(
      (item) => state.timelineAgama === "semua" || item.agama === state.timelineAgama
    );

    if (!filtered.some((i) => i.id === state.selectedTimelineId)) {
      state.selectedTimelineId = filtered.length ? filtered[0].id : null;
    }

    const activeEvent = filtered.find((i) => i.id === state.selectedTimelineId);

    const agamaButtons = [
      `<button type="button" class="pill-btn ${state.timelineAgama === "semua" ? "active" : ""}" data-tl-agama="semua">Semua Agama</button>`,
      ...data.metadata.agama_tercakup.map(
        (ag) => `<button type="button" class="pill-btn ${state.timelineAgama === ag ? "active" : ""}" data-tl-agama="${escapeHTML(ag)}">${escapeHTML(ag)}</button>`
      )
    ].join("");

    const listHTML = filtered
      .map(
        (ev) => `
        <button
          type="button"
          class="timeline-item ${ev.id === state.selectedTimelineId ? "active" : ""}"
          data-tl-id="${escapeHTML(ev.id)}"
        >
          <span class="timeline-year">${highlightVerification(ev.tahun)} • ${escapeHTML(ev.agama)}</span>
          <strong>${escapeHTML(ev.judul)}</strong>
          <p style="font-size: 0.86rem; color: var(--text-secondary); margin-top: 0.25rem;">
            ${escapeHTML(ev.ringkasan)}
          </p>
        </button>
      `
      )
      .join("");

    const detailPanel = activeEvent
      ? `
        <aside class="timeline-detail-panel" aria-live="polite">
          <div class="card-meta">
            <span class="badge badge-agama">${escapeHTML(activeEvent.agama)}</span>
            <span class="badge badge-kategori">${highlightVerification(activeEvent.tahun)}</span>
          </div>
          <h3 style="font-size: 1.35rem; margin-bottom: 0.75rem;">${escapeHTML(activeEvent.judul)}</h3>
          <p style="color: var(--text-secondary); margin-bottom: 1.25rem; line-height: 1.75;">
            ${highlightVerification(activeEvent.detail)}
          </p>
          <div class="source-box" style="margin-bottom: 0;">
            <h4>📚 Sumber Rujukan</h4>
            <p>${escapeHTML(activeEvent.sumber)}</p>
          </div>
        </aside>
      `
      : `<div class="empty-state"><p>Tidak ada peristiwa untuk filter ini.</p></div>`;

    return `
      <div class="container">
        <div class="section-header">
          <h2>Linimasa Sejarah Lintas Agama</h2>
          <p>Klik salah satu tonggak peristiwa di sebelah kiri untuk membaca konteks sejarah lengkapnya.</p>
        </div>

        <div class="filter-bar">
          <div class="filter-pills">${agamaButtons}</div>
        </div>

        <div class="timeline-layout">
          <div class="timeline-list">${listHTML}</div>
          ${detailPanel}
        </div>
      </div>
    `;
  }

  function renderKalender(data) {
    const filtered = data.kalender_hari_raya.filter(
      (hr) => state.holidayAgama === "semua" || hr.agama === state.holidayAgama
    );

    if (!filtered.some((h) => h.id === state.selectedHolidayId)) {
      state.selectedHolidayId = filtered.length ? filtered[0].id : null;
    }

    const selectedHoliday = filtered.find((h) => h.id === state.selectedHolidayId);

    const agamaButtons = [
      `<button type="button" class="pill-btn ${state.holidayAgama === "semua" ? "active" : ""}" data-hr-agama="semua">Semua Agama</button>`,
      ...data.metadata.agama_tercakup.map(
        (ag) => `<button type="button" class="pill-btn ${state.holidayAgama === ag ? "active" : ""}" data-hr-agama="${escapeHTML(ag)}">${escapeHTML(ag)}</button>`
      )
    ].join("");

    const bannerHTML = selectedHoliday
      ? `
        <section class="holiday-detail-banner" aria-live="polite">
          <div class="card-meta">
            <span class="badge badge-agama">${escapeHTML(selectedHoliday.agama)}</span>
            <span class="badge badge-kategori">🗓️ ${highlightVerification(selectedHoliday.waktu)}</span>
          </div>
          <h3 style="font-size: 1.35rem; margin-bottom: 0.6rem;">${escapeHTML(selectedHoliday.nama)}</h3>
          <p style="color: var(--text-secondary); margin-bottom: 1rem;">${escapeHTML(selectedHoliday.penjelasan)}</p>
          <p style="font-size: 0.85rem; color: var(--text-muted);"><strong>Sumber:</strong> ${escapeHTML(selectedHoliday.sumber)}</p>
        </section>
      `
      : "";

    const cardsHTML = filtered
      .map(
        (hr) => `
        <article
          class="card holiday-card ${hr.id === state.selectedHolidayId ? "active" : ""}"
          data-hr-id="${escapeHTML(hr.id)}"
          tabindex="0"
          role="button"
        >
          <div>
            <div class="holiday-date-tag">${highlightVerification(hr.waktu)}</div>
            <div class="card-meta">
              <span class="badge badge-agama">${escapeHTML(hr.agama)}</span>
            </div>
            <h3>${escapeHTML(hr.nama)}</h3>
            <p>${escapeHTML(hr.ringkasan)}</p>
          </div>
          <div class="card-footer">
            <span>Klik untuk detail makna</span>
            <span>Lihat →</span>
          </div>
        </article>
      `
      )
      .join("");

    return `
      <div class="container">
        <div class="section-header">
          <h2>Kalender Hari Raya Keagamaan</h2>
          <p>Pilih kartu hari raya untuk melihat waktu pelaksanaan, tradisi, dan makna spiritualnya.</p>
        </div>

        <div class="filter-bar">
          <div class="filter-pills">${agamaButtons}</div>
        </div>

        ${bannerHTML}

        <div class="grid-3">
          ${cardsHTML}
        </div>
      </div>
    `;
  }

  function renderGlosarium(data) {
    const q = state.glossaryQuery.trim().toLowerCase();
    const filtered = data.glosarium.filter((item) => {
      const matchAgama = state.glossaryAgama === "semua" || item.agama === state.glossaryAgama;
      const matchQuery =
        !q ||
        item.istilah.toLowerCase().includes(q) ||
        item.definisi.toLowerCase().includes(q) ||
        item.agama.toLowerCase().includes(q);
      return matchAgama && matchQuery;
    });

    const agamaOptions = [
      `<option value="semua" ${state.glossaryAgama === "semua" ? "selected" : ""}>Semua Agama</option>`,
      ...data.metadata.agama_tercakup.map(
        (ag) => `<option value="${escapeHTML(ag)}" ${state.glossaryAgama === ag ? "selected" : ""}>${escapeHTML(ag)}</option>`
      )
    ].join("");

    const listHTML = filtered.length
      ? filtered
          .map(
            (g) => `
            <article class="card">
              <div>
                <div class="card-meta">
                  <span class="badge badge-agama">${escapeHTML(g.agama)}</span>
                  <span class="badge badge-kategori">${escapeHTML(g.kategori)}</span>
                </div>
                <h3>${escapeHTML(g.istilah)}</h3>
                <p>${escapeHTML(g.definisi)}</p>
              </div>
              <div class="card-footer">
                <span style="color: var(--text-muted); font-weight: 500;">Sumber: ${escapeHTML(g.sumber)}</span>
              </div>
            </article>
          `
          )
          .join("")
      : `<div class="empty-state"><p>Istilah "${escapeHTML(state.glossaryQuery)}" tidak ditemukan.</p></div>`;

    return `
      <div class="container">
        <div class="section-header">
          <h2>Glosarium Istilah Keagamaan</h2>
          <p>Cari istilah kunci beserta definisi netralnya dari enam tradisi keagamaan.</p>
        </div>

        <div class="filter-bar">
          <input
            type="search"
            id="glossarySearchInput"
            class="search-input"
            placeholder="Ketik istilah atau kata kunci (mis. Tauhid, Ekaristi, Ren)..."
            value="${escapeHTML(state.glossaryQuery)}"
            aria-label="Cari istilah glosarium"
          />
          <select id="glossaryAgamaSelect" class="select-control" aria-label="Filter agama glosarium">
            ${agamaOptions}
          </select>
        </div>

        <div class="${filtered.length ? "grid-2" : ""}">
          ${listHTML}
        </div>
      </div>
    `;
  }

  function renderFAQ(data) {
    const filtered = data.faq.filter(
      (f) => state.faqKategori === "semua" || f.kategori === state.faqKategori
    );

    const kategoriButtons = [
      `<button type="button" class="pill-btn ${state.faqKategori === "semua" ? "active" : ""}" data-faq-kat="semua">Semua Kategori</button>`,
      ...data.metadata.kategori.map(
        (kat) => `<button type="button" class="pill-btn ${state.faqKategori === kat.id ? "active" : ""}" data-faq-kat="${escapeHTML(kat.id)}">${kat.ikon} ${escapeHTML(kat.nama)}</button>`
      )
    ].join("");

    const itemsHTML = filtered
      .map(
        (f, idx) => `
        <div class="faq-item">
          <button type="button" class="faq-question" data-faq-toggle="${idx}" aria-expanded="false">
            <span>
              <span class="badge badge-agama" style="margin-right: 0.4rem;">${escapeHTML(f.agama)}</span>
              <span class="badge badge-kategori" style="margin-right: 0.5rem;">${escapeHTML(f.kategori)}</span>
              ${escapeHTML(f.pertanyaan)}
            </span>
            <span aria-hidden="true">+</span>
          </button>
          <div class="faq-answer" id="faq-ans-${idx}" hidden>
            <p style="margin-bottom: 0.5rem;">${escapeHTML(f.jawaban)}</p>
            <small style="color: var(--text-muted);">Sumber: ${escapeHTML(f.sumber)}</small>
          </div>
        </div>
      `
      )
      .join("");

    return `
      <div class="container">
        <div class="section-header">
          <h2>Pertanyaan yang Sering Diajukan (FAQ)</h2>
          <p>Saring pertanyaan berdasarkan kategori topik untuk memahami konsep dasar secara cepat.</p>
        </div>

        <div class="filter-bar">
          <div class="filter-pills">${kategoriButtons}</div>
        </div>

        <div class="faq-list">
          ${itemsHTML}
        </div>
      </div>
    `;
  }

  function renderKuis(data) {
    const soalList = data.kuis.filter(
      (q) => state.quizKategori === "semua" || q.kategori === state.quizKategori
    );

    const kategoriButtons = [
      `<button type="button" class="pill-btn ${state.quizKategori === "semua" ? "active" : ""}" data-quiz-kat="semua">Semua Kategori (${data.kuis.length})</button>`,
      ...data.metadata.kategori.map((kat) => {
        const count = data.kuis.filter((q) => q.kategori === kat.id).length;
        return `<button type="button" class="pill-btn ${state.quizKategori === kat.id ? "active" : ""}" data-quiz-kat="${escapeHTML(kat.id)}">${kat.ikon} ${escapeHTML(kat.nama)} (${count})</button>`;
      })
    ].join("");

    let quizBodyHTML = "";

    if (!soalList.length) {
      quizBodyHTML = `<div class="empty-state"><p>Belum ada soal untuk kategori ini.</p></div>`;
    } else if (state.quizIndex >= soalList.length) {
      const persen = Math.round((state.quizScore / soalList.length) * 100);
      quizBodyHTML = `
        <div class="quiz-box" style="text-align: center;">
          <span class="hero-badge">Kuis Selesai</span>
          <h3 style="font-size: 1.6rem; margin-bottom: 0.5rem;">Skor Anda: ${state.quizScore} / ${soalList.length} (${persen}%)</h3>
          <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">
            Terima kasih telah berlatih. Anda dapat mengulang kuis ini atau memilih kategori lainnya.
          </p>
          <button type="button" class="btn btn-primary" id="quizRestartBtn">Ulangi Kuis Kategori Ini</button>
        </div>
      `;
    } else {
      const currentQ = soalList[state.quizIndex];
      const progressPct = ((state.quizIndex + 1) / soalList.length) * 100;

      const optionsHTML = currentQ.pilihan
        .map((opt, idx) => {
          let cls = "quiz-option";
          if (state.quizAnswered) {
            if (idx === currentQ.jawaban_benar) cls += " correct";
            else if (idx === state.quizSelectedOption) cls += " wrong";
          }
          return `
            <button
              type="button"
              class="${cls}"
              data-quiz-opt="${idx}"
              ${state.quizAnswered ? "disabled" : ""}
            >
              ${String.fromCharCode(65 + idx)}. ${escapeHTML(opt)}
            </button>
          `;
        })
        .join("");

      quizBodyHTML = `
        <div class="quiz-box">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
            <span style="font-size: 0.86rem; font-weight: 700; color: var(--text-muted);">
              Pertanyaan ${state.quizIndex + 1} dari ${soalList.length}
            </span>
            <div>
              <span class="badge badge-agama">${escapeHTML(currentQ.agama)}</span>
              <span class="badge badge-kategori">${escapeHTML(currentQ.kategori)}</span>
            </div>
          </div>

          <div class="quiz-progress-bar">
            <div class="quiz-progress-fill" style="width: ${progressPct}%;"></div>
          </div>

          <h3 style="font-size: 1.2rem; line-height: 1.45;">${escapeHTML(currentQ.pertanyaan)}</h3>

          <div class="quiz-options">
            ${optionsHTML}
          </div>

          ${
            state.quizAnswered
              ? `
                <div class="quiz-explanation">
                  <strong>${state.quizSelectedOption === currentQ.jawaban_benar ? "✅ Jawaban Benar!" : "❌ Belum Tepat."}</strong>
                  <p style="margin-top: 0.35rem;">${escapeHTML(currentQ.penjelasan)}</p>
                </div>
                <div style="margin-top: 1.25rem; text-align: right;">
                  <button type="button" class="btn btn-primary" id="quizNextBtn">
                    ${state.quizIndex + 1 < soalList.length ? "Pertanyaan Berikutnya →" : "Lihat Hasil Akhir"}
                  </button>
                </div>
              `
              : ""
          }
        </div>
      `;
    }

    return `
      <div class="container">
        <div class="section-header">
          <h2>Kuis Interaktif Per Kategori</h2>
          <p>Pilih kategori materi dan uji pemahaman Anda lengkap dengan pembahasan setiap jawaban.</p>
        </div>

        <div class="filter-bar">
          <div class="filter-pills">${kategoriButtons}</div>
        </div>

        ${quizBodyHTML}
      </div>
    `;
  }

  function updateState(patch) {
    state = { ...state, ...patch };
  }

  function getState() {
    return state;
  }

  return {
    renderLinimasa,
    renderKalender,
    renderGlosarium,
    renderFAQ,
    renderKuis,
    updateState,
    getState
  };
})();
