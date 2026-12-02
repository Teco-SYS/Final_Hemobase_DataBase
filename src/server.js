const app = require("./app")
const connection = require("./database/connection")
const { ensureDefaults } = require("./database/ensureDefaults")

const PORTA = process.env.PORT || 3000

async function start() {
  try {
    // Cria/atualiza tabelas antes de inserir dados padrão
    const [batch, log] = await connection.migrate.latest()
    if (log && log.length) {
      console.log("[migrate] Aplicadas:", log.join(", "))
    } else {
      console.log("[migrate] Banco já está atualizado.")
    }
  } catch (err) {
    console.error("[migrate] Erro ao rodar migrations:", err.message)
    process.exit(1)
  }

  await ensureDefaults()

  app.listen(PORTA, () => {
    console.log(`Servidor rodando na porta ${PORTA}`)
  })
}

start().catch((err) => {
  console.error("Falha ao iniciar servidor:", err)
  process.exit(1)
})
