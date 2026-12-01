# Surprise d'anniversaire 🎁

Une page web qui transforme un lien en surprise animée : confettis, ballons, feux d'artifice, gâteau, vœux et musique. Tout est personnalisable depuis un formulaire, sans écrire de code.

HTML, CSS et JavaScript, sans bibliothèque externe et sans serveur applicatif.

| Accueil | La surprise | Personnalisation |
|---|---|---|
| <img src="capture-accueil.jpg" width="240" alt="Carte cadeau avec le bouton d'ouverture"> | <img src="capture-surprise.jpg" width="240" alt="Gâteau aux bougies allumées et bouton pour les souffler"> | <img src="capture-formulaire.jpg" width="240" alt="Formulaire en étapes avec aperçu en direct"> |

## Fonctionnalités

- **Animations** : confettis, paillettes, ballons qu'on peut éclater, feux d'artifice, titre animé.
- **Gâteau** : bougies selon l'âge (30 au maximum) ou en chiffres, à souffler au bouton ou au micro.
- **Messages** : 9 relations, 4 tons, français ou anglais, ou vos propres textes.
- **5 styles** : élégant et chic, coloré et fun, romantique et doux, nuit étoilée, pagne festif.
- **Ouverture du cadeau** animée, puis **3 tableaux** : titre et photo, gâteau, vœux et souvenirs.
- **Barre d'actions** toujours visible en bas de l'écran.
- **Souvenirs** : jusqu'à 5 photos avec portrait et galerie, musique personnelle.
- **Partage** : lien court, accroche prête à envoyer, animation vidéo, fichier complet, image d'aperçu, bouton « merci ».
- **Carte d'accueil animée** pour donner envie de toucher.
- **Compte à rebours** avant l'ouverture.
- **Formulaire en 4 étapes** avec aperçu en direct.
- **Application installable**, utilisable hors connexion après une première visite.

## Mettre en ligne avec GitHub Pages

1. Créez un dépôt public, par exemple `Anniversaire-`.
2. Ajoutez **tous les fichiers** de ce dossier à la racine du dépôt.
3. Ouvrez **Settings → Pages**, choisissez la branche `main` et le dossier racine, puis enregistrez.
4. Après quelques minutes, le site est disponible à une adresse de la forme `https://michelkamani202-alt.github.io/Anniversaire-/`.

## Utilisation

1. Ouvrez le site et touchez **Personnaliser la surprise**.
2. Suivez les étapes : personne, décor, options, partage.
3. Choisissez le mode d'envoi :

| Mode | Contenu | À faire |
|---|---|---|
| **Créer le lien** | Réglages et textes ; photos et musique si l'envoi est activé | Envoyer le message proposé |
| **Animation** | Vidéo de 5 s à joindre au message | Créer puis partager l'animation |
| **Fichier complet** | Réglages, photos et musique | Ajouter `surprise-prenom.html` au dépôt, puis envoyer son adresse |
| **Image d'aperçu** | Vignette WhatsApp (avec le fichier complet) | Ajouter `apercu-prenom.jpg` au même dossier |

## Envoyer les photos et la musique avec le lien

