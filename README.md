## API Express sécurisée (JWT + bcrypt + CORS + Rate limit) — MongoDB

### Démarrage rapide

1. Copiez `.env.example` vers `.env` et ajustez:

```
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/my_secure_api
JWT_SECRET=change-me-in-prod
CORS_ORIGIN=http://localhost:5173
```

2. Lancer l'API:

```
npm run start
```

3. Endpoints:
   - GET `/api/status` → { status: "ok" }
   - POST `/api/auth/register` { email, password, role? }
   - POST `/api/auth/login` { email, password } → { token }
   - CRUD `/api/recipes` (liste publique; création/màj/supp. protégées, admin pour PUT/DELETE)

### Sécurité
- CORS: `CORS_ORIGIN` contrôlé via variable d'env.
- Rate limit global + spécifique `/auth/login`.
- Authentification JWT via middleware `Authorization: Bearer <token>`.
- Validation d'entrées avec `express-validator` (422 en cas d'erreur).
- Gestion d'erreurs centralisée masquant les détails sensibles.

### Choisir MongoDB
- Installez MongoDB local ou utilisez Atlas.
- Renseignez `MONGO_URI` dans `.env` (ex: `mongodb+srv://user:pass@cluster/db`).
- Démarrez l'API, la connexion est établie au boot via Mongoose.


