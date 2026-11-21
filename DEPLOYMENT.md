# GUIDE DE DÉPLOIEMENT VERCEL & PWA — KOBUROU GAME

Ce guide explique comment déployer l'application **KOBUROU GAME** en production sur la plateforme **Vercel** avec prise en charge complète de la PWA sur smartphones Android et iOS.

---

## 1. Préparation du Référentiel Git

Assurez-vous que le projet est initialisé et commit localement :

```bash
# Vérifier l'état git
git status

# Ajouter l'ensemble des fichiers
git add .

# Enregistrer le commit initial
git commit -m "feat: Version 1.0 complète de KOBUROU GAME pour Explore Parakou"
```

Vous pouvez ensuite pousser le code vers votre dépôt GitHub ou GitLab officiel :
```bash
git remote add origin https://github.com/<votre-organisation>/koburou-game.git
git branch -M main
git push -u origin main
```

---

## 2. Déploiement via le Tableau de Bord Vercel

1. Connectez-vous sur [vercel.com](https://vercel.com) avec votre compte GitHub.
2. Cliquez sur **Add New... > Project**.
3. Importez le dépôt `koburou-game`.
4. Configurez les paramètres du projet :
   - **Framework Preset :** `Next.js` (détecté automatiquement).
   - **Root Directory :** `./`
   - **Build Command :** `npm run build`
   - **Output Directory :** `.next`
   - **Install Command :** `npm install`
5. **Variables d'environnement :** Déployez la section **Environment Variables** et ajoutez :
   | Nom de Variable | Valeur d'exemple |
   | :--- | :--- |
   | `NEXT_PUBLIC_SUPABASE_URL` | `https://<votre-id>.supabase.co` |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJhbGciOi...` |
   | `NEXT_PUBLIC_APP_URL` | `https://koburou-game.vercel.app` (votre URL de prod) |
   | `NEXT_PUBLIC_APP_NAME` | `KOBUROU GAME` |
6. Cliquez sur le bouton **Deploy**.
7. Le build démarre et votre application sera en ligne sous 2 minutes avec un certificat SSL HTTPS automatique.

---

## 3. Configuration d'un Domaine Personnalisé (Optionnel)

Pour associer un nom de domaine officiel (ex: `game.exploreparakou.bj` ou `koburougame.bj`) :
1. Sur Vercel, accédez à votre projet > **Settings > Domains**.
2. Saisissez votre domaine personnalisé et cliquez sur **Add**.
3. Chez votre registrar DNS (ex: Bénin Télécoms, Gandi, Namecheap), ajoutez les enregistrements DNS recommandés par Vercel :
   - Type `CNAME` : `cname.vercel-dns.com` (ou enregistrement `A` : `76.76.21.21`).
4. Vercel génère automatiquement un certificat SSL Let's Encrypt renouvelé sans intervention.

---

## 4. Test d'Installation PWA sur Smartphone

L'application intègre le fichier [`public/manifest.json`](file:///c:/Users/LENOVO%20X13/Desktop/ITA/Koburou%20Game/public/manifest.json) configuré pour une installation autonome (Standalone) sans barre d'adresse navigateur.

### Sur Android (Google Chrome) :
1. Ouvrez l'application sur Chrome mobile.
2. Une bannière ou l'option du menu **« Ajouter à l'écran d'accueil »** ou **« Installer l'application »** apparaît.
3. Cliquez sur **Installer**. L'icône de la stèle Kobourou s'installe sur le bureau de votre téléphone et l'application s'ouvre en plein écran comme une application native.

### Sur iPhone / iPad (Safari iOS) :
1. Ouvrez l'application dans Safari.
2. Appuyez sur le bouton de partage (icône avec flèche vers le haut au centre de la barre inférieure).
3. Faites défiler et sélectionnez **« Sur l'écran d'accueil »**.
4. Validez en cliquant sur **Ajouter**.
