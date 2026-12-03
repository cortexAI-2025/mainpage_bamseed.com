# BAMA SEED — Fat Client Web

Reconstruction du site **bamaseed.com** en architecture Fat Client / Thin Client.

**Made in Morocco — Since 2017**  
Ingénierie logicielle : AIWORKPAY

## Architecture

- **Fat Client** : Next.js 16 + TypeScript + Tailwind (ce dépôt)
- **Thin Client** : Application Android BAMA GROW existante (non reconstruite)
- **Backend mutualisé** : API versionnée (`/api/v1`) + PostgreSQL unique (à connecter)
- **Authentification commune** entre le web et l’APK
- **Back-office** : `/admin`

Documentation détaillée : `docs/ARCHITECTURE.md`

## État actuel (fondation 0.1.1)

- Catalogue des 21 références historiques avec vignettes originales
- Pages fiches variétales
- Espace utilisateur (structure)
- Module BAMA GROW Light (structure)
- API v1 : health, varieties, auth/login, lots, journals, documents
- Modèles de données partagés (`src/lib/models.ts`)
- Back-office administrateur (structure)
- Fonctionnalités commerciales désactivées (conformité réglementaire)

## Démarrage

```bash
npm install
npm run dev
```

## Vérifications

```bash
npm run build
npx tsc --noEmit
```

Aucun test automatisé pour l’instant (fondation).

## Conformité

Les fonctionnalités commerciales restent désactivées tant que la conformité juridique et l’éligibilité des prestataires de paiement ne sont pas établies par écrit.

Aucun déploiement en production sans validation du fondateur.
