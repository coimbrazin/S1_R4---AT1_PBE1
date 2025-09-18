// ATIVIDADE 4

const app = require("express")();
const fs = require('fs/promises');
const PORT = 7777;

async function anoBissexto(ano) {
  try {
    if (ano % 4 === 0) {
      return `O ano ${ano} é bissexto!`
    } else {
      return `O ano ${ano} não é bissexto!`
    }
  } catch (error) {
    throw new Error(`Parâmetros inválidos! Informe números ${error}.`);
  }
}

app.get('/ano/:ano', async (req, res) => {
  try {
    const { ano } = req.params;
    const resultado = await anoBissexto(ano)
    res.send(resultado)
  } catch {
    res.status(500)({ erro: error.message });
  }
})

app.use((req, res) => {
  res.status(400).send(`Página não encontrada!`)
})

app.listen(PORT, () => {
  console.log(`Servidor executando em localhost na porta ${PORT}`);
})