// ATIVIDADE 1

const app=require("express")();
const fs = require('fs/promises');
const PORT = 7777;



app.get('/adicao/:numUm/:numDois', async (req, res) => {
  try {
    const { numUm, numDois } = req.params;
    const n1 = Number(numUm);
    const n2 = Number(numDois);
    
    if (isNaN(n1) || isNaN(n2)) {
      return res.status(400).send("Parâmetros inválidos! Informe números.");
    }

    const resultado = n1 + n2;

    res.send(`Resultado da soma é: ${resultado}`)
  } catch{
    res.status(500).json({erro: error.message});
  }

})

app.get('/subtracao/:numUm/:numDois', async (req, res) => {

})

app.get('/multiplicacao/:numUm/:numDois', async (req, res) => {

})

app.get('/divisao/:numUm/:numDois', async (req, res) => {

})