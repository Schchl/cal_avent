/* Installation de l'appli : le visiteur choisit « Installer » ou « Rester sur le web » */
(function () {
  const KEY = "calendrier-avent-install-choice";
  const banner = document.getElementById("install-banner");
  const btnInstall = document.getElementById("install-yes");
  const btnStay = document.getElementById("install-no");
  const steps = document.getElementById("install-steps");
  const stepsText = document.getElementById("install-steps-text");
  const reopen = document.getElementById("install-link");

  /* Enregistrement du service worker (nécessite https, ce que GitHub Pages fournit) */
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }

  const standalone =
    window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  if (standalone) return; // déjà installée : rien à proposer

  const ua = navigator.userAgent;
  const isIOS = /iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const isMobile = isIOS || /android/i.test(ua) || window.matchMedia("(pointer: coarse)").matches;
  let deferredPrompt = null;

  function remember(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function recall() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }

  function showBanner() {
    banner.hidden = false;
    requestAnimationFrame(function () { banner.classList.add("visible"); });
  }
  function hideBanner() {
    banner.classList.remove("visible");
    setTimeout(function () { banner.hidden = true; }, 300);
  }

  function manualInstructions() {
    if (isIOS) {
      stepsText.innerHTML =
        "Sur iPhone / iPad : appuie sur le bouton <strong>Partager</strong> <span aria-hidden='true'>⎙</span> " +
        "en bas de Safari, puis sur <strong>« Sur l’écran d’accueil »</strong>.";
    } else {
      stepsText.innerHTML =
        "Ouvre le menu <strong>⋮</strong> de ton navigateur, puis choisis " +
        "<strong>« Installer l’application »</strong> ou <strong>« Ajouter à l’écran d’accueil »</strong>.";
    }
    steps.hidden = false;
  }

  /* Android / Chrome / Edge : vraie fenêtre d'installation */
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferredPrompt = e;
    reopen.hidden = false;
    if (!recall()) showBanner();
  });

  window.addEventListener("appinstalled", function () {
    deferredPrompt = null;
    remember("installed");
    reopen.hidden = true;
    hideBanner();
  });

  btnInstall.addEventListener("click", function () {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function (choice) {
        remember(choice.outcome === "accepted" ? "installed" : "web");
        deferredPrompt = null;
        hideBanner();
      });
    } else {
      manualInstructions(); // iPhone et navigateurs sans fenêtre d'installation
    }
  });

  btnStay.addEventListener("click", function () {
    remember("web");
    steps.hidden = true;
    hideBanner();
  });

  /* Lien discret en bas de page pour rouvrir la proposition plus tard */
  reopen.addEventListener("click", function () {
    steps.hidden = true;
    if (!deferredPrompt) manualInstructions();
    showBanner();
  });

  /* iPhone et navigateurs mobiles sans événement d'installation */
  if (isMobile) {
    reopen.hidden = false;
    if (isIOS || !("onbeforeinstallprompt" in window)) {
      setTimeout(function () { if (!recall() && !deferredPrompt) showBanner(); }, 1500);
    }
  }
})();
