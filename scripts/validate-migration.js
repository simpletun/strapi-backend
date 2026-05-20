/**
 * Validates that the PostgreSQL database matches the original SQLite database
 * after migration. Compares row counts for all shared tables and spot-checks
 * field values for key content types.
 *
 * Usage: node scripts/validate-migration.js
 */

'use strict';

const path = require('path');
const Database = require('better-sqlite3');
const { Client } = require('pg');

const SQLITE_PATH = path.join(__dirname, '../.tmp/data.db');
const PG_CONFIG = {
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT || '5432'),
  database: process.env.DATABASE_NAME || 'strapi',
  user: process.env.DATABASE_USERNAME || 'strapi',
  password: process.env.DATABASE_PASSWORD || 'strapipass',
};

// Tables to validate (all tables from the SQLite db, minus sqlite_sequence which is SQLite-internal)
const TABLES = [
  'abouts', 'abouts_cmps',
  'admin_permissions', 'admin_permissions_api_token_lnk', 'admin_permissions_role_lnk',
  'admin_roles', 'admin_users', 'admin_users_roles_lnk',
  'articles', 'articles_author_lnk', 'articles_category_lnk', 'articles_cmps',
  'authors', 'categories',
  'components_shared_media', 'components_shared_quotes',
  'components_shared_rich_texts', 'components_shared_seos', 'components_shared_sliders',
  'files', 'files_folder_lnk', 'files_related_mph',
  'globals', 'globals_cmps',
  'i18n_locale',
  'products', 'products_users_permissions_user_lnk',
  'strapi_api_token_permissions', 'strapi_api_token_permissions_token_lnk',
  'strapi_api_tokens', 'strapi_api_tokens_admin_user_owner_lnk',
  'strapi_core_store_settings',
  'strapi_release_actions', 'strapi_release_actions_release_lnk', 'strapi_releases',
  'strapi_sessions',
  'strapi_transfer_token_permissions', 'strapi_transfer_token_permissions_token_lnk',
  'strapi_transfer_tokens',
  'strapi_webhooks',
  'strapi_workflows', 'strapi_workflows_stage_required_to_publish_lnk',
  'strapi_workflows_stages', 'strapi_workflows_stages_permissions_lnk',
  'strapi_workflows_stages_workflow_lnk',
  'up_permissions', 'up_permissions_role_lnk', 'up_roles', 'up_users', 'up_users_role_lnk',
  'upload_folders', 'upload_folders_parent_lnk',
];

// Tables intentionally skipped for count comparison:
//   - Schema/migration tracking: Strapi manages these per-backend, counts differ by design
//   - admin_users / admin_users_roles_lnk: Strapi export deliberately excludes admin users (security)
//   - strapi_sessions: ephemeral login sessions, not content data
const SKIP_COUNT = new Set([
  'strapi_database_schema',
  'strapi_migrations',
  'strapi_migrations_internal',
  'strapi_history_versions',
  'strapi_ai_localization_jobs',
  'strapi_ai_metadata_jobs',
  'admin_users',
  'admin_users_roles_lnk',
  'strapi_sessions',
]);

// Spot-check: fields to compare row-by-row for key content tables
const SPOT_CHECKS = [
  {
    table: 'articles',
    keyCol: 'id',
    fields: ['title', 'slug', 'published_at'],
  },
  {
    table: 'authors',
    keyCol: 'id',
    fields: ['name', 'email'],
  },
  {
    table: 'categories',
    keyCol: 'id',
    fields: ['name', 'slug'],
  },
  {
    table: 'products',
    keyCol: 'id',
    fields: ['name', 'division', 'product_id'],
  },
  {
    table: 'admin_roles',
    keyCol: 'id',
    fields: ['name', 'code'],
  },
  {
    // up_roles IDs shift because Strapi auto-creates default roles on first boot;
    // use natural key 'type' (authenticated/public) to match rows instead of id
    table: 'up_roles',
    keyCol: 'type',
    fields: ['name', 'type'],
  },
  {
    table: 'files',
    keyCol: 'id',
    fields: ['name', 'hash', 'ext', 'size'],
  },
];

