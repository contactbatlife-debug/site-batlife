// Texte alternatif des images de couverture (/og/<pair>.jpg), par sujet et par langue.
// Il décrit l'illustration pour les lecteurs d'écran et pour Google Images.
const ALTS = {
  "battery-safety": {
    fr: "Batterie gonflée qui chauffe à côté d'un panneau d'avertissement",
    en: "Swollen, overheating battery next to a warning triangle",
  },
  "battery-voltage": {
    fr: "Batterie bleue à côté d'une jauge et d'une prise électrique",
    en: "Blue battery next to a gauge and an electric plug",
  },
  calibration: {
    fr: "Batterie avec une cible et une flèche de calibrage",
    en: "Battery with a target and a calibration arrow",
  },
  "configure-app": {
    fr: "Batterie turquoise avec une clé et un engrenage",
    en: "Teal battery with a wrench and a gear",
  },
  "drains-itself": {
    fr: "Vélo électrique violet près d'une borne de recharge, avec une horloge",
    en: "Purple e-bike next to a charging station, with a clock",
  },
  "install-app": {
    fr: "Téléphone et ordinateur portables avec une batterie verte",
    en: "Phone and laptop with a green battery",
  },
  lifespan: {
    fr: "Batterie avec un sablier à l'intérieur",
    en: "Battery with an hourglass inside",
  },
  "plugged-in": {
    fr: "Batterie verte branchée à un chargeur avec écran",
    en: "Green battery plugged into a charger with a display",
  },
  "replacement-cost": {
    fr: "Batterie entre deux flèches, avec des piles de pièces",
    en: "Battery between two arrows, with stacks of coins",
  },
  reset: {
    fr: "Batterie avec une flèche de remise à zéro et une carte électronique BMS",
    en: "Battery with a reset arrow and a BMS circuit board",
  },
  soh: {
    fr: "Batterie verte et fiche de santé dans un anneau vert",
    en: "Green battery and a health report inside a green ring",
  },
  "used-battery": {
    fr: "Batterie d'occasion avec une liste de contrôle, une loupe et un multimètre",
    en: "Used battery with a checklist, a magnifying glass and a multimeter",
  },
  "wh-km": {
    fr: "Vélo électrique avec un éclair et une flèche",
    en: "E-bike with a lightning bolt and an arrow",
  },
  "winter-range": {
    fr: "Cycliste en tenue d'hiver sur un vélo, avec un thermomètre et des flocons",
    en: "Cyclist in winter clothes on an e-bike, with a thermometer and snowflakes",
  },
  "winter-storage": {
    fr: "Batterie branchée avec un flocon de neige",
    en: "Plugged-in battery with a snowflake",
  },
  "wont-charge": {
    fr: "Batterie de vélo électrique avec un chargeur débranché et un éclair barré",
    en: "E-bike battery with an unplugged charger and a crossed-out lightning bolt",
  },
};

export const imageAlt = (article) => ALTS[article?.pair]?.[article?.lang] || article?.title || "";
