// ATIVIDADE 6

const app = require("express")();
const fs = require('fs/promises');
const PORT = 7777;

async function imc(peso, altura) {
  try {
    imc_resultado = (peso / (altura*altura)).toFixed(2)
    if (imc_resultado <= 22) {
      return `Sua classificação é: Baixo peso. IMC: ${imc_resultado}`
    }
    if (imc_resultado >= 22 && imc_resultado <= 26.99) {
      return `Sua classificação é: Peso normal. IMC: ${imc_resultado}`
    }
    if (imc_resultado >= 28 && imc_resultado <= 29.99) {
      return `Sua classificação é: Sobrepeso. IMC: ${imc_resultado}`
    }
    if (imc_resultado >= 30) {
      return `Sua classificação é: Obesidade. IMC: ${imc_resultado}`
    }
  } catch (error) {
    throw new Error(`Parâmetros inválidos! Informe números ${error}.`);
  }
}

app.get('/imc/', async (req, res) => {
  try {
    const { peso, altura } = req.query;
    const resultado = await imc(peso, altura)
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