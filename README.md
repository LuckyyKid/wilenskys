# Wilensky's Light Lunch

Site d'une page pour le Casse-croûte Wilensky (Wilensky's Light Lunch), 34, avenue Fairmount Ouest, Montréal, depuis 1932.
Site statique : HTML, CSS et JavaScript simples, sans outil de compilation.

## Voir le site en local

```bash
python -m http.server 8000
```

Puis ouvrir http://localhost:8000.

## Déployer sur Vercel

1. Importer le dépôt dans Vercel (New Project).
2. Framework preset : **Other**. Aucune commande de build, dossier de sortie : la racine.
3. Domaine prévu : `wilenskys.com` (utilisé dans `index.html`, `robots.txt` et `sitemap.xml`).

## Où trouver quoi

| Fichier | Rôle |
|---|---|
| `js/donnees.js` | **Le seul fichier à modifier au quotidien** : menu, prix, heures, fermetures, téléphone |
| `js/site.js` | Statut ouvert ou fermé (heure de Montréal), fermetures à venir, tableau du menu, caisse, fontaine |
| `index.html` | Textes de la page (Spécial, règles, histoire, nous trouver) |
| `css/styles.css` | Le style ; couleurs et tailles en haut du fichier |
| `img/` | Photos et logo (voir les crédits plus bas) |
| `404.html` | Page introuvable |
| `DESIGN.md` | Les choix de design |

Trajet d'un clic : un article du menu → `site.js` (`brancherCaisse`) → la ligne est ajoutée au ticket → sous-total, TPS et TVQ recalculés.

## Changer un prix ou une fermeture

Ouvrir `js/donnees.js`, changer le prix dans `menu`, ou ajouter une ligne dans `fermetures` (`debut` et `fin` au format `AAAA-MM-JJ`). Les fermetures passées disparaissent toutes seules de la page.

## Provenance

- Textes, menu, prix, heures et fermetures : ancien site wilenskys.com (pages Bienvenue, Menu, Nos heures, Histoire, Nous joindre, Médias).
- Logo : ancien site (fond rendu transparent, dessin inchangé).
- Photos (Wikimedia Commons) : façade, domaine public (Shawn Goldwater) ; comptoir, Spécial et vitrine, Anna Frodesiak, CC BY-SA 3.0 ; Ruth Wilensky, Anna Frodesiak, domaine public. Crédits affichés dans le pied de page.
