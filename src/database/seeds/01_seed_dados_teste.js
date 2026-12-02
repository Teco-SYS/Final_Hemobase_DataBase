/**
 * Seed: catálogos + hemocentros padrão.
 * Compatível com SQLite (local) e PostgreSQL (Render).
 */
exports.seed = async function (knex) {
  const isPg = knex.client.config.client === "postgresql" || knex.client.config.client === "pg"

  // Limpa na ordem de FKs
  await knex("doacoes").del()
  await knex("situacoes").del()
  await knex("doadores").del()
  await knex("funcionarios").del()
  await knex("instituicoes").del()
  await knex("tipos_bloqueio").del()
  await knex("tipos_doacao").del()
  await knex("tipos_sanguineos").del()
  await knex("enderecos").del()

  if (!isPg) {
    await knex.raw(`DELETE FROM sqlite_sequence WHERE name IN (
      'doacoes', 'situacoes', 'doadores', 'funcionarios', 'instituicoes',
      'tipos_bloqueio', 'tipos_doacao', 'tipos_sanguineos', 'enderecos'
    )`)
  }

  const enderecoIds = await knex("enderecos")
    .insert([
      {
        logradouro: "Av. Dr. Enéas Carvalho de Aguiar",
        numero: "155",
        complemento: "",
        bairro: "Cerqueira César",
        cidade: "São Paulo",
        estado: "SP",
        cep: "05403-000",
      },
      {
        logradouro: "Rua Capote Valente",
        numero: "200",
        complemento: "",
        bairro: "Pinheiros",
        cidade: "São Paulo",
        estado: "SP",
        cep: "05409-000",
      },
    ])
    .returning("id")

  // SQLite pode não retornar array de ids com returning; busca de novo se precisar
  let id1 = 1
  let id2 = 2
  if (Array.isArray(enderecoIds) && enderecoIds.length >= 2) {
    id1 = typeof enderecoIds[0] === "object" ? enderecoIds[0].id : enderecoIds[0]
    id2 = typeof enderecoIds[1] === "object" ? enderecoIds[1].id : enderecoIds[1]
  } else {
    const rows = await knex("enderecos").select("id").orderBy("id")
    id1 = rows[0]?.id || 1
    id2 = rows[1]?.id || 2
  }

  await knex("instituicoes").insert([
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

  await knex("tipos_sanguineos").insert([
    { descricao: "A+" },
    { descricao: "A-" },
    { descricao: "B+" },
    { descricao: "B-" },
    { descricao: "O+" },
    { descricao: "O-" },
    { descricao: "AB+" },
    { descricao: "AB-" },
  ])

  await knex("tipos_doacao").insert([
    { descricao: "Sangue Total" },
    { descricao: "Plaquetas" },
    { descricao: "Plasma" },
    { descricao: "Concentrado de Hemácias" },
  ])

  await knex("tipos_bloqueio").insert([
    { descricao: "Bloqueio temporário - anemia", prazo_dias: 30 },
    { descricao: "Bloqueio temporário - viagem para área de risco", prazo_dias: 30 },
    { descricao: "Bloqueio temporário - uso de medicação", prazo_dias: 30 },
    { descricao: "Bloqueio permanente", prazo_dias: null },
    { descricao: "Tatuagem/maquiagem definitiva/botox - local seguro", prazo_dias: 7 },
    { descricao: "Tatuagem/maquiagem definitiva - sem comprovação sanitária", prazo_dias: 120 },
    { descricao: "Piercing oral ou genital", prazo_dias: 120 },
    { descricao: "Tuberculose após cura", prazo_dias: 730 },
    { descricao: "Cirurgia bariátrica", prazo_dias: 180 },
    { descricao: "Endoscopia/colonoscopia/laparoscopia", prazo_dias: 120 },
    { descricao: "Compartilhamento de caneta injetável", prazo_dias: 120 },
    { descricao: "PrEP oral", prazo_dias: 120 },
    { descricao: "PrEP injetável", prazo_dias: 730 },
    { descricao: "Parceiro sexual casual ou ocasional", prazo_dias: 120 },
    { descricao: "Covid-19", prazo_dias: 10 },
    { descricao: "Chikungunya", prazo_dias: 30 },
    { descricao: "Histórico de câncer", prazo_dias: 1825 },
  ])
}
