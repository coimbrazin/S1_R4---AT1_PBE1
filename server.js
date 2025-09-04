// ATIVIDADE 1

const app=require("express")();
const fs = require('fs/promises');
const PORT = 7777;

app.get('/adicao')