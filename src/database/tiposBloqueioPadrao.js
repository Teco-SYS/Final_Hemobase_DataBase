/**
 * Catálogo padrão de tipos de bloqueio.
 * prazo_dias = número  → bloqueio TEMPORÁRIO (data limite = hoje + prazo)
 * prazo_dias = null    → bloqueio DEFINITIVO (sem data limite)
 * descricao: máx. 50 caracteres (limite da coluna) e única.
 */
module.exports = [
  // ---- Temporários ----
  { descricao: "Bloqueio temporário - anemia", prazo_dias: 30 },
  { descricao: "Bloqueio temporário - viagem para área de risco", prazo_dias: 30 },
  { descricao: "Bloqueio temporário - uso de medicação", prazo_dias: 30 },
  { descricao: "Tatuagem/maquiagem definitiva/botox - local seguro", prazo_dias: 7 },
  { descricao: "Tatuagem/maquiagem definitiva - sem comprovação", prazo_dias: 120 },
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

  // ---- Definitivos ----
  { descricao: "Bloqueio permanente", prazo_dias: null },
  { descricao: "Definitivo - HIV/AIDS", prazo_dias: null },
  { descricao: "Definitivo - HTLV I/II", prazo_dias: null },
  { descricao: "Definitivo - Doença de Chagas", prazo_dias: null },
  { descricao: "Definitivo - Hepatite viral após os 11 anos", prazo_dias: null },
  { descricao: "Definitivo - Uso de drogas injetáveis ilícitas", prazo_dias: null },
  { descricao: "Definitivo - Hemofilia/coagulopatias", prazo_dias: null },
  { descricao: "Definitivo - Doença de Creutzfeldt-Jakob", prazo_dias: null },
  { descricao: "Definitivo - Hanseníase", prazo_dias: null },
]
