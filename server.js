// ATIVIDADE 5

const app = require("express")();
const fs = require('fs/promises');
const PORT = 7777;

async function saudacao(nome, hora) {
  try {
    if (hora >= 6 && hora < 12) {
      return `Bom dia, ${nome}!`
    }
    if (hora >= 12 && hora < 18) {
      return `Boa tarde, ${nome}!`
    }
    if (hora >= 18 && hora < 24) {
      return `Boa noite, ${nome}`
    }
    if (hora >= 0 && hora < 6 ){
      return `Boa madrugada, ${nome}`
    }
  } catch (error) {
    throw new Error(`Parâmetros inválidos! Informe números ${error}.`);
  }
}

app.get('/saudacao/:nome', async (req, res) => {
  try {
    const { nome } = req.params;
    const { hora } = req.query;
    const resultado = await saudacao(nome, hora)
    return res.send(resultado)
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