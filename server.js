// ATIVIDADE 2

const app = require("express")();
const fs = require('fs/promises');
const PORT = 7777;

async function tipoConta(operacao, numUm, numDois) {
  try {
    if (operacao == "soma") {
      return numUm + numDois;
    }
    if (operacao == "subtracao") {
      return numUm - numDois;
    }
    if (operacao == "multiplicacao") {
      return numUm * numDois;
    }
    if (operacao == "divisao" && numDois != 0) {
      return numUm / numDois;
    }
  } catch (error) {
    throw new Error(`Parâmetros inválidos! Informe números ${error}.`);
  }
}

app.get('/calculadora/', async (req, res) => {
  try {
    const { operacao, numUm, numDois } = req.query;
    const resultado = await tipoConta(operacao, Number(numUm), Number(numDois))
    return res.send(`Resultado da soma é: ${resultado}`)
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