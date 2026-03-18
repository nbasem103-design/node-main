const express = require('express')
const app = express()
const port = 200
const mongoose = require('mongoose');

app.get('/', (req, res) => {
  res.sendFile("./view/home.html", { root: __dirname })
})



mongoose
.connect('mongodb://127.0.0.1:27017/test')
.then(async function name() { 
  app.listen(port, () => {
    console.log(`http://localhost:${port}/ `)
  })
})
.catch(async function name(error) {console.log(error)});
