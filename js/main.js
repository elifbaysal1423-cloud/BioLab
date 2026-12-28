/* ==========================================================================
   BioLab 10 — Ortak UI Mantığı, Dinamik Ekip/Ödev Kartları & Kontrol Noktası Quiz
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  renderTeamSection();
  renderAssignmentsArchive();
  initMitochondriaActivity();
  initStructuredGridActivity();
  initQuiz();
});

function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function renderTeamSection() {
  const container = document.getElementById("team-grid");
  if (!container || !window.BIOLAB_DATA) return;

  container.innerHTML = window.BIOLAB_DATA.members
    .map(
      (m) => `
      <article class="card team-card card-interactive">
        <div class="team-avatar" style="background:${m.color}">${m.initials}</div>
        <h3 class="team-name">${m.name}</h3>
        <div class="team-role">${m.role}</div>
        <p class="team-bio">${m.focus}</p>
      </article>
    `
    )
    .join("");
}

function renderAssignmentsArchive() {
  const container = document.getElementById("assignments-grid");
  if (!container || !window.BIOLAB_DATA) return;

  container.innerHTML = window.BIOLAB_DATA.assignments
    .map((item) => {
      const badgeClass = `badge-${item.statusType}`;
      const actionHtml = item.links
        ? `
          <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-top:1.15rem;">
            <a class="btn btn-primary btn-sm" href="${item.links.guide}">Ödevi Aç →</a>
            <a class="btn btn-secondary btn-sm" href="${item.links.simulation}">Simülasyon</a>
            <a class="btn btn-secondary btn-sm" href="${item.links.presentation}">Sunum</a>
            <a class="btn btn-secondary btn-sm" href="${item.links.brochure}">Broşür</a>
          </div>
        `
        : `<p style="margin-top:1rem; font-size:0.84rem; color:var(--ink-muted); font-weight:600;">Yeni ödev hazırlandığında buradan seçilebilecektir.</p>`;

      return `
        <article class="card card-interactive" style="display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; margin-bottom:0.85rem;">
              <span class="badge ${badgeClass}">${item.number ? item.number + " • " : ""}${item.status}</span>
              <span style="font-size:0.8rem; color:var(--ink-muted); font-weight:600;">${item.date}</span>
            </div>
            <div style="font-size:0.82rem; font-weight:700; color:var(--teal-700); margin-bottom:0.25rem;">${item.theme}</div>
            <h3 style="font-size:1.25rem; margin-bottom:0.55rem;">${item.title}</h3>
            <p style="font-size:0.93rem; color:var(--ink-secondary); margin:0;">${item.summary}</p>
          </div>
          ${actionHtml}
        </article>
      `;
    })
    .join("");
}

/* Sayfa 56 — Mitokondri Yapısı Numaralı Etkinlik */
function initMitochondriaActivity() {
  const checkBtn = document.getElementById("check-mito-btn");
  const resetBtn = document.getElementById("reset-mito-btn");
  const feedback = document.getElementById("mito-feedback");
  if (!checkBtn) return;

  const answers = {
    "mito-1": "dis-zar",
    "mito-2": "krista",
    "mito-3": "matriks",
    "mito-4": "zarlar-arasi"
  };

  checkBtn.addEventListener("click", () => {
    let score = 0;
    Object.entries(answers).forEach(([id, expected]) => {
      const select = document.getElementById(id);
      if (!select) return;
      if (select.value === expected) {
        score++;
        select.style.borderColor = "#059669";
        select.style.background = "#ecfdf5";
      } else {
        select.style.borderColor = "#e11d48";
        select.style.background = "#fff1f2";
      }
    });

    if (feedback) {
      if (score === 4) {
        feedback.innerHTML = `<strong style="color:#059669;">Tebrikler! 4/4 doğru eşleştirme.</strong> Mitokondrinin tüm bölümlerini eksiksiz tanıdın.`;
      } else {
        feedback.innerHTML = `<strong style="color:#d97706;">${score}/4 doğru.</strong> İpucu: Kıvrımlı iç zar <em>Krista (ETS)</em>, iç sıvı kısım <em>Matriks (Krebs)</em> olarak adlandırılır.`;
      }
    }
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      Object.keys(answers).forEach((id) => {
        const select = document.getElementById(id);
        if (!select) return;
        select.value = "";
        select.style.borderColor = "";
        select.style.background = "";
      });
      if (feedback) feedback.textContent = "";
    });
  }
}

/* Sayfa 64–65 — 8. Etkinlik İnteraktif Yapılandırılmış Grid */
function initStructuredGridActivity() {
  const container = document.getElementById("structured-grid-questions");
  const checkBtn = document.getElementById("check-sgrid-btn");
  const resetBtn = document.getElementById("reset-sgrid-btn");
  const feedback = document.getElementById("sgrid-feedback");
  if (!container || !window.BIOLAB_DATA?.besinStructuredGridQuestions) return;

  const items = window.BIOLAB_DATA.besinStructuredGridQuestions;
  const selections = items.map(() => new Set());

  container.innerHTML = items
    .map(
      (item, qIdx) => `
      <div class="sgrid-q-row" data-qidx="${qIdx}">
        <div style="font-weight:700; font-size:0.95rem; color:var(--ink);">${item.label}</div>
        <div class="sgrid-chips">
          ${Array.from({ length: 12 }, (_, i) => i + 1)
            .map(
              (num) =>
                `<button type="button" class="sgrid-chip" data-qidx="${qIdx}" data-num="${num}">${num}</button>`
            )
            .join("")}
        </div>
        <div class="sgrid-q-note" id="sgrid-note-${qIdx}"></div>
      </div>
    `
    )
    .join("");

  container.querySelectorAll(".sgrid-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const qIdx = Number(chip.dataset.qidx);
      const num = Number(chip.dataset.num);
      if (selections[qIdx].has(num)) {
        selections[qIdx].delete(num);
        chip.classList.remove("selected");
      } else {
        selections[qIdx].add(num);
        chip.classList.add("selected");
      }
    });
  });

  checkBtn?.addEventListener("click", () => {
    let correctCount = 0;
    items.forEach((item, qIdx) => {
      const row = container.querySelector(`.sgrid-q-row[data-qidx="${qIdx}"]`);
      const note = document.getElementById(`sgrid-note-${qIdx}`);
      const chosen = Array.from(selections[qIdx]).sort((a, b) => a - b);
      const expected = [...item.answers].sort((a, b) => a - b);
      const isMatch =
        chosen.length === expected.length &&
        chosen.every((val, idx) => val === expected[idx]);

      row.classList.remove("ok", "bad");
      if (isMatch) {
        correctCount++;
        row.classList.add("ok");
        note.innerHTML = `<span style="color:#059669;">✓ Doğru! (${expected.join(", ")}) — ${item.hint}</span>`;
      } else {
        row.classList.add("bad");
        note.innerHTML = `<span style="color:#be123c;">✕ Doğru kutucuklar: <strong>${expected.join(", ")}</strong> — ${item.hint}</span>`;
      }
    });

    if (feedback) {
      if (correctCount === items.length) {
        feedback.innerHTML = `<span style="color:#059669;">🎉 Harika! ${correctCount}/${items.length} tam puan — Yapılandırılmış Grid'i eksiksiz çözdün!</span>`;
      } else {
        feedback.innerHTML = `<span style="color:#d97706;">${correctCount}/${items.length} doğru. Kırmızı işaretli satırların açıklamalarına göz atıp tekrar deneyebilirsin.</span>`;
      }
    }
  });

  resetBtn?.addEventListener("click", () => {
    selections.forEach((s) => s.clear());
    container.querySelectorAll(".sgrid-chip").forEach((c) => c.classList.remove("selected"));
    container.querySelectorAll(".sgrid-q-row").forEach((r) => r.classList.remove("ok", "bad"));
    items.forEach((_, qIdx) => {
      const note = document.getElementById(`sgrid-note-${qIdx}`);
      if (note) note.textContent = "";
    });
    if (feedback) feedback.textContent = "";
  });
}

/* Kontrol Noktası — 8 Soruluk İnteraktif Quiz (Ödev 01 & Ödev 02 destekli) */
function initQuiz() {
  const quizContainer = document.getElementById("quiz-container");
  if (!quizContainer || !window.BIOLAB_DATA) return;

  const isBesin = quizContainer.dataset.quiz === "besin";
  const questions = isBesin
    ? window.BIOLAB_DATA.besinQuizQuestions
    : window.BIOLAB_DATA.quizQuestions;
  const simLink = isBesin ? "besin-simulasyon.html" : "simulasyon.html";
  const successMsg = isBesin
    ? "Harika! Farklı besin gruplarından enerji eldesi ve 8. Etkinlik kazanımlarına tamamen hakimsin."
    : "Harika! 10. sınıf yeni müfredatındaki 3 evreli oksijenli solunum kazanımlarına tamamen hakimsin.";
  const retryMsg = isBesin
    ? "Güzel bir deneme! Yukarıdaki besin katılım yolları tablosuna veya canlı simülasyona göz atıp tekrar deneyebilirsin."
    : "Güzel bir deneme! Yukarıdaki 3 evre özetine veya interaktif simülasyona göz atıp tekrar deneyebilirsin.";

  let currentIndex = 0;
  let score = 0;
  let answered = false;

  function renderQuestion() {
    if (currentIndex >= questions.length) {
      const percent = Math.round((score / questions.length) * 100);
      quizContainer.innerHTML = `
        <div style="text-align:center; padding:1rem 0;">
          <span class="badge badge-teal" style="margin-bottom:0.75rem;">Kontrol Noktası Tamamlandı</span>
          <h3 style="font-size:1.75rem; margin-bottom:0.5rem;">Skorun: ${score} / ${questions.length} (%${percent})</h3>
          <p style="color:var(--ink-secondary); max-width:48ch; margin:0 auto 1.5rem;">
            ${percent >= 75 ? successMsg : retryMsg}
          </p>
          <div style="display:flex; justify-content:center; gap:0.75rem; flex-wrap:wrap;">
            <button class="btn btn-primary" id="quiz-restart">Testi Tekrar Çöz</button>
            <a class="btn btn-secondary" href="${simLink}">Simülasyona Git</a>
          </div>
        </div>
      `;
      document.getElementById("quiz-restart").addEventListener("click", () => {
        currentIndex = 0;
        score = 0;
        answered = false;
        renderQuestion();
      });
      return;
    }

    const q = questions[currentIndex];
    answered = false;

    quizContainer.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:1rem; margin-bottom:1rem;">
        <span class="badge badge-teal">Soru ${currentIndex + 1} / ${questions.length}</span>
        <span style="font-size:0.88rem; font-weight:700; color:var(--ink-muted);">Puan: ${score}</span>
      </div>
      <h3 style="font-size:1.2rem; margin-bottom:0.5rem;">${q.question}</h3>
      <div class="quiz-options">
        ${q.options
          .map(
            (opt, idx) =>
              `<button class="quiz-option" data-idx="${idx}">${String.fromCharCode(65 + idx)}) ${opt}</button>`
          )
          .join("")}
      </div>
      <div id="quiz-explain" style="margin-top:1.15rem; display:none;"></div>
      <div style="margin-top:1.25rem; display:flex; justify-content:flex-end;">
        <button class="btn btn-primary btn-sm" id="quiz-next" style="display:none;">
          ${currentIndex === questions.length - 1 ? "Sonucu Gör →" : "Sonraki Soru →"}
        </button>
      </div>
    `;

    const optionButtons = quizContainer.querySelectorAll(".quiz-option");
    const explainBox = document.getElementById("quiz-explain");
    const nextBtn = document.getElementById("quiz-next");

    optionButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const selected = Number(btn.dataset.idx);
        optionButtons.forEach((b) => (b.disabled = true));

        if (selected === q.correct) {
          score++;
          btn.classList.add("correct");
          explainBox.innerHTML = `<div class="callout"><div class="callout-title">✓ Doğru Cevap</div><p style="margin:0; font-size:0.92rem;">${q.explanation}</p></div>`;
        } else {
          btn.classList.add("wrong");
          optionButtons[q.correct].classList.add("correct");
          explainBox.innerHTML = `<div class="callout callout-amber"><div class="callout-title" style="color:var(--atp);">✕ Yanlış — Doğru Açıklama</div><p style="margin:0; font-size:0.92rem;">${q.explanation}</p></div>`;
        }

        explainBox.style.display = "block";
        nextBtn.style.display = "inline-flex";
      });
    });

    nextBtn.addEventListener("click", () => {
      currentIndex++;
      renderQuestion();
    });
  }

  renderQuestion();
}
