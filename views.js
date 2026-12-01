/**
 * views.js
 * Merender halaman utama:
 * 1. Beranda
 * 2. Daftar Topik per Kategori (dengan filter kategori, agama, tingkat)
 * 3. Halaman Detail Topik (dengan tombol Ringkas vs Mendalam)
 */
const Views = (() => {
  const { escapeHTML, highlightVerification } = DataLoader;

  function renderBeranda(data) {
    const { metadata, topik } = data;

    const kategoriCards = metadata.kategori
      .map((kat) => {
        const jumlahTopik = topik.filter((t) => t.kategori === kat.id).length;
        return `
          <article class="card card-kategori" data-goto-kategori="${escapeHTML(kat.id)}" tabindex="0" role="button">
            <div>
              <div class="card-icon" aria-hidden="true">${kat.ikon}</div>
              <h3>${escapeHTML(kat.nama)}</h3>
              <p>${escapeHTML(kat.deskripsi)}</p>
            </div>
            <div class="card-footer">
              <span>${jumlahTopik} Topik Tersedia</span>
              <span>Jelajahi →</span>
            </div>
          </article>
        `;
      })
      .join("");

    const agamaPills = metadata.agama_tercakup
      .map(
        (agama) => `
        <button type="button" class="pill-btn" data-goto-agama="${escapeHTML(agama)}">
          ${escapeHTML(agama)}
        </button>
      `
      )
      .join("");

    return `
      <div class="container">
        <section class="hero">
          <span class="hero-badge">Literasi Keberagaman Indonesia</span>
          <h1>Memahami Kekayaan Tradisi 6 Agama di Indonesia Secara Netral &amp; Edukatif</h1>
          <p>
            Pelajari sejarah, ajaran pokok, kitab suci, praktik ibadah, hari raya, serta tokoh penting dari
            Islam, Kristen Protestan, Katolik, Hindu, Buddha, dan Khonghucu dalam satu portal interaktif.
          </p>
          <div class="hero-actions">
            <a href="#topik" class="btn btn-primary">Mulai Jelajahi Topik</a>
            <a href="#kuis" class="btn btn-secondary">Uji Pemahaman (Kuis)</a>
            <a href="#linimasa" class="btn btn-secondary">Lihat Linimasa Sejarah</a>
          </div>
        </section>

        <section style="margin-bottom: 2.25rem;">
          <div class="section-header">
            <h2>Eksplorasi Berdasarkan Agama</h2>
            <p>Pilih salah satu dari enam agama yang diakui di Indonesia untuk melihat topik terkait.</p>
          </div>
          <div class="filter-pills">
            ${agamaPills}
          </div>
        </section>

        <section>
          <div class="section-header">
            <h2>Kategori Pembelajaran</h2>
            <p>Materi disusun ke dalam enam pilar pembahasan agar mudah dipelajari secara sistematis.</p>
          </div>
          <div class="grid-3">
            ${kategoriCards}
          </div>
        </section>
      </div>
    `;
  }

  function renderDaftarTopik(data, filters = {}) {
    const { metadata, topik } = data;
    const selectedKategori = filters.kategori || "semua";
    const selectedAgama = filters.agama || "semua";
    const selectedTingkat = filters.tingkat || "semua";

    const filteredTopik = topik.filter((item) => {
      const matchKat = selectedKategori === "semua" || item.kategori === selectedKategori;
      const matchAgama = selectedAgama === "semua" || item.agama === selectedAgama;
      const matchTingkat = selectedTingkat === "semua" || item.tingkat === selectedTingkat;
      return matchKat && matchAgama && matchTingkat;
    });

    const kategoriButtons = [
      `<button type="button" class="pill-btn ${selectedKategori === "semua" ? "active" : ""}" data-filter-kat="semua">Semua Kategori</button>`,
      ...metadata.kategori.map(
        (kat) => `
          <button type="button" class="pill-btn ${selectedKategori === kat.id ? "active" : ""}" data-filter-kat="${escapeHTML(kat.id)}">
            ${kat.ikon} ${escapeHTML(kat.nama)}
          </button>
        `
      )
    ].join("");

    const agamaOptions = [
      `<option value="semua" ${selectedAgama === "semua" ? "selected" : ""}>Semua Agama (6)</option>`,
      ...metadata.agama_tercakup.map(
        (ag) => `<option value="${escapeHTML(ag)}" ${selectedAgama === ag ? "selected" : ""}>${escapeHTML(ag)}</option>`
      )
    ].join("");

    const cardsHTML = filteredTopik.length
      ? filteredTopik
          .map(
            (item) => `
            <article class="card">
              <div>
                <div class="card-meta">
                  <span class="badge badge-agama">${escapeHTML(item.agama)}</span>
                  <span class="badge badge-kategori">${escapeHTML(item.kategori)}</span>
                  <span class="badge badge-tingkat-${escapeHTML(item.tingkat)}">Tingkat: ${escapeHTML(item.tingkat)}</span>
                </div>
                <h3>${escapeHTML(item.judul)}</h3>
                <p>${escapeHTML(item.ringkasan)}</p>
              </div>
              <div class="card-footer">
                <span>Sumber tercantum</span>
                <a href="#detail/${escapeHTML(item.id)}" class="btn btn-primary btn-sm">Baca Materi →</a>
              </div>
            </article>
          `
          )
          .join("")
      : `<div class="empty-state"><p>Tidak ada topik yang sesuai dengan kombinasi filter saat ini.</p></div>`;

    return `
      <div class="container">
        <div class="section-header">
          <h2>Daftar Topik Edukasi</h2>
          <p>Menampilkan ${filteredTopik.length} dari ${topik.length} topik terkurasi lintas agama dan kategori.</p>
        </div>

        <div class="filter-bar">
          <div class="filter-pills" aria-label="Filter Kategori">
            ${kategoriButtons}
          </div>

          <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
            <select class="select-control" id="filterAgamaSelect" aria-label="Filter Agama">
              ${agamaOptions}
            </select>
            <select class="select-control" id="filterTingkatSelect" aria-label="Filter Tingkat Kesulitan">
              <option value="semua" ${selectedTingkat === "semua" ? "selected" : ""}>Semua Tingkat</option>
              <option value="dasar" ${selectedTingkat === "dasar" ? "selected" : ""}>Dasar</option>
              <option value="lanjut" ${selectedTingkat === "lanjut" ? "selected" : ""}>Lanjut</option>
            </select>
          </div>
        </div>

        <div class="${filteredTopik.length ? "grid-2" : ""}">
          ${cardsHTML}
        </div>
      </div>
    `;
  }

  function renderDetailTopik(data, topikId, mode = "ringkas") {
    const { topik } = data;
    const index = topik.findIndex((t) => t.id === topikId);

    if (index === -1) {
      return `
        <div class="container empty-state">
          <h2>Topik tidak ditemukan</h2>
          <p>Materi yang Anda cari tidak tersedia atau tautan berubah.</p>
          <a href="#topik" class="btn btn-primary" style="margin-top: 1rem;">Kembali ke Daftar Topik</a>
        </div>
      `;
    }

    const item = topik[index];
    const prevItem = index > 0 ? topik[index - 1] : null;
    const nextItem = index < topik.length - 1 ? topik[index + 1] : null;
    const hasVerificationTag =
      item.ringkasan.includes("[PERLU VERIFIKASI") || item.penjelasan.includes("[PERLU VERIFIKASI");

    const activeContent = mode === "mendalam" ? item.penjelasan : item.ringkasan;

    return `
      <div class="container">
        <article class="detail-wrapper">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="#beranda">Beranda</a>
            <span>/</span>
            <a href="#topik">Topik</a>
            <span>/</span>
            <span style="text-transform: capitalize;">${escapeHTML(item.kategori)}</span>
          </nav>

          <header class="detail-header">
            <div class="card-meta">
              <span class="badge badge-agama">${escapeHTML(item.agama)}</span>
              <span class="badge badge-kategori">${escapeHTML(item.kategori)}</span>
              <span class="badge badge-tingkat-${escapeHTML(item.tingkat)}">Tingkat: ${escapeHTML(item.tingkat)}</span>
            </div>

            <h1>${escapeHTML(item.judul)}</h1>

            <div class="depth-switcher" role="group" aria-label="Pilih kedalaman penjelasan">
              <button
                type="button"
                class="depth-btn ${mode === "ringkas" ? "active" : ""}"
                data-depth-mode="ringkas"
                data-topik-id="${escapeHTML(item.id)}"
              >
                ⚡ Penjelasan Ringkas
              </button>
              <button
                type="button"
                class="depth-btn ${mode === "mendalam" ? "active" : ""}"
                data-depth-mode="mendalam"
                data-topik-id="${escapeHTML(item.id)}"
              >
                📖 Penjelasan Mendalam
              </button>
            </div>
          </header>

          ${
            hasVerificationTag
              ? `<div class="verification-note">
                  <strong>Catatan Akademik:</strong> Bagian yang ditandai <code>[PERLU VERIFIKASI]</code> memuat variasi penanggalan historis yang disarankan untuk dikonfirmasi lebih lanjut bersama literatur primer atau tokoh agama terkait.
                </div>`
              : ""
          }

          <div class="detail-body">
            <span class="detail-mode-tag">
              ${mode === "mendalam" ? "Mode Baca: Uraian Mendalam" : "Mode Baca: Ringkasan Inti"}
            </span>
            <p>${highlightVerification(activeContent)}</p>
          </div>

          <aside class="source-box">
            <h4>📚 Sumber Rujukan</h4>
            <p>${escapeHTML(item.sumber)}</p>
          </aside>

          <div class="detail-nav">
            ${
              prevItem
                ? `<a href="#detail/${escapeHTML(prevItem.id)}" class="btn btn-secondary">← ${escapeHTML(prevItem.judul)}</a>`
                : `<span></span>`
            }
            ${
              nextItem
                ? `<a href="#detail/${escapeHTML(nextItem.id)}" class="btn btn-secondary">${escapeHTML(nextItem.judul)} →</a>`
                : `<span></span>`
            }
          </div>
        </article>
      </div>
    `;
  }

  return {
    renderBeranda,
    renderDaftarTopik,
    renderDetailTopik
  };
})();
