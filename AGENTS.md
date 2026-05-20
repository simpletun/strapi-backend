# AGENTS.md — Strapi Example Project

This document gives AI assistants the context needed to work effectively in this codebase.

## Strapi Documentation

Official docs: **https://docs.strapi.io/**

Key sections to reference when working on this project:

| Topic | URL |
|---|---|
| REST API (filtering, sorting, pagination, populate) | https://docs.strapi.io/dev-docs/api/rest |
| Content type builder (schema structure) | https://docs.strapi.io/dev-docs/backend-customization |
| Controllers | https://docs.strapi.io/dev-docs/backend-customization/controllers |
| Services | https://docs.strapi.io/dev-docs/backend-customization/services |
| Routes | https://docs.strapi.io/dev-docs/backend-customization/routes |
| Middlewares | https://docs.strapi.io/dev-docs/backend-customization/middlewares |
| Lifecycle hooks | https://docs.strapi.io/dev-docs/backend-customization/models#lifecycle-hooks |
| Policies | https://docs.strapi.io/dev-docs/backend-customization/policies |
| Plugins development | https://docs.strapi.io/dev-docs/plugins-development |
| Users & Permissions plugin | https://docs.strapi.io/dev-docs/plugins/users-permissions |
| Entity Service API (internal queries) | https://docs.strapi.io/dev-docs/api/entity-service |
| Database migrations | https://docs.strapi.io/dev-docs/database-migrations |
| Deployment & config | https://docs.strapi.io/dev-docs/deployment |

When something in this codebase is unclear, fetch the relevant docs page above before guessing at behavior. Strapi v5 has breaking changes from v4 — always confirm you are reading v5 docs (the URL will not contain `/v4/`).

## What This Project Is

A Strapi v5 headless CMS blog example. It demonstrates Strapi's core concepts: content types, components, dynamic zones, single types, and the REST API. The project ships with seed data and a seeding script so it can be stood up immediately.

The Strapi app lives at the repo root (`strapi-example/`). All commands below assume you are in that directory.

## Tech Stack

| Layer | Choice |
|---|---|
| CMS | Strapi v5.46.0 (TypeScript) |
| Database | SQLite (better-sqlite3), stored at `.tmp/data.db` |
| Runtime | Node.js ≥20, npm ≥6 |
| Admin panel | React (bundled by Strapi, not customized here) |

## Common Commands

```bash
# Development server with hot reload (default port 1337)
npm run develop

# Build the admin panel
npm run build

# Production start
npm start

# Seed the database with example blog data (run once after first start)
npm run seed:example

# Interactive Strapi console (useful for querying entity service directly)
npm run console
```

The admin panel is at `http://localhost:1337/admin`. The REST API base is `http://localhost:1337/api`.

## Project Structure

```
strapi-example/
├── config/          # Server, database, API, middleware, and plugin config
├── src/
│   ├── api/         # Content type definitions, controllers, routes, services
│   ├── components/  # Reusable field-group components (shared/)
│   ├── admin/       # Admin panel overrides (minimal)
│   └── index.ts     # Bootstrap/register lifecycle hooks (currently empty)
├── data/
│   ├── data.json    # Seed data (articles, authors, categories, global, about)
│   └── uploads/     # Seed images
├── scripts/
│   └── seed.js      # Seed script — uploads files, creates content, sets permissions
├── public/uploads/  # Media variants served at runtime
├── database/        # Strapi migration tracking (auto-managed)
└── .env             # Local environment variables (not committed)
```

## Content Model

### Collection Types

#### Article
Draft & Publish enabled.

| Field | Type | Notes |
|---|---|---|
| title | String | |
| description | Text | max 80 chars |
| slug | UID | auto-generated from title |
| cover | Media | images/files/videos |
| author | Relation | many-to-one → Author |
| category | Relation | many-to-one → Category |
| blocks | Dynamic Zone | shared.media, shared.quote, shared.rich-text, shared.slider |

#### Author
Draft & Publish disabled.

| Field | Type |
|---|---|
| name | String |
| avatar | Media |
| email | String |
| articles | Relation (one-to-many → Article) |

#### Category
Draft & Publish disabled.

| Field | Type |
|---|---|
| name | String |
| slug | UID |
| description | Text |
| articles | Relation (one-to-many → Article) |

### Single Types

#### About
- `title` (String)
- `blocks` (Dynamic Zone: media, quote, rich-text, slider)

#### Global
- `siteName` (String, required)
- `siteDescription` (Text, required)
- `favicon` (Media)
- `defaultSeo` (Component: shared.seo)

