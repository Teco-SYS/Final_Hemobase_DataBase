/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.alterTable("funcionarios", (table) => {
    // senha simples para TCC (texto); nivel_acesso: 1 = padrão, 2 = supervisor (bloqueios)
    table.string("senha", 50).notNullable().defaultTo("1234")
    table.integer("nivel_acesso").unsigned().notNullable().defaultTo(1)
  })
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.alterTable("funcionarios", (table) => {
    table.dropColumn("senha")
    table.dropColumn("nivel_acesso")
  })
}
