# Architecture actuelle — BAMASEED.COM Fat Client

**Version :** 0.1.0 (fondation)  
**Date :** 2026-12-03  
**Statut :** Fondation validée, non déployée en production

## 1. Contexte

BAMA SEED (historiquement BAMA Seeds), banque de graines marocaine fondée en 2017.  
Signature : **Made in Morocco — Since 2017**.  
Domaine cible : bamaseed.com.

## 2. Architecture cible (Fat Client / Thin Client)

| Couche | Technologie | Responsabilité |
|--------|-------------|----------------|
| Fat Client Web | Next.js 16 + TypeScript + Tailwind | Site public, catalogue, espace utilisateur, BAMA GROW Light, back-office |
| Thin Client Android | APK BAMA GROW existant (non reconstruit) | Application mobile indépendante |
| API centralisée | Next.js Route Handlers (v1) | Point d’entrée unique pour web et APK |
| Base de données | PostgreSQL (mutualisée, à connecter) | Comptes, références, lots, documents, journaux |
| Authentification | Commune (à implémenter) | Même identité utilisateur web + Android |
| Stockage médias | À définir (compatible web/mobile) | Vignettes, photographies, documents |

## 3. Interfaces existantes (fondation 0.1.1)

### Public
- `/` — Accueil + catalogue des 21 références historiques
- `/catalogue/[slug]` — Fiche variétale

### Utilisateur
- `/espace` — Espace utilisateur (structure)
- `/grow` — BAMA GROW Light (structure)

### Administration
- `/admin` — Back-office (structure, accès restreint à prévoir)

### API (v1 — squelettes)
- `GET /api/v1/health` — Santé de l’API
- `GET /api/v1/varieties` — Référentiel public des 21 variétés
- `POST /api/v1/auth/login` — Authentification commune (placeholder)
- `GET|POST /api/v1/lots` — Traçabilité des lots
- `GET /api/v1/journals` — Journaux agronomiques
- `GET /api/v1/documents` — Documents et photographies

## 4. Modèles de données (compatibilité BAMA GROW Light ↔ Android)

Les modèles suivants sont définis dans `src/lib/models.ts` et conçus pour être partagés :

- **User** : identité unique, rôles, préférences
- **Variety** : référentiel génétique historique (21 entrées)
- **Lot** : traçabilité (lot, date, statut)
- **Document** : photographies, fichiers associés
- **JournalEntry** : journaux agronomiques génériques (entrées datées, observations)
- **AuthSession** : session web / token APK

Aucun champ inventé. Les caractéristiques génétiques manquantes restent vides jusqu’à récupération des archives.

## 5. Conformité

- Fonctionnalités commerciales : **désactivées**
- Paiements : non activés tant que l’éligibilité des prestataires n’est pas confirmée par écrit
- Préparation audit REDLAC : journalisation et séparation des responsabilités prévues

## 6. Écosystème AIWORKPAY

Architecture modulaire prévue pour intégration ultérieure :
- REDLAC (audit de sécurité)
- ACDA (cyberdéfense)
- RevenueOS
- APK/AAB Factory

## 7. Dépôt BAMA GROW

**Aucun dépôt GitHub existant identifié** sous le compte `cortexAI-2025` ou publiquement pour l’application Android BAMA GROW.  
La compatibilité est préparée côté API et modèles de données. L’APK existant (hors dépôt) devra être connecté à l’API centralisée sans modification de son code source si possible.

## 8. Prochaines étapes

1. Connexion PostgreSQL
2. Authentification commune (session web + token APK) — endpoints prêts
3. Implémentation complète des endpoints lots / documents / journaux
4. Internationalisation (FR, EN, ES, DE, IT)
5. Validation fondateur avant tout déploiement
