const funcionarioModel = require("../models/funcionarioModel")
const connection = require("../database/connection")

async function listarTodos(req, res) {
    const funcionarios = await funcionarioModel.listarTodos()
    res.json(funcionarios)
}

async function buscar(req, res) {
    const funcionario = await funcionarioModel.buscarPorId(req.params.id)
    if (!funcionario) return res.status(404).json({ error: "Funcionário não encontrado" })
    res.json(funcionario)
}

async function autenticar(req, res) {
    const { matricula, senha, exigir_nivel } = req.body || {}
    if (!matricula || !senha) {
        return res.status(400).json({ error: "Informe matrícula e senha." })
    }

    const funcionario = await funcionarioModel.buscarPorMatricula(String(matricula).trim().toUpperCase())
    if (!funcionario) {
        return res.status(401).json({ error: "Matrícula ou senha inválidas." })
    }

    if (String(funcionario.senha) !== String(senha)) {
        return res.status(401).json({ error: "Matrícula ou senha inválidas." })
    }

    const nivelMin = Number(exigir_nivel) || 1
    const nivel = Number(funcionario.nivel_acesso) || 1
    if (nivel < nivelMin) {
        return res.status(403).json({
            error: "Este colaborador não tem nível de acesso suficiente para esta área.",
        })
    }

    res.json({
        id: funcionario.id,
        nome: funcionario.nome,
        matricula: funcionario.matricula,
        instituicao_id: funcionario.instituicao_id,
        nivel_acesso: nivel,
    })
}

async function criar(req, res) {
    try {
        const body = { ...req.body }
        if (body.matricula) body.matricula = String(body.matricula).trim().toUpperCase()
        if (body.senha == null || body.senha === "") body.senha = "1234"
        if (body.nivel_acesso == null) body.nivel_acesso = 1

        const funcionario = await funcionarioModel.criar(body)
        res.status(201).json(funcionario)
    } catch (error) {
        if (error.code === "SQLITE_CONSTRAINT") {
            return res.status(400).json({ error: "instituicao_id inválido ou matrícula já cadastrada" })
        }
        res.status(400).json({ error: "Não foi possível criar o funcionário" })
    }
}

async function atualizar(req, res) {
    try {
        const body = { ...req.body }
        if (body.matricula) body.matricula = String(body.matricula).trim().toUpperCase()
        const funcionario = await funcionarioModel.atualizar(req.params.id, body)
        if (!funcionario) return res.status(404).json({ error: "Funcionário não encontrado" })
        res.json(funcionario)
    } catch (error) {
        if (error.code === "SQLITE_CONSTRAINT") {
            return res.status(400).json({ error: "instituicao_id inválido ou matrícula já cadastrada" })
        }
        res.status(400).json({ error: "Não foi possível atualizar o funcionário" })
    }
}

async function deletar(req, res) {
    try {
        const id = req.params.id
        const funcionario = await funcionarioModel.buscarPorId(id)
        if (!funcionario) {
            return res.status(404).json({ error: "Funcionário não encontrado" })
        }

        // doacoes.funcionario_id é obrigatório → não dá para apagar quem já registrou doação
        const qtdDoacoes = await connection("doacoes")
            .where({ funcionario_id: id })
            .count({ total: "*" })
            .first()
        const total = Number(qtdDoacoes?.total || 0)
        if (total > 0) {
            return res.status(400).json({
                error: `Não é possível excluir "${funcionario.nome}": existem ${total} doação(ões) registradas por este colaborador. Edite os dados em vez de excluir, para manter o histórico.`,
            })
        }

        await funcionarioModel.deletar(id)
        res.status(204).send()
    } catch (error) {
        if (error.code === "SQLITE_CONSTRAINT") {
            return res.status(400).json({
                error: "Não é possível excluir: existem registros vinculados a este funcionário (ex.: doações).",
            })
        }
        res.status(500).json({ error: "Erro ao excluir funcionário" })
    }
}

module.exports = {
    listarTodos,
    buscar,
    autenticar,
    criar,
    atualizar,
    deletar,
}
