/* Calendrier de l'Avent — logique d'ouverture des cases */

(function () {
  const STORAGE_KEY = "calendrier-avent-" + CONFIG.year;
  const EXTENSIONS = ["jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG"];

  const calendar = document.getElementById("calendar");
  const reveal = document.getElementById("reveal");
  const revealDay = document.getElementById("reveal-title");
  const revealImg = document.getElementById("reveal-img");
  const revealMissing = document.getElementById("reveal-missing");
  const revealMessage = document.getElementById("reveal-message");
  const tease = document.getElementById("tease");
  const teaseText = document.getElementById("tease-text");

  /* ----- Date du jour -----
     Pour tester : ajoute ?date=2026-12-10 à l'adresse de la page. */
  function getToday() {
    const param = new URLSearchParams(location.search).get("date");
    if (param && /^\d{4}-\d{2}-\d{2}$/.test(param)) {
      const [y, m, d] = param.split("-").map(Number);
      return new Date(y, m - 1, d);
    }
    return new Date();
  }

  const today = getToday();

  function isUnlocked(day) {
    const y = today.getFullYear();
    if (y > CONFIG.year) return true;          // l'année est passée : tout est ouvert
    if (y < CONFIG.year) return false;         // pas encore la bonne année
    if (today.getMonth() < 11) return false;   // avant décembre
    return day <= today.getDate();             // décembre : jusqu'au jour J compris
  }

  function isToday(day) {
    return today.getFullYear() === CONFIG.year && today.getMonth() === 11 && today.getDate() === day;
  }

  /* ----- Cases déjà ouvertes (mémorisées dans le navigateur) ----- */
  function loadOpened() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch (e) { return []; }
  }
  function saveOpened(list) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (e) { /* ignoré */ }
  }
  let opened = loadOpened();

  /* ----- Photos : essaie plusieurs extensions ----- */
  function showPhoto(day) {
    revealImg.hidden = false;
    revealMissing.hidden = true;
    revealImg.alt = "Photo du " + day + " décembre";

    const override = CONFIG.photoOverrides && CONFIG.photoOverrides[day];
    const candidates = override
      ? ["photos/" + override]
      : EXTENSIONS.map(function (ext) { return "photos/" + day + "." + ext; });

    let i = 0;
    revealImg.onerror = function () {
      i += 1;
      if (i < candidates.length) {
        revealImg.src = candidates[i];
      } else {
        revealImg.hidden = true;
        revealMissing.hidden = false;
      }
    };
    revealImg.src = candidates[0];
  }

  /* ----- Construction de la grille ----- */
  function buildDoor(day) {
    const unlocked = isUnlocked(day);
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "door " + (unlocked ? "" : "locked");
    btn.dataset.day = day;

    const num = document.createElement("span");
    num.textContent = day;
    btn.appendChild(num);

    if (!unlocked) {
      const lock = document.createElement("i");
      lock.className = "lock";
      lock.textContent = "🔒";
      lock.setAttribute("aria-hidden", "true");
      btn.appendChild(lock);
      btn.setAttribute("aria-label", "Case du " + day + " décembre, pas encore disponible");
    } else {
      btn.setAttribute("aria-label", "Ouvrir la case du " + day + " décembre");
    }

    if (isToday(day)) btn.classList.add("today");
    if (unlocked && opened.indexOf(day) !== -1) markOpened(btn);

    btn.addEventListener("click", function () { onDoorClick(day, btn); });
    li.appendChild(btn);
    return li;
  }

  function markOpened(btn) {
    btn.classList.add("opened");
    if (!btn.querySelector(".check")) {
      const c = document.createElement("i");
      c.className = "check";
      c.textContent = "💛";
      c.setAttribute("aria-hidden", "true");
      btn.appendChild(c);
    }
  }

  function onDoorClick(day, btn) {
    if (!isUnlocked(day)) {
      // Case verrouillée : on secoue et on se moque gentiment
      btn.classList.remove("shake");
      void btn.offsetWidth;
      btn.classList.add("shake");
      const list = CONFIG.teaseMessages;
      teaseText.textContent = list[Math.floor(Math.random() * list.length)];
      tease.showModal();
      return;
    }

    revealDay.textContent = day + " décembre";
    revealMessage.textContent = CONFIG.messages[day - 1] || "";
    showPhoto(day);
    reveal.showModal();

    if (opened.indexOf(day) === -1) {
      opened.push(day);
      saveOpened(opened);
    }
    markOpened(btn);
    btn.classList.remove("today");
  }

  /* Fermer en cliquant à côté de la fenêtre */
  [reveal, tease].forEach(function (dlg) {
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg) dlg.close();
    });
  });

  for (let d = 1; d <= 24; d++) calendar.appendChild(buildDoor(d));

  /* Sous-titre selon la situation */
  const sub = document.getElementById("subtitle");
  if (today.getFullYear() === CONFIG.year && today.getMonth() < 11) {
    sub.textContent = "Rendez-vous le 1er décembre. Pas avant 😉";
  } else if (today.getFullYear() > CONFIG.year) {
    sub.textContent = "Toutes les cases sont ouvertes. Revenez les relire quand vous voulez 💛";
  }
})();
