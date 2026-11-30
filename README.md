# Calendrier de l'Avent 🎁

Site statique (HTML/CSS/JS), sans installation, prêt pour GitHub Pages.

## Personnaliser
- **Mots doux, année, messages « trop tôt »** : modifie `config.js`.
- **Photos** : place-les dans `photos/` et nomme-les `1.jpg`, `2.jpg` … `24.jpg`
  (`.jpeg`, `.png`, `.webp` fonctionnent aussi). Autre nom ? Voir `photoOverrides` dans `config.js`.

## Tester
Ajoute `?date=2026-12-10` à l'adresse pour simuler une date.
Ex. : `index.html?date=2026-12-10` → les cases 1 à 10 sont ouvertes.
(Pour tester en local, ouvre simplement `index.html` dans ton navigateur.)

## Héberger sur GitHub Pages
1. Crée un dépôt sur GitHub (ex. `calendrier-avent`).
2. Envoie-y tout le contenu de ce dossier (`index.html` doit être à la racine du dépôt).
3. Dépôt → **Settings** → **Pages** → *Source* : **Deploy from a branch** → branche `main`, dossier `/ (root)` → **Save**.
4. Après ~1 minute, le site est en ligne sur `https://TON-PSEUDO.github.io/calendrier-avent/`.

> Les photos et messages sont publics si le dépôt est public (et l'URL est devinable). Garde le dépôt privé si tu as un compte qui le permet pour Pages, ou ne mets rien de sensible.
> Le verrouillage se base sur la date de l'appareil : quelqu'un de très motivé peut le contourner en changeant l'heure de son téléphone ou en lisant les fichiers sur GitHub.

## Appli installable (PWA)
Le site est aussi une appli : au premier passage, une bannière propose
**« Installer l'appli »** ou **« Rester sur le web »**. Un lien discret en bas de page permet de rouvrir la proposition plus tard.
- **Android (Chrome)** : vraie fenêtre d'installation.
- **iPhone / iPad (Safari)** : la bannière explique « Partager → Sur l'écran d'accueil » (Apple ne permet pas de faire autrement).
- Une fois installée, l'appli s'ouvre en plein écran et fonctionne même hors connexion.
- Nécessite **https** (GitHub Pages le fournit). Ça ne marche pas en ouvrant `index.html` directement depuis un dossier.
- Si tu changes beaucoup de fichiers, augmente le numéro de version `CACHE` dans `sw.js` (ex. `avent-v2`).
