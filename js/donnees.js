// Toutes les données du casse-croûte : menu, prix, heures et fermetures.
// Source : le site de Wilensky (wilenskys.com, pages « Menu » et « Nos heures »).
// Pour changer un prix ou ajouter une fermeture, on modifie seulement ce fichier.

window.WILENSKY = {
  telephone: "514 271-0247",
  telephoneLien: "+15142710247",
  courriel: "info@wilenskys.com",
  adresse: "34, avenue Fairmount Ouest",
  ville: "Montréal (Québec) H2T 2M1",

  // Jours ouverts : 0 = dimanche, 1 = lundi, ... 6 = samedi
  joursOuverts: [2, 3, 4, 5, 6],
  ouverture: 10,
  fermeture: 16,

  // Fermetures annoncées par la famille (dates de début et de fin incluses)
  fermetures: [
    { debut: "2025-12-25", fin: "2025-12-25", nom: "Noël" },
    { debut: "2026-01-01", fin: "2026-01-01", nom: "Jour de l'An" },
    { debut: "2026-02-16", fin: "2026-02-28", nom: "Vacances d'hiver" },
    { debut: "2026-06-24", fin: "2026-06-24", nom: "Fête nationale" },
    { debut: "2026-07-01", fin: "2026-07-01", nom: "Fête du Canada" },
    { debut: "2026-09-12", fin: "2026-09-18", nom: "Fermeture de septembre" },
    { debut: "2026-12-25", fin: "2026-12-25", nom: "Noël" },
    { debut: "2027-01-01", fin: "2027-01-01", nom: "Jour de l'An" },
  ],

  // Taxes du Québec, ajoutées aux prix du menu
  tps: 0.05,
  tvq: 0.09975,

  menu: [
    {
      titre: "Sandwichs chauds",
      articles: [
        { id: "special", nom: "Spécial Wilensky®", prix: 5.21, note: "Salami et bologne tout bœuf, grillés et servis sur un pain rond, avec moutarde." },
        { id: "special-suisse", nom: "Spécial avec fromage suisse", prix: 5.86 },
        { id: "special-cheddar", nom: "Spécial avec fromage cheddar", prix: 5.86 },
        { id: "chien", nom: "Chien chaud tout bœuf", prix: 3.99, note: "Servi ouvert sur le dessus d'un pain rond à l'oignon, ou le dessous, sans oignons, au choix." },
        { id: "chien-suisse", nom: "Chien chaud avec fromage suisse", prix: 4.64 },
        { id: "chien-cheddar", nom: "Chien chaud avec fromage cheddar", prix: 4.64 },
      ],
    },
    {
      titre: "Sandwichs froids",
      articles: [
        { id: "oeufs", nom: "Œufs hachés", prix: 4.75 },
        { id: "oeufs-suisse", nom: "Œufs hachés avec fromage suisse", prix: 5.19 },
        { id: "oeufs-cheddar", nom: "Œufs hachés avec fromage cheddar", prix: 5.19 },
        { id: "cheddar", nom: "Fromage cheddar", prix: 4.51 },
        { id: "suisse", nom: "Fromage suisse", prix: 4.51 },
      ],
    },
    {
      titre: "Autres breuvages",
      articles: [
        { id: "soda-frappe", nom: "Soda frappé, essences assorties", prix: 2.59 },
        { id: "lait-frappe", nom: "Lait frappé, essences assorties", prix: 3.69 },
        { id: "lait", nom: "Lait", prix: 2.25 },
        { id: "lait-chocolat", nom: "Lait au chocolat", prix: 2.39 },
        { id: "cafe", nom: "Café", prix: 2.39 },
        { id: "club-soda", nom: "Club soda", prix: 0.99 },
      ],
    },
    {
      titre: "Les à-côtés",
      articles: [
        { id: "cornichon-sur", nom: "Cornichon sur", prix: 1.49 },
        { id: "cornichon-demi", nom: "Cornichon demi-sur", prix: 1.49 },
        { id: "karnatzel", nom: "Karnatzel tout bœuf", prix: 0.87 },
      ],
    },
  ],

  // Fontaine à l'ancienne : on peut mélanger deux essences
  essences: ["Cerise-cola", "Cola", "Cerise", "Ananas", "Chocolat", "Fraise", "Soda mousse", "Citron-lime", "Orange", "Racinette", "Raisin"],
  essencesDiete: ["Cerise-cola", "Cola", "Cerise"],
  sodaRegulier: 2.21,
  sodaGrand: 4.21,
};
