# Tests

## Unitaires

```bash
npx vitest run
```

Couverture actuelle :
- Catalogue des 21 références historiques
- Unicité des slugs
- Statut de rupture de stock
- Présence des fichiers vignettes

## Intégration (nécessite DATABASE_URL)

Les endpoints suivants sont prêts à être testés contre PostgreSQL :
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/me`
- `GET /api/v1/varieties`
- `GET /api/v1/lots`
- `GET /api/v1/journals`
- `GET /api/v1/documents`

## Sécurité

- Mots de passe hashés (scrypt)
- Tokens de session hashés (SHA-256)
- Révocation de sessions
- Journal d'audit (table `audit_log`)
- Fonctionnalités commerciales désactivées par défaut

## Anomalies résiduelles

- Aucun dépôt BAMA GROW identifié (recherche compte et publique). Compatibilité API préparée côté serveur.
- Build et typecheck locaux non exécutés dans cet environnement (dépendances npm incomplètes). À valider après `npm install` complet.