async function main() {
  const sqlite = new Database(SQLITE_PATH, { readonly: true });
  const pg = new Client(PG_CONFIG);
  await pg.connect();

  let passed = 0;
  let failed = 0;
  const failures = [];

  console.log('=== SQLite → PostgreSQL Migration Validation ===\n');

  // ── Row count comparison ──────────────────────────────────────────────────
  console.log('[ Row Count Checks ]');
  for (const table of TABLES) {
    if (SKIP_COUNT.has(table)) continue;

    const sqliteCount = sqlite.prepare(`SELECT COUNT(*) as c FROM "${table}"`).get().c;
    const pgResult = await pg.query(`SELECT COUNT(*) as c FROM "${table}"`);
    const pgCount = parseInt(pgResult.rows[0].c);

    if (sqliteCount === pgCount) {
      console.log(`  ✓  ${table.padEnd(50)} ${sqliteCount}`);
      passed++;
    } else {
      const msg = `${table}: SQLite=${sqliteCount} vs PG=${pgCount}`;
      console.log(`  ✗  ${msg}`);
      failures.push(msg);
      failed++;
    }
  }

  // ── Spot-check field values ───────────────────────────────────────────────
  console.log('\n[ Field Value Spot Checks ]');
  for (const { table, keyCol, fields } of SPOT_CHECKS) {
    const sqliteRows = sqlite.prepare(`SELECT ${keyCol}, ${fields.join(', ')} FROM "${table}" ORDER BY ${keyCol}`).all();
    const pgResult = await pg.query(`SELECT ${keyCol}, ${fields.join(', ')} FROM "${table}" ORDER BY ${keyCol}`);
    const pgRows = pgResult.rows;

    let tablePassed = true;
    for (let i = 0; i < sqliteRows.length; i++) {
      const sqRow = sqliteRows[i];
      const pgRow = pgRows.find(r => String(r[keyCol]) === String(sqRow[keyCol]));
      if (!pgRow) {
        const msg = `${table}: row id=${sqRow[keyCol]} missing in PostgreSQL`;
        failures.push(msg);
        failed++;
        tablePassed = false;
        continue;
      }
      for (const field of fields) {
        const sqRaw = sqRow[field];
        const pgRaw = pgRow[field];
        // Normalize timestamps: SQLite stores as Unix ms (integer), PG as Date object
        const normalize = (v) => {
          if (v == null) return null;
          if (typeof v === 'number' && v > 1e12) return new Date(v).toISOString();
          if (v instanceof Date) return v.toISOString();
          // Normalize floats: "169.3" and "169.30" are equal
          const asNum = Number(v);
          if (!isNaN(asNum) && String(v).trim() !== '') return String(asNum);
          return String(v).trim();
        };
        const sqNorm = normalize(sqRaw);
        const pgNorm = normalize(pgRaw);
        if (sqNorm !== pgNorm) {
          const msg = `${table}[id=${sqRow[keyCol]}].${field}: SQLite="${sqNorm}" vs PG="${pgNorm}"`;
          failures.push(msg);
          failed++;
          tablePassed = false;
        }
      }
    }
    if (tablePassed) {
      console.log(`  ✓  ${table.padEnd(50)} ${sqliteRows.length} rows, fields match`);
      passed++;
    } else {
      console.log(`  ✗  ${table}`);
    }
  }

  // ── Summary ───────────────────────────────────────────────────────────────
  console.log('\n=== Summary ===');
  console.log(`  Passed: ${passed}`);
  console.log(`  Failed: ${failed}`);

  if (failures.length > 0) {
    console.log('\nFailures:');
    failures.forEach(f => console.log('  - ' + f));
    process.exitCode = 1;
  } else {
    console.log('\n✓ All checks passed — PostgreSQL data matches SQLite source.');
  }

  sqlite.close();
  await pg.end();
}

main().catch(err => {
  console.error('Validation error:', err);
  process.exit(1);
});
