const connection = require("../database/connection")

async function listarTodos() {
    // não expõe senha na listagem geral
    return connection("funcionarios").select(
        "id",
        "nome",
        "matricula",
        "instituicao_id",
        "nivel_acesso",
        "created_at",
        "updated_at"
    )
}

async function buscarPorId(id) {
    return connection("funcionarios")
        .select("id", "nome", "matricula", "instituicao_id", "nivel_acesso", "created_at", "updated_at")
        .where({ id })
        .first()
}

async function buscarPorMatricula(matricula) {
    return connection("funcionarios").where({ matricula }).first()
}

async function criar(dados) {
    const [row] = await connection("funcionarios").insert(dados).returning("id")
    const id = typeof row === "object" ? row.id : row
    return buscarPorId(id)
}

async function atualizar(id, dados) {
    await connection("funcionarios").where({ id }).update(dados)
    return buscarPorId(id)
}

async function deletar(id) {
    return connection("funcionarios").where({ id }).del()
}

module.exports = {
    listarTodos,
    buscarPorId,
    buscarPorMatricula,
    criar,
    atualizar,
    deletar
}
