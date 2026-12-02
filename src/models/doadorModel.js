const connection = require("../database/connection")

async function listarTodos() {
    return connection("doadores").select("*")
}

async function buscarPorId(id) {
    return connection("doadores").where({ id }).first()
}

async function criar(dados) {
    const [row] = await connection("doadores").insert(dados).returning("id")
    const id = typeof row === "object" ? row.id : row
    return buscarPorId(id)
}

async function atualizar(id, dados) {
    await connection("doadores").where({ id }).update(dados)
    return buscarPorId(id)
}

/**
 * Remove doador e registros ligados (doações e situações/bloqueios).
 * Mantém o endereço (pode ser compartilhado); não apaga automaticamente.
 */
async function deletar(id) {
    return connection.transaction(async (trx) => {
        await trx("doacoes").where({ doador_id: id }).del()
        await trx("situacoes").where({ doador_id: id }).del()
        return trx("doadores").where({ id }).del()
    })
}

module.exports = {
    listarTodos,
    buscarPorId,
    criar,
    atualizar,
    deletar
}
