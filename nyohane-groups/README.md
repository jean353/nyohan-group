# N. YOHANE GROUPS - Site Vitrine

Site web vitrine moderne et responsive pour N. YOHANE GROUPS, entreprise spécialisée en design graphique et imprimerie.

## 🎯 Caractéristiques

- ✅ **6 Pages complètes** : Accueil, Services, Portfolio, À Propos, Contact, Mentions Légales
- ✅ **Design moderne** avec animations et effets de scroll
- ✅ **100% Responsive** - optimisé pour tous les écrans
- ✅ **Intégration WhatsApp** pour les demandes de devis
- ✅ **Formulaire Newsletter** prêt pour intégration MailChimp/Sendinblue
- ✅ **Navigation fixe** avec menu mobile
- ✅ **Bouton "Retour en haut"** pour améliorer l'UX
- ✅ **Liens réseaux sociaux** (Instagram, Facebook, LinkedIn, WhatsApp)
- ✅ **Animations au scroll** pour un effet dynamique
- ✅ **SEO optimisé** avec meta tags appropriés

## 🎨 Charte Graphique

- **Couleur Principale (CTA)** : `#E93C6C` (Rose Vif/Magenta)
- **Couleur d'Accent** : `#1D79E4` (Bleu Vif)
- **Fond Principal** : `#E8E8E8` et `#FFFFFF`
- **Police Titres** : Montserrat (Google Fonts)
- **Police Corps** : Roboto (Google Fonts)

## 🚀 Installation et Lancement

### Prérequis
- Node.js (version 16 ou supérieure)
- npm ou yarn

### Installation des dépendances
```bash
npm install
```

### Lancement en mode développement
```bash
npm run dev
```

Le site sera accessible à l'adresse : `http://localhost:5173`

### Construction pour la production
```bash
npm run build
```

Les fichiers de production seront générés dans le dossier `dist/`.

### Prévisualisation de la version de production
```bash
npm run preview
```

## ⚙️ Configuration Requise

### 1. Numéro WhatsApp
Mettez à jour le numéro WhatsApp dans le fichier :
- `src/utils/whatsapp.js` → ligne 25 : `export const WHATSAPP_NUMBER = '221000000000';`

Remplacez par votre numéro au format international (ex: `221123456789` pour le Sénégal)

### 2. Liens Réseaux Sociaux
Mettez à jour les liens dans le fichier :
- `src/components/ui/SocialLinks.jsx` → lignes 6-25

Remplacez les URLs par vos profils réels :
- Facebook
- Instagram
- LinkedIn
- WhatsApp

### 3. Informations de Contact
Mettez à jour les informations dans le fichier :
- `src/pages/Contact.jsx` → lignes 7-23

Remplacez par vos informations réelles :
- Téléphone
- Email
- Adresse

### 4. Intégration Newsletter (Optionnel)
Pour activer la newsletter, configurez l'API dans :
- `src/components/forms/NewsletterForm.jsx` → lignes 42-57

Décommentez et configurez l'intégration MailChimp ou Sendinblue.

## 📁 Structure du Projet

```
nyohane-groups/
├── public/                   # Fichiers statiques
├── src/
│   ├── components/
│   │   ├── layout/          # Header, Footer, ScrollToTop
│   │   ├── ui/              # Button, SocialLinks, ScrollReveal
│   │   └── forms/           # ContactForm, NewsletterForm
│   ├── pages/
│   │   ├── Home.jsx         # Page d'accueil
│   │   ├── Services.jsx     # Page services
│   │   ├── Portfolio.jsx    # Page portfolio
│   │   ├── About.jsx        # Page à propos
│   │   ├── Contact.jsx      # Page contact
│   │   └── Legal.jsx        # Mentions légales
│   ├── styles/
│   │   ├── variables.css    # Variables CSS (couleurs, polices, etc.)
│   │   └── index.css        # Styles globaux
│   ├── utils/
│   │   └── whatsapp.js      # Utilitaires WhatsApp
│   ├── App.jsx              # Composant principal avec routing
│   └── main.jsx             # Point d'entrée
├── index.html
├── package.json
└── README.md
```

## 🛠️ Technologies Utilisées

- **React 18** - Framework JavaScript
- **Vite** - Build tool et dev server
- **React Router DOM** - Routing
- **React Icons** - Bibliothèque d'icônes
- **CSS3** - Styling avec variables CSS

## 📝 Remarques Importantes

### Contenu Placeholder
Le site utilise actuellement du contenu placeholder. Vous devez le remplacer par vos informations réelles :
- Images dans les pages (Portfolio, About, etc.)
- Textes de description
- Informations légales complètes
- Témoignages clients

### Images
Les images utilisent actuellement `via.placeholder.com` pour la démonstration. Remplacez-les par vos vraies images en :
1. Ajoutant vos images dans le dossier `public/assets/`
2. Mettant à jour les chemins dans les composants

### Map (Page Contact)
La section carte utilise un placeholder. Pour ajouter Google Maps :
1. Obtenez une clé API Google Maps
2. Remplacez la div `.map-placeholder` dans `Contact.jsx` par un iframe Google Maps

## 🚀 Déploiement

Le site peut être déployé sur :
- **Netlify** (recommandé)
- **Vercel**
- **GitHub Pages**
- Tout hébergement supportant les sites statiques

### Déploiement sur Netlify (exemple)
1. Construisez le projet : `npm run build`
2. Uploadez le contenu du dossier `dist/` sur Netlify
3. Ou connectez directement votre repository Git

## 📞 Support

Pour toute question ou assistance, contactez :
- Email : contact@nyohanegroups.com
- WhatsApp : +221 XX XXX XX XX

## 📄 Licence

© 2024 N. YOHANE GROUPS. Tous droits réservés.