Un lien ne peut pas contenir des fichiers. Pour que la personne reçoive vos photos et votre musique, la page les dépose chez un hébergeur gratuit, [Cloudinary](https://cloudinary.com). Tant que ce n'est pas réglé, le formulaire vous prévient que le lien part sans elles.

Activation, une seule fois :

1. Créez un compte gratuit sur cloudinary.com et notez le **Cloud name** (tableau de bord).
2. Dans les réglages (**Settings → Upload → Upload presets**), ajoutez un préréglage avec le mode **Unsigned**, enregistrez et notez son nom.
3. Dans votre dépôt, ouvrez `hebergement.json`, touchez le crayon et remplissez les deux valeurs, puis **Commit changes** :

```json
{
  "cloud": "votre_cloud_name",
  "preset": "votre_preset"
}
```

4. Attendez 1 à 2 minutes, actualisez le site, ajoutez une photo et une musique, créez le lien et ouvrez-le sur un autre téléphone.

À savoir :

- Les fichiers sont chiffrés sur votre appareil (AES-GCM). La clé se trouve seulement dans le lien : toute personne qui a le lien voit les fichiers.
- Limites : 5 photos, musique de 7 Mo, 10 Mo au total.
- Ces deux valeurs sont visibles par tous : quelqu'un pourrait déposer des fichiers sur votre compte. Surveillez votre consommation et supprimez le préréglage en cas d'abus.
- Les fichiers restent dans votre compte (Media Library) jusqu'à ce que vous les supprimiez. Les liens concernés cessent alors d'afficher les photos et la musique.
- Ne remplacez pas votre `hebergement.json` rempli par le fichier vide lors d'une mise à jour.

## Le lien court

`…/#Awa~ob4~a45~sPaul` : le prénom, puis uniquement les réglages utiles (`o` options, `y` nouveaux styles, `a` âge, `s` signature, `m` message, `d` date, `w` WhatsApp, `k` clé et `f` fichier chiffré). Les anciens liens `#v-…` restent valables.

L'image affichée sous un lien est `apercu.jpg`. Son adresse figure dans les balises `og:image` de `index.html` : **modifiez-la si vous renommez le dépôt**. Pour un titre et une image au nom de la personne, utilisez le fichier complet.

## Installer l'application

- **Android (Chrome)** : bouton « Installer l'application » s'il apparaît, ou menu du navigateur → « Installer l'application ».
- **iPhone (Safari)** : Partager → « Sur l'écran d'accueil ».

Hors connexion, les pages déjà visitées restent disponibles. L'envoi d'un lien et WhatsApp demandent une connexion.

## Réglages dans le code

Dans `index.html` :

- bloc `CONFIG` : valeurs par défaut (prénom, ton, style, photos, musique) ;
- bloc `COULEURS` : palette de chaque style ;
- `TONS`, `PAR_RELATION` et leurs versions `_EN` : messages.

Après une modification, changez le numéro de version `CACHE` dans `sw.js`.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | L'application (styles et script inclus) |
| `police-*.woff2` | Les polices d'écriture, chargées après l'affichage pour ouvrir plus vite |
| `sw.js` | Fonctionnement hors connexion |
| `hebergement.json` | Envoi des photos et de la musique (vide = désactivé) |
| `manifest.webmanifest`, `icone-*.png` | Installation sur l'écran d'accueil |
| `apercu.jpg` | Image affichée quand le lien est partagé |
| `capture-*.jpg` | Images de ce README |
| `LICENCES-POLICES.txt` | Licences des polices |

## Sécurité et confidentialité

- L'application ne collecte aucune donnée. Si l'envoi des fichiers est activé, les photos et la musique, chiffrées, sont déposées chez Cloudinary à la création du lien. Les hébergeurs peuvent tenir leurs propres journaux.
- Les valeurs lues dans le lien sont filtrées et les textes sont affichés avec `textContent`, jamais interprétés comme du HTML.
- Un lien ne peut désigner qu'un fichier chiffré du compte réglé dans `hebergement.json`.
- Les réglages du lien sont **encodés, pas chiffrés** : n'y mettez rien de confidentiel, numéro de téléphone compris si cela vous gêne.
- Dans un dépôt public, les fichiers et photos ajoutés sont visibles par tous. Demandez l'accord des personnes concernées.
- Le compte à rebours dépend de l'horloge de l'appareil et ne constitue pas une protection.

## Compatibilité

Vise Chrome 70 et Safari 12 ou plus récents. Sur les téléphones anciens, certains espacements et animations peuvent différer. Opera Mini en mode d'économie extrême n'est pas pris en charge. Le micro et l'installation demandent une adresse `https`. Les photos et la musique envoyées avec le lien demandent une connexion à l'ouverture. La sensibilité du micro varie selon les appareils.

## Crédits

- Auteur : [KAMANI DJOMDJUI Michel Déric](https://github.com/michelkamani202-alt)
- Polices Great Vibes, Dancing Script, Baloo 2 et Outfit : SIL Open Font License.
- Musique intégrée : air de « Joyeux anniversaire », du domaine public, synthétisé par le navigateur.
