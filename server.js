// ATIVIDADE 1

const app = require("express")();
const fs = require('fs/promises');
const PORT = 7777;

async function adicao(numUm, numDois) {
  try {
    return numUm + numDois;
  } catch (error) {
    throw new Error(`Parâmetros inválidos! Informe números ${error}.`);
  }
}

async function subtracao(numUm, numDois) {
  try {
    return numUm - numDois;
  } catch (error) {
    throw new Error(`Parâmetros inválidos! Informe números ${error}.`);
  }
}

async function multiplicacao(numUm, numDois) {
  try {
    return numUm * numDois;
  } catch (error) {
    throw new Error(`Parâmetros inválidos! Informe números ${error}.`);
  }
}

async function divisao(numUm, numDois) {
  try {
    if (numDois != 0) {
      return numUm / numDois;
    }
  } catch (error) {
    throw new Error(`Parâmetros inválidos! Informe números ${error}.`);
  }
}

app.get('/adicao/:numUm/:numDois', async (req, res) => {
  try {
    const { numUm, numDois } = req.params;
    const resultado = await adicao(Number(numUm), Number(numDois))
    return res.send(`Resultado da soma é: ${resultado}`)
  } catch {
    res.status(500)({ erro: error.message });
  }
})

app.get('/subtracao/:numUm/:numDois', async (req, res) => {
  try {
    const { numUm, numDois } = req.params;
    const resultado = await subtracao(Number(numUm), Number(numDois))
    return res.send(`Resultado da soma é: ${resultado}`)
  } catch {
    res.status(500)({ erro: error.message });
  }
})

app.get('/multiplicacao/:numUm/:numDois', async (req, res) => {
  try {
    const { numUm, numDois } = req.params;
    const resultado = await multiplicacao(Number(numUm), Number(numDois))
    return res.send(`Resultado da soma é: ${resultado}`)
  } catch {
    res.status(500)({ erro: error.message });
  }
})

app.get('/divisao/:numUm/:numDois', async (req, res) => {
 try {
    const { numUm, numDois } = req.params;
    const resultado = await divisao(Number(numUm), Number(numDois))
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