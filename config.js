/* ============================================================
   RÉGLAGES — c'est le seul fichier que tu as besoin de modifier
   ============================================================ */

const CONFIG = {
  // Année du calendrier (les cases s'ouvrent en décembre de cette année).
  // Une fois l'année passée, toutes les cases restent ouvertes.
  year: 2026,

  // Message affiché quand on clique sur une case pas encore disponible.
  // Un message est choisi au hasard à chaque clic.
  teaseMessages: [
    "ahah tu as vraiment cru que tu allais voir la suite avant le jour même 👀",
    "Curiosité, quand tu nous tiens… Cette case attendra sagement son jour 😏",
    "Non non non, pas touche ! Patience, ça vaut le coup d’attendre 🎁",
    "Je te vois venir de loin 👀 Reviens le jour J !"
  ],

  // Les photos : mets-les dans le dossier "photos/" et nomme-les 1.jpg, 2.jpg … 24.jpg
  // (.jpeg, .png et .webp marchent aussi).
  // Si une photo porte un autre nom, indique-le ici, par exemple :  5: "noel-2019.jpg"
  photoOverrides: {
    // 5: "noel-2019.jpg",
  }
};
