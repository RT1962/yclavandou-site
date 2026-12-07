# Site du Yacht Club du Lavandou

Site statique (HTML/CSS, sans outil de construction) qui remplace l'ancien site Wix
`yclavandou.wixsite.com/yclavandou`. Il est hébergé gratuitement sur GitHub Pages.

## Contenu

| Fichier | Rôle |
|---|---|
| `index.html` | Accueil : présentation, adhésion, événements, partenaires, contact |
| `regates.html` | Documents de course et calendrier du Challenge de la Baie |
| `adherer.html` | Tarifs et modalités de paiement |
| `mentions-legales.html` | Mentions légales, confidentialité, cookies, conditions |
| `404.html` | Page affichée pour une adresse inconnue |
| `assets/js/regates.js` | **Calendrier des régates : c'est le fichier à modifier chaque saison** |
| `assets/docs/` | PDF (avis de course, instructions, parcours, règlement, tutoriel) |
| `assets/img/` | Photos et logo |
| `assets/css/style.css` | Mise en forme (couleurs en haut du fichier) |

## Mises à jour courantes

**Ajouter les résultats d'une manche**
1. Déposer le PDF dans `assets/docs/` (par exemple `resultats-manche-3.pdf`).
2. Dans `assets/js/regates.js`, sur la ligne de la manche, ajouter
   `resultats: "assets/docs/resultats-manche-3.pdf"`.

**Nouvelle saison**
Remplacer les PDF dans `assets/docs/` (en gardant les mêmes noms, ou en mettant à jour les liens
dans `regates.html`), l'affiche `assets/img/affiche-challenge.jpg`, puis les dates dans `assets/js/regates.js`.

**Tarifs d'adhésion** : dans `adherer.html`.

Les modifications peuvent se faire directement sur github.com (bouton crayon sur un fichier,
puis « Commit changes ») : le site se met à jour tout seul en une à deux minutes.

## Formulaire de contact

Par défaut, le bouton « Envoyer » ouvre la messagerie du visiteur avec le message pré-rempli
vers `info@yclavandou.com`. Pour recevoir les messages directement :
1. créer un formulaire gratuit sur <https://formspree.io> ;
2. copier son adresse (`https://formspree.io/f/xxxxxxx`) dans l'attribut `data-endpoint`
   du formulaire, dans `index.html`.

## Mise en ligne sur GitHub Pages

1. Créer un dépôt sur GitHub (par exemple `yclavandou-site`) et y envoyer ce dossier.
2. Dans le dépôt : **Settings → Pages → Build and deployment → Source : Deploy from a branch**,
   branche `main`, dossier `/ (root)`.
3. Le site est publié à l'adresse `https://<compte>.github.io/yclavandou-site/`.

### Nom de domaine (yclavandou.com)

Dans **Settings → Pages → Custom domain**, saisir `www.yclavandou.com`, puis chez le registrar
du domaine :
- un enregistrement `CNAME` `www` → `<compte>.github.io`
- quatre enregistrements `A` pour le domaine nu : `185.199.108.153`, `185.199.109.153`,
  `185.199.110.153`, `185.199.111.153`

Cocher ensuite **Enforce HTTPS**. Attention : si les e-mails `@yclavandou.com` passent par le même
registrar, ne pas toucher aux enregistrements `MX`.

## Aperçu en local

```bash
python3 -m http.server 8000
```
puis ouvrir <http://localhost:8000>.
