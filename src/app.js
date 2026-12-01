const express = require("express")
const cors = require("cors")

const testRoutes = require("./routes/testRoutes")
const doadorRoutes = require("./routes/doadorRouters")
const tipoSanguineoRoutes = require("./routes/tipoSanguineoRouter")
const enderecoRoutes = require("./routes/enderecoRouter")
const instituicaoRoutes = require("./routes/instituicaoRouter")
const funcionarioRoutes = require("./routes/funcionarioRouter")
const tipoDoadorRouter = require("./routes/tipoDoacaoRouter")
const tipoBloqueioRoutes = require("./routes/tipoBloqueioRouter")
const situacaoRoutes = require("./routes/situacaoRouter")
const doacaoRoutes = require("./routes/doacaoRouter")
const setupSwagger = require("./docs/swagger")

const app = express()

// Em produção, FRONTEND_URL restringe o CORS ao domínio do front no Render.
// Sem a variável, mantém aberto (útil em desenvolvimento).
const frontendUrl = process.env.FRONTEND_URL
app.use(
  frontendUrl
    ? cors({ origin: frontendUrl.split(",").map((s) => s.trim()) })
    : cors()
)

app.use(express.json())

setupSwagger(app)

app.use("/test", testRoutes)
app.use("/doadores", doadorRoutes)
app.use("/tipos-sanguineos", tipoSanguineoRoutes)
app.use("/enderecos", enderecoRoutes)
app.use("/instituicoes", instituicaoRoutes)
app.use("/funcionarios", funcionarioRoutes)
app.use("/tipos-doacao", tipoDoadorRouter)
app.use("/tipos-bloqueio", tipoBloqueioRoutes)
app.use("/situacoes", situacaoRoutes)
app.use("/doacoes", doacaoRoutes)

app.get("/", (req, res) => {
  res.send("API Hemobanco funcionando!")
})

app.get("/health", (req, res) => {
  res.json({ ok: true, env: process.env.NODE_ENV || "development" })
})

module.exports = app