### Shared Components (`src/components/shared/`)

| Component | Fields |
|---|---|
| media | file (single media) |
| quote | title (string), body (text) |
| rich-text | body (richtext) |
| slider | files (multiple images) |
| seo | metaTitle (string), metaDescription (text), shareImage (image) |

## REST API

All endpoints use Strapi's auto-generated core router. No custom routes exist yet.

```
GET    /api/articles
POST   /api/articles
GET    /api/articles/:id
PUT    /api/articles/:id
DELETE /api/articles/:id

GET    /api/authors
POST   /api/authors
GET    /api/authors/:id
PUT    /api/authors/:id
DELETE /api/authors/:id

GET    /api/categories
POST   /api/categories
GET    /api/categories/:id
PUT    /api/categories/:id
DELETE /api/categories/:id

GET    /api/about
PUT    /api/about

GET    /api/global
PUT    /api/global
```

**Defaults** (configured in `config/api.ts`): page limit 25, max limit 100, count included.

**Populate** — Strapi v5 does not deep-populate by default. Use `?populate=*` for shallow population or `?populate[author][populate]=avatar` for nested relations.

**Authentication** — The seed script sets `find` and `findOne` to public for all types. Write operations require an API token or authenticated session. Generate tokens in the admin panel under Settings → API Tokens.

## Controllers, Routes, Services

Every content type has the same boilerplate stub:

```ts
// controller
export default factories.createCoreController('api::article.article');

// router
export default factories.createCoreRouter('api::article.article');

// service
export default factories.createCoreService('api::article.article');
```

To add custom logic, extend these factories rather than replacing them:

```ts
export default factories.createCoreController('api::article.article', ({ strapi }) => ({
  async find(ctx) {
    // custom pre-processing
    const result = await super.find(ctx);
    // custom post-processing
    return result;
  },
}));
```

## Database

SQLite is configured for local development. To switch to PostgreSQL or MySQL, update `.env`:

```
DATABASE_CLIENT=postgres
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=strapi
DATABASE_USERNAME=strapi
DATABASE_PASSWORD=strapi
DATABASE_SSL=false
```

`config/database.ts` already handles all three clients — only env vars need to change. Strapi manages schema migrations automatically; no manual migration files are needed for content type changes.

## Environment Variables

Required keys (see `.env.example`):

```
HOST, PORT
APP_KEYS                # comma-separated list of encryption keys
API_TOKEN_SALT
ADMIN_JWT_SECRET
TRANSFER_TOKEN_SALT
JWT_SECRET
ENCRYPTION_KEY
DATABASE_CLIENT         # sqlite | mysql | postgres
DATABASE_FILENAME       # sqlite only (.tmp/data.db)
```

Never commit `.env`. Rotate secrets before deploying.

## Seed Data

`npm run seed:example` (runs `scripts/seed.js`) does the following on first run:

1. Uploads 14 images from `data/uploads/`
2. Creates 5 categories, 2 authors, 5 articles, global settings, and the about page
3. Sets public read permissions (find + findOne) on all content types

The script is idempotent — it tracks completion in Strapi's plugin store and skips if already run.

## Strapi-Specific Conventions

- **Content type UIDs** follow the pattern `api::<name>.<name>` (e.g., `api::article.article`). Component UIDs follow `<category>.<name>` (e.g., `shared.seo`).
- **Schema files** live at `src/api/<name>/content-types/<name>/schema.json`. Editing these directly changes the content model; restart the server to apply.
- **Admin panel changes** (adding/removing fields via UI) write back to these same schema files.
- **Lifecycle hooks** go in `src/index.ts` (register) or per-content-type `lifecycles.ts` files alongside the schema.
- **Plugins** are configured in `config/plugins.ts`. The users-permissions and cloud plugins are installed but not customized.

## Where to Make Common Changes

| Task | Where |
|---|---|
| Add a field to Article | `src/api/article/content-types/article/schema.json` |
| Add a custom endpoint | `src/api/<name>/routes/<name>.ts` + matching controller method |
| Add business logic | `src/api/<name>/controllers/<name>.ts` or `services/<name>.ts` |
| Add a new component | `src/components/<category>/<name>.json` |
| Change API pagination defaults | `config/api.ts` |
| Enable CORS for a frontend origin | `config/middlewares.ts` |
| Register a lifecycle hook | `src/index.ts` or `src/api/<name>/content-types/<name>/lifecycles.ts` |
| Add a plugin | Install via npm, then register in `config/plugins.ts` |
