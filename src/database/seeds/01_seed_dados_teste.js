/**
 * Seed mínimo: só listas de apoio (tipos) + 1 instituição.
 * Sem doadores, funcionários, doações ou bloqueios — cadastre pelo front.
 */
exports.seed = async function (knex) {
  await knex("doacoes").del()
  await knex("situacoes").del()
  await knex("doadores").del()
  await knex("funcionarios").del()
  await knex("instituicoes").del()
  await knex("tipos_bloqueio").del()
  await knex("tipos_doacao").del()
  await knex("tipos_sanguineos").del()
  await knex("enderecos").del()

  await knex.raw(`DELETE FROM sqlite_sequence WHERE name IN (
        'doacoes', 'situacoes', 'doadores', 'funcionarios', 'instituicoes',
        'tipos_bloqueio', 'tipos_doacao', 'tipos_sanguineos', 'enderecos'
    )`)

  // Endereço + instituição mínimos (necessário para cadastrar colaboradores no front)
  await knex("enderecos").insert([
    {
      logradouro: "Endereço da instituição",
      numero: "S/N",
      complemento: "",
      bairro: "Centro",
      cidade: "São Paulo",
      estado: "SP",
      cep: "01000-000",
    },
  ])

  await knex("instituicoes").insert([
    {
      cnpj: "00.000.000/0001-00",
      nome: "Hemocentro (cadastre/edite pelo sistema)",
      email: "contato@hemobanco.local",
      endereco_id: 1,
    },
  ])

  // Catálogos usados nos selects do front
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

  // funcionarios, doadores, doacoes, situacoes → vazios (criar pelo front)
}
