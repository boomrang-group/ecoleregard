# Site Vitrine pour l'École Regard d'Afrique Academy

Ce projet contient les fichiers sources pour le site vitrine de l'École Regard d'Afrique Academy. Le site est statique (HTML, CSS, JavaScript) et ne nécessite pas de backend pour fonctionner. Il est conçu pour être facilement personnalisable.

## Aperçu de la Structure des Fichiers

```
.
├── index.html                // Page d'accueil
├── about.html                // Page "À Propos"
├── programs.html             // Page hub des programmes
├── program-maternelle.html   // etc. pour chaque programme
├── admissions.html           // Page d'admissions avec formulaire
├── school-life.html          // Page "Vie Scolaire" avec galerie
├── testimonials.html         // Page des témoignages
├── contact.html              // Page de contact avec formulaire
│
├── assets/                   // Dossier pour les images et logos
│   ├── hero-students.png     // (Placeholder) Image pour la section hero
│   ├── campus-1.jpg          // (Placeholder) etc.
│   └── favicon.ico           // (Placeholder) Icône du site
│
├── css/
│   └── style.css             // Feuille de style principale
│
└── js/
    └── main.js               // Fichier JavaScript pour l'interactivité
```

## Comment Personnaliser le Site

### 1. Changer les Textes
Le contenu textuel (titres, paragraphes, etc.) se trouve directement dans les fichiers `.html`. Ouvrez le fichier correspondant à la page que vous souhaitez modifier (par exemple, `about.html` pour la page "À propos") et modifiez le texte directement.

### 2. Changer les Couleurs et les Polices
Les couleurs et les polices principales du site sont définies comme des variables CSS au début du fichier `css/style.css`.

Pour changer la couleur verte principale, modifiez la variable `--medium-green`:
```css
/* css/style.css (lignes 8-16) */
:root {
  /* ... */
  --dark-green: #134E1E;
  --medium-green: #1F7A34; /* <-- Changez cette valeur */
  --light-green: #34A853;
  /* ... */
}
```
Vous pouvez faire de même pour les polices de caractères (`--body-font` et `--title-font`).

### 3. Changer les Images et le Logo
Toutes les images utilisées sur le site sont des **placeholders**. Pour les remplacer :
1.  Placez vos propres images dans le dossier `assets/`.
2.  Ouvrez le fichier `.html` concerné et changez le chemin dans la balise `<img>`. Par exemple, dans `index.html` pour l'image du hero :
    ```html
    <!-- Remplacez 'assets/hero-students.png' par le chemin de votre nouvelle image -->
    <img src="assets/hero-students.png" alt="Description de votre image">
    ```
Le **logo** est actuellement une icône Boxicons. Pour le remplacer par une image, modifiez cette ligne dans **tous les fichiers HTML** :
```html
<!-- Ligne actuelle (dans le <header>) -->
<a href="index.html" class="nav__logo">
    <i class='bx bxs-graduation'></i> Regard d'Afrique
</a>

<!-- Remplacer par : -->
<a href="index.html" class="nav__logo">
    <img src="assets/votre-logo.svg" alt="Logo de l'école" style="height: 40px;">
</a>
```

### 4. Configurer les Formulaires de Contact
Les formulaires des pages `admissions.html` et `contact.html` fonctionnent en ouvrant le client de messagerie par défaut de l'utilisateur (`mailto:`).

Les informations de contact (email et numéro WhatsApp) sont définies dans le fichier `js/main.js`.
- **Pour le formulaire d'admission** (`admissions.html`), modifiez les lignes suivantes :
  ```javascript
  // js/main.js (lignes ~120-121)
  const schoolEmail = 'contact@ecoleregardafrique.cd';
  const schoolWhatsApp = '243845727261';
  ```
- **Pour le formulaire de contact** (`contact.html`), modifiez la ligne suivante :
  ```javascript
  // js/main.js (lignes ~175)
  const schoolEmail = 'contact@ecoleregardafrique.cd';
  ```

### 5. Ajouter un Favicon
Remplacez le fichier `assets/favicon.ico` par votre propre icône. Assurez-vous qu'elle soit au format `.ico` ou `.png` pour une meilleure compatibilité.

## Déploiement en Production

Pour des performances optimales, il est recommandé de **minifier** les fichiers `css/style.css` et `js/main.js` avant de mettre le site en ligne. Vous pouvez utiliser des outils en ligne comme [CSS Minifier](https://cssminifier.com/) et [JavaScript Minifier](https://javascript-minifier.com/).

---
Ce site a été généré par Jules, un assistant IA de développement logiciel.
