/**
 * development  → SQLite local
 * production   → PostgreSQL (Render DATABASE_URL)
 */
module.exports = {
  development: {
    client: "sqlite3",
    connection: {
      filename: "./src/database/database.sqlite",
    },
    useNullAsDefault: true,
    pool: {
      afterCreate: (conn, done) => {
        conn.run("PRAGMA foreign_keys = ON", done)
      },
    },
    migrations: {
      directory: "./src/database/migrations",
    },
    seeds: {
      directory: "./src/database/seeds",
    },
  },

  production: {
    client: "postgresql",
    connection: process.env.DATABASE_URL
      ? {
          connectionString: process.env.DATABASE_URL,
          ssl: { rejectUnauthorized: false },
        }
      : {
          host: process.env.DB_HOST || "localhost",
          port: process.env.DB_PORT || 5432,
          database: process.env.DB_NAME || "hemobanco",
          user: process.env.DB_USER || "postgres",
          password: process.env.DB_PASSWORD || "",
          ssl: process.env.DB_SSL === "true" ? { rejectUnauthorized: false } : false,
        },
    pool: {
      min: 2,
      max: 10,
    },
    migrations: {
      directory: "./src/database/migrations",
      tableName: "knex_migrations",
    },
    seeds: {
      directory: "./src/database/seeds",
    },
  },
}
