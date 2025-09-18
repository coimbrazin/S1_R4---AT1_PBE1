// ATIVIDADE 3

const app=require("express")();
const fs = require('fs/promises');
const PORT = 7777;

async function operacao(tipo, numUm, numDois) {
  try {
    switch (tipo) {
      case "soma":
        return numUm + numDois;
      case "subtracao":
        return numUm - numDois;
      case "multiplicacao":
        return numUm * numDois;
      case "divisao":
        if (numDois != 0){
          return numUm / numDois;
        }
        break;
    }
  } catch (error) {
    throw new Error(`Parâmetros inválidos! Informe números ${error}.`);
  }
}

app.get('/operacao/:tipo', async (req, res) => {
  try {
    const { tipo } = req.params;
    const { numUm, numDois } = req.query;
    const resultado = await operacao(tipo, Number(numUm), Number(numDois))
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