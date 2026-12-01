/**
 * data-loader.js
 * Mengambil, menyimpan sementara (cache), dan menyediakan helper kueri data JSON.
 */
const DataLoader = (() => {
  let cachedData = null;

  async function loadContent() {
    if (cachedData) return cachedData;

    try {
      const response = await fetch("data/konten.json");
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      cachedData = await response.json();
      return cachedData;
    } catch (error) {
      console.error("Gagal memuat data/konten.json:", error);
      throw error;
    }
  }

  function escapeHTML(str) {
    if (typeof str !== "string") return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function highlightVerification(text) {
    const safe = escapeHTML(text);
    return safe.replace(
      /\[PERLU VERIFIKASI([^\]]*)\]/g,
      '<span class="badge badge-tingkat-lanjut" title="Fakta atau penanggalan ini perlu diverifikasi lebih lanjut">[PERLU VERIFIKASI$1]</span>'
    );
  }

  return {
    loadContent,
    escapeHTML,
    highlightVerification
  };
})();
