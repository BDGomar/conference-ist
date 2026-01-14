# Site Web - Conférence sur les IST

Site web moderne pour la conférence sur les Infections Sexuellement Transmissibles (IST) organisée par l'Université de l'Unité Africaine.

**Thème:** Jeunesse et IST: « Entre amour, risque et responsabilité »

## 🚀 Démarrage rapide

### Installation des dépendances

```bash
npm install
```

### Lancer le serveur de développement

```bash
npm run dev
```

L'application sera accessible sur [http://localhost:5173](http://localhost:5173)

### Build pour la production

```bash
npm run build
```

### Prévisualiser le build de production

```bash
npm run preview
```

## 📁 Structure du projet

```
IST/
├── src/
│   ├── components/          # Composants React
│   │   ├── Header.jsx      # En-tête avec logo
│   │   ├── Hero.jsx        # Section principale avec titre et thème
│   │   ├── InfoSection.jsx # Informations (date, heure)
│   │   ├── AboutSection.jsx # Section à propos
│   │   └── Footer.jsx      # Pied de page avec contacts
│   ├── App.jsx             # Composant principal
│   ├── App.css             # Styles globaux de l'application
│   ├── main.jsx            # Point d'entrée de l'application
│   └── index.css           # Styles globaux
├── index.html              # Template HTML
├── vite.config.js          # Configuration Vite
└── package.json            # Dépendances et scripts
```

## 🎨 Caractéristiques

- **Design moderne** avec palette de couleurs verte, jaune, blanc et noir
- **Responsive** - Adapté à tous les écrans (mobile, tablette, desktop)
- **Animations fluides** pour une expérience utilisateur agréable
- **Sections principales:**
  - En-tête avec logo de l'université
  - Section hero avec le titre et le thème de la conférence
  - Informations pratiques (date, heure)
  - Section à propos avec les objectifs
  - Pied de page avec informations de contact

## 📅 Informations de la conférence

- **Date:** 17 Janvier 2026
- **Heure:** 10H00
- **Prix:** Gratuit
- **Contact:** +226 52486623 / +226 55814162

## 🛠️ Technologies utilisées

- **React 18** - Bibliothèque UI
- **Vite** - Outil de build rapide
- **JavaScript (JSX)** - Langage de programmation
- **CSS3** - Styles modernes avec animations

## 📝 Notes

- Les composants sont modulaires et faciles à personnaliser
- Les styles utilisent des variables CSS pour faciliter les modifications de couleurs
- Vite supporte le Hot Module Replacement (HMR) pour un développement rapide
