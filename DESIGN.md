# EAT IT! : règles de design et d'ergonomie

Pour Claude Code. À lire avant toute modification d'interface.
Principes inspirés de la littérature UX/UI (Krug, Norman, Yablonski, Dannaway, Wathan et Schoger), reformulés et adaptés à EAT IT!. Les seuils marqués (repère) sont des choix de projet, à ajuster après les tests.

## 1. Contexte

- Produit : repas du foyer. Un repas commun, une part adaptée à chacun, le menu de la semaine, la liste de courses.
- Cible : 25-45 ans, tous types de foyers.
- Usage réel : téléphone, une main, en cuisine ou au supermarché, peu de temps, réseau parfois mauvais.
- Testeurs : de vrais foyers, sur leurs téléphones Android et iPhone, via un lien web.

## 2. À ne pas casser

- Le nom EAT IT!, le logo « E! » et les slogans : ne pas les modifier.
- L'hébergement GitHub Pages et l'adresse https://eatit-app.github.io
- La remise à zéro par `?reset=1`
- La mesure d'usage anonyme GoatCounter
- L'envoi des avis à eatitfoyertest@gmail.com
- Les données déjà enregistrées par les testeurs : aucun changement de format sans migration.
- L'estimation d'un repas pris à l'extérieur (photo, kcal, macros) reste active.
- La compensation du surplus sur les jours suivants est en stand-by : ne pas la réactiver ni la mettre en avant.
- Aucun nom personnel dans l'interface, le code publié ou l'adresse.

## 3. Priorités, dans l'ordre

En cas de conflit entre deux règles, la plus haute gagne.

1. Comprendre l'écran en 5 secondes (repère)
2. Faire l'action principale sans réfléchir
3. Être lisible et accessible
4. Être beau
5. Être original

## 4. Ergonomie

- Une seule action principale par écran, visuellement dominante.
- Navigation basse, 3 à 5 entrées, icône ET libellé. Pas de menu burger pour les fonctions principales.
- Actions fréquentes en bas de l'écran, à portée de pouce.
- Zones tactiles : 44 x 44 px minimum, 8 px d'écart minimum.
- Conventions connues d'abord : une case se coche, une carte s'ouvre, le retour ramène en arrière.
- Peu de choix à la fois : proposer un défaut, puis « Voir plus ».
- Réponse visible à chaque action en moins de 100 ms environ. Au-delà d'une seconde, afficher un état de chargement.
- Préférer « Annuler » après coup à « Êtes-vous sûr ? » avant. Garder la confirmation pour ce qui est irréversible.
- Ne jamais redemander une information déjà donnée.
- Une erreur dit ce qui s'est passé et comment en sortir, sans perdre la saisie.

## 5. Système visuel

Définir ces valeurs en variables CSS. Aucune valeur isolée dans les composants.

- Espacements : 4, 8, 12, 16, 24, 32, 48, 64 px.
- Texte : 14, 16, 18, 22, 28, 36 px. Corps à 16 px minimum, 14 px réservé au secondaire.
- Champs de saisie à 16 px minimum (évite le zoom automatique sur iPhone).
- Interligne : 1,5 pour le corps, 1,2 pour les titres.
- Une seule famille de police, 2 ou 3 graisses.
- Couleurs : celles de la marque pour l'action principale, une gamme de gris, puis succès, alerte et erreur. Pas d'autre teinte décorative.
- Contraste : 4,5:1 pour le texte, 3:1 pour les grands titres et les éléments d'interface.
- Ne jamais transmettre une information par la couleur seule.
- Hiérarchie par la taille, la graisse et l'espace, avant la couleur.
- Séparer par l'espace avant d'ajouter bordures et ombres.
- Un seul arrondi de base et ses dérivés, 2 niveaux d'ombre maximum.
- Animations de 150 à 250 ms, utiles seulement, désactivées si `prefers-reduced-motion`.

Éviter l'aspect générique : pas de dégradé violet, pas d'emoji en guise d'icônes, pas de cartes dans des cartes, pas de tout-centré.

## 6. Écran par écran

Adapter aux écrans qui existent. Ne pas créer une fonction absente sans demander.

### Premier lancement
- Montrer un menu utile en moins de 60 secondes (repère).
- Demander le strict minimum : qui mange, ce qu'on évite. Le reste plus tard, au moment où ça sert.
- Les allergies se demandent dès le départ : c'est une question de sécurité.
- Une question par écran, progression visible, retour possible.

### Aujourd'hui
- Répondre d'abord à « On mange quoi ce soir ? » : plat, durée, action pour cuisiner.
- Pouvoir changer de plat en un geste.

### Menu de la semaine
- Liste verticale par jour sur téléphone, jour actuel mis en évidence. Pas de grille à 7 colonnes.
- Remplacer un plat sans refaire toute la semaine.

### Repas et parts
- Le plat commun d'abord, puis la part de chaque personne.
- Parts en mesures concrètes (grammes, cuillères, louches), lisibles debout devant la casserole.
- Étapes de recette en 18 px minimum.

### Liste de courses
- Groupée par rayon, ligne entière cliquable, articles cochés déplacés en bas.
- Utilisable d'une main et, si possible, sans réseau.

### Repas à l'extérieur
- Présenter le résultat comme une estimation, avec correction facile.

## 7. Poids et calories : ton à tenir

- Calories et macros visibles seulement pour qui les a demandées, jamais imposées à tout le foyer.
- L'objectif de poids d'une personne reste discret sur les écrans partagés.
- Pas de rouge, de score ni de reproche quand un objectif est dépassé.
- Pas de série à ne pas casser, pas de fausse urgence, pas de culpabilisation.

## 8. Textes

- Français simple, tutoiement ou vouvoiement : garder celui déjà en place, partout.
- Boutons avec un verbe : « Ajouter aux courses », pas « OK » ni « Valider ».
- Écran vide : expliquer à quoi il sert et proposer la première action.

## 9. Méthode de travail

1. **Audit, sans rien modifier.** Lancer l'app, capturer chaque écran en 375 px et 430 px de large. Lister les problèmes : écran, règle enfreinte, gravité de 1 à 3, correction proposée.
2. **Validation.** Présenter les 10 problèmes les plus graves et attendre l'accord.
3. **Fondations.** Créer les variables CSS et les composants de base : bouton, champ, carte, navigation.
4. **Un écran pilote.** Refaire « Aujourd'hui » ou son équivalent, montrer avant/après, attendre l'accord.
5. **Le reste, écran par écran.** Un commit par écran, sur une branche dédiée. Ne pas publier sans accord.
6. **Après publication**, redonner le lien https://eatit-app.github.io/?reset=1

## 10. Contrôle avant de déclarer un écran terminé

- [ ] L'action principale se repère immédiatement
- [ ] Rien ne déborde à 320, 375 et 430 px
- [ ] Contrastes mesurés, pas estimés
- [ ] Zones tactiles de 44 px minimum
- [ ] États vide, chargement, erreur et texte long vérifiés
- [ ] Utilisable au clavier, focus visible, champs avec libellé
- [ ] Texte agrandi à 200 % toujours lisible
- [ ] Encoche et barre du bas respectées sur iPhone (`safe-area-inset`)
- [ ] Aucune valeur de couleur ou d'espacement hors variables
- [ ] Section 2 intacte : données, reset, mesure d'usage, avis
