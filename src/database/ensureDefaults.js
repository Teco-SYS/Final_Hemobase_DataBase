const connection = require("./connection")
const tiposBloqueioPadrao = require("./tiposBloqueioPadrao")

async function countRows(table) {
  const row = await connection(table).count({ total: "*" }).first()
  return Number(row?.total ?? 0)
}

/**
 * Garante hemocentros e catálogos básicos se o banco estiver vazio
 * (ex.: só rodou migrate no Render, sem seed).
 */
async function ensureDefaults() {
  try {
    const nInst = await countRows("instituicoes")
    if (nInst === 0) {
      const [end1] = await connection("enderecos")
        .insert({
          logradouro: "Av. Dr. Enéas Carvalho de Aguiar",
          numero: "155",
          complemento: "",
          bairro: "Cerqueira César",
          cidade: "São Paulo",
          estado: "SP",
          cep: "05403-000",
        })
        .returning("id")

      const [end2] = await connection("enderecos")
        .insert({
          logradouro: "Rua Capote Valente",
          numero: "200",
          complemento: "",
          bairro: "Pinheiros",
          cidade: "São Paulo",
          estado: "SP",
          cep: "05409-000",
        })
        .returning("id")

      // SQLite knex may return number instead of object
      let id1 = typeof end1 === "object" ? end1.id : end1
      let id2 = typeof end2 === "object" ? end2.id : end2

      if (id1 == null || id2 == null) {
        const rows = await connection("enderecos").select("id").orderBy("id")
        id1 = rows[0]?.id
        id2 = rows[1]?.id || rows[0]?.id
      }

      await connection("instituicoes").insert([
        {
          cnpj: "12.345.678/0001-90",
          nome: "Hemocentro Hemobanco - São Paulo",
          email: "sp@hemobanco.local",
          endereco_id: id1,
        },
        {
          cnpj: "98.765.432/0001-10",
          nome: "Hemocentro Hemobanco - Região Oeste",
          email: "oeste@hemobanco.local",
          endereco_id: id2,
        },
      ])
      console.log("[ensureDefaults] Hemocentros padrão criados.")
    }

    if ((await countRows("tipos_sanguineos")) === 0) {
      await connection("tipos_sanguineos").insert([
        { descricao: "A+" },
        { descricao: "A-" },
        { descricao: "B+" },
        { descricao: "B-" },
        { descricao: "O+" },
        { descricao: "O-" },
        { descricao: "AB+" },
        { descricao: "AB-" },
      ])
    }

    if ((await countRows("tipos_doacao")) === 0) {
      await connection("tipos_doacao").insert([
        { descricao: "Sangue Total" },
        { descricao: "Plaquetas" },
        { descricao: "Plasma" },
        { descricao: "Concentrado de Hemácias" },
      ])
    }

    // Completa o catálogo de tipos de bloqueio (temporários e definitivos),
    // inserindo apenas os que ainda não existem (compara pela descrição).
    const existentes = await connection("tipos_bloqueio").select("descricao")
    const jaTem = new Set(existentes.map((t) => t.descricao))
    const faltando = tiposBloqueioPadrao.filter((t) => !jaTem.has(t.descricao))
    if (faltando.length) {
      await connection("tipos_bloqueio").insert(faltando)
      console.log(`[ensureDefaults] ${faltando.length} tipo(s) de bloqueio adicionados.`)
    }
  } catch (err) {
    const msg = err.message || String(err)
    if (/no such table/i.test(msg) || /does not exist/i.test(msg)) {
      console.error(
        "[ensureDefaults] Tabelas ainda não existem. Rode: npx knex migrate:latest"
      )
    }
    console.error("[ensureDefaults] Falha ao garantir dados padrão:", msg)
  }
}

module.exports = { ensureDefaults }
