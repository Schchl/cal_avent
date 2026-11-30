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
  },

  // Les mots doux : un par case (le jour 1 est le premier de la liste),
  // tous adressés à toute la famille. Modifie-les, rends-les plus perso !
  messages: [
    /*  1 */ "Joyeux 1er décembre ! Pendant 24 jours, une petite surprise vous attend chaque matin. Prêts ? 🎄",
    /*  2 */ "Merci d’être ma famille. Avec vous, je sais que j’ai toujours un endroit où me sentir chez moi 💛",
    /*  3 */ "Chez nous, il y a des fous rires, des repas qui durent trop longtemps et des souvenirs qu’on se racontera toute la vie.",
    /*  4 */ "Vous êtes les personnes qui me connaissent le mieux, avec mes qualités et mes défauts. Merci de m’aimer comme je suis.",
    /*  5 */ "Une pensée pour les repas de famille, le bruit, les discussions qui partent dans tous les sens. C’est mon endroit préféré au monde.",
    /*  6 */ "Merci d’avoir toujours été là, pour les grandes choses comme pour les toutes petites.",
    /*  7 */ "Nos private jokes que personne d’autre ne comprend : voilà un trésor qui vaut plus que tous les cadeaux 😄",
    /*  8 */ "Si je suis la personne que je suis aujourd’hui, c’est en grande partie grâce à vous. Merci.",
    /*  9 */ "On se chamaille, on se réconcilie, et on finit toujours par se retrouver. C’est ça, une famille 🫶",
    /* 10 */ "Merci pour votre écoute, vos conseils et votre façon de croire en moi, même quand j’ai des doutes.",
    /* 11 */ "Je ne vous le dis sans doute pas assez : vous comptez énormément pour moi.",
    /* 12 */ "Merci pour tous ces coups de main, ces trajets, ces « t’inquiète pas, on va régler ça ». Vous êtes mon filet de sécurité.",
    /* 13 */ "Déjà la moitié du chemin ! Je me demande si vous avez essayé de deviner la suite 👀",
    /* 14 */ "Notre famille n’est pas parfaite, mais c’est la mienne, et je ne l’échangerais pour rien au monde.",
    /* 15 */ "Votre sourire et votre bienveillance rendent la maison plus chaleureuse que n’importe quelle guirlande ✨",
    /* 16 */ "Merci d’être là quand j’ai besoin d’une oreille, d’un fou rire ou d’un conseil honnête.",
    /* 17 */ "Je suis fière de la famille qu’on est, et de tout ce qu’on traverse ensemble.",
    /* 18 */ "Si je pouvais, je mettrais tous vos fous rires dans une boîte pour les ressortir les jours de grisaille 🎁",
    /* 19 */ "Les petites habitudes, les traditions, les blagues qui reviennent chaque année : j’y tiens plus que vous ne l’imaginez.",
    /* 20 */ "Plus que quelques jours avant Noël ! Merci pour votre patience, votre humour et tout l’amour que vous donnez.",
    /* 21 */ "Peu importe la distance ou le planning chargé, vous êtes toujours dans mes pensées 💭",
    /* 22 */ "Merci pour tous les souvenirs déjà faits, et j’ai hâte de ceux qui nous attendent.",
    /* 23 */ "Demain, c’est la veille de Noël… mais aujourd’hui, je voulais juste vous dire que j’ai beaucoup de chance de vous avoir.",
    /* 24 */ "Dernière case ! Joyeux Noël 🎄 Merci pour cette année et pour toutes celles à venir. Je vous aime, tous les trois ❤️"
  ]
};
