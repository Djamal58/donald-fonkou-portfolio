# 🎨 Donald Fonkou - Vibe Coder Landing Page

Un site de présentation premium et premium pour Donald Fonkou, spécialiste UI/UX et Full-Stack "Vibe Coder" basé à Abu Dhabi.

## 🚀 Fonctionnalités

✨ **Design Premium Dark Mode** avec thème minimaliste et accents bleu/cyan
📱 **Responsive Design** - Optimisé pour tous les appareils
🌍 **Multi-langue** - Support complet de EN, FR, RU, et AR (avec RTL)
🎬 **Animations Fluides** - Utilisant Framer Motion pour des transitions élégantes
⚡ **Scroll Expansion Hero** - Composant custom avec parallaxe au défilement
🎭 **Glassmorphism UI** - Designs modernes avec arrière-plans translucides

## 📦 Stack Technologique

- **Framework**: Next.js 15+ (App Router)
- **Styling**: Tailwind CSS v3
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language Support**: Intégration i18n native
- **Type Safety**: TypeScript

## 🎯 Sections Principales

1. **UI/UX & Brand Identity** - Figma, Adobe Creative Suite, 32% engagement boost
2. **AI & Vibe Coding** - Midjourney, Firefly, développement rapide
3. **Automation & Voice AI** - n8n, Vapi, ElevenLabs
4. **Web3 & Blockchain** - UI premium pour écosystèmes crypto

## 🛠️ Installation

```bash
# Cloner le projet
cd "d:\Web doc\introduction dans AI\Prototype page"

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 📝 Commandes Disponibles

```bash
# Développement
npm run dev          # Serveur de développement
npm run build        # Build production
npm start           # Lancer le build production
npm run lint        # Vérifier le code avec ESLint
```

## 🌐 Support Multi-langue

Le projet supporte 4 langues avec changement instantané :

- 🇬🇧 **English** (Par défaut)
- 🇫🇷 **Français**
- 🇷🇺 **Русский**
- 🇸🇦 **العربية** (avec support RTL automatique)

Le sélecteur de langue se trouve en haut à droite (glassmorphic, sticky).

## 📂 Structure du Projet

```
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Page d'accueil
│   └── globals.css         # Styles globaux
├── components/
│   ├── ScrollExpandMedia.tsx      # Composant hero avec scroll
│   ├── ServiceSection.tsx         # Sections de services
│   └── LanguageSwitcher.tsx      # Sélecteur de langue
├── public/
│   └── locales/            # Fichiers de traduction
│       ├── en/common.json
│       ├── fr/common.json
│       ├── ru/common.json
│       └── ar/common.json
├── styles/
│   └── globals.css         # Tailwind CSS personnalisé
├── tailwind.config.js      # Configuration Tailwind
├── tsconfig.json           # Configuration TypeScript
└── next.config.ts          # Configuration Next.js
```

## 🎨 Personnalisation

### Couleurs Principales

Les couleurs peuvent être modifiées dans `tailwind.config.js` :

```javascript
colors: {
  dark: {
    900: '#0a0a0a',  // Fond noir
    800: '#1a1a1a',
    700: '#2a2a2a',
  },
  accent: {
    blue: '#3b82f6',  // Bleu principal
    cyan: '#06b6d4',  // Cyan secondaire
  },
}
```

### Médias (Vidéo/Image)

Les URLs se trouvent dans `app/page.tsx` :

```typescript
const bgImageUrl = 'https://images.unsplash.com/photo-1618005182384-a83a8e7b7fbe?w=1600&h=900&fit=crop';
const videoUrl = 'https://videos.pexels.com/video-files/8715071/8715071-sd_640_360_30fps.mp4';
```

## 🚀 Déploiement

### Vercel (Recommandé)

```bash
npm install -g vercel
vercel
```

### Build Manual

```bash
npm run build
npm start
```

## 📝 Contenu Principal

Tous les textes et descriptions se trouvent dans les fichiers de traduction sous `/public/locales/`. Modifiez-les pour personnaliser le contenu.

## 🔧 Dépannage

### Erreur de build
```bash
npm install
npm run build
```

### Clear cache
```bash
rm -rf .next
npm run build
```

## 📄 Licence

Créé pour Donald Fonkou © 2025

---

**Développé avec ❤️ et animé avec ✨**
