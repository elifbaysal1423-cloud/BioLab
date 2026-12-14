/* ==========================================================================
   BioLab 10 — Tam Ekran Ders Sunumu Motoru
   Kısayollar: ←/→ (Gezin), Space (İleri), F (Tam Ekran), N (Notlar), G (Izgara)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const slides = Array.from(document.querySelectorAll(".slide"));
  const counterEl = document.getElementById("slide-counter");
  const progressFill = document.getElementById("progress-fill");
  const prevBtn = document.getElementById("pres-prev");
  const nextBtn = document.getElementById("pres-next");
  const fsBtn = document.getElementById("pres-fullscreen");
  const notesBtn = document.getElementById("pres-notes-btn");
  const notesDrawer = document.getElementById("notes-drawer");
  const notesText = document.getElementById("notes-text");
  const gridBtn = document.getElementById("pres-grid-btn");
  const overviewModal = document.getElementById("overview-modal");
  const overviewGrid = document.getElementById("overview-grid");

  let current = 0;

  function buildOverview() {
    if (!overviewGrid) return;
    overviewGrid.innerHTML = slides
      .map((slide, idx) => {
        const title = slide.dataset.title || `Slayt ${idx + 1}`;
        const speaker = slide.dataset.speaker || "BioLab 10";
        return `
          <button class="overview-item" data-goto="${idx}">
            <div style="font-family:var(--font-mono); font-size:0.75rem; color:#5eead4; margin-bottom:0.35rem;">SLAYT ${idx + 1} / ${slides.length}</div>
            <div style="font-weight:800; font-size:0.98rem; margin-bottom:0.4rem;">${title}</div>
            <div style="font-size:0.78rem; color:#94a3b8;">🎤 ${speaker}</div>
          </button>
        `;
      })
      .join("");

    overviewGrid.querySelectorAll(".overview-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        goTo(Number(btn.dataset.goto));
        overviewModal.classList.remove("open");
        gridBtn.classList.remove("active");
      });
    });
  }

  function goTo(index) {
    current = Math.max(0, Math.min(slides.length - 1, index));
    slides.forEach((s, idx) => s.classList.toggle("active", idx === current));

    if (counterEl) {
      counterEl.textContent = `${current + 1} / ${slides.length}`;
    }
    if (progressFill) {
      progressFill.style.width = `${((current + 1) / slides.length) * 100}%`;
    }
    if (notesText) {
      const activeSlide = slides[current];
      const speaker = activeSlide.dataset.speaker || "BioLab 10";
      const note = activeSlide.dataset.note || "Bu slayt için ek konuşmacı notu bulunmuyor.";
      notesText.innerHTML = `<strong style="color:#5eead4;">🎤 Konuşmacı (${speaker}):</strong> ${note}`;
    }
    if (overviewGrid) {
      overviewGrid.querySelectorAll(".overview-item").forEach((el, idx) => {
        el.classList.toggle("active", idx === current);
      });
    }
    if (prevBtn) prevBtn.disabled = current === 0;
    if (nextBtn) nextBtn.disabled = current === slides.length - 1;
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  prevBtn?.addEventListener("click", () => goTo(current - 1));
  nextBtn?.addEventListener("click", () => goTo(current + 1));
  fsBtn?.addEventListener("click", toggleFullscreen);

  notesBtn?.addEventListener("click", () => {
    const open = notesDrawer.classList.toggle("open");
    notesBtn.classList.toggle("active", open);
  });

  gridBtn?.addEventListener("click", () => {
    const open = overviewModal.classList.toggle("open");
    gridBtn.classList.toggle("active", open);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
      if (document.activeElement.tagName !== "BUTTON" && document.activeElement.tagName !== "A") {
        e.preventDefault();
        goTo(current + 1);
      }
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      goTo(current - 1);
    } else if (e.key.toLowerCase() === "f") {
      toggleFullscreen();
    } else if (e.key.toLowerCase() === "n") {
      const open = notesDrawer.classList.toggle("open");
      notesBtn.classList.toggle("active", open);
    } else if (e.key.toLowerCase() === "g") {
      const open = overviewModal.classList.toggle("open");
      gridBtn.classList.toggle("active", open);
    } else if (e.key === "Escape") {
      overviewModal.classList.remove("open");
      gridBtn.classList.remove("active");
    }
  });

  buildOverview();
  goTo(0);
});
