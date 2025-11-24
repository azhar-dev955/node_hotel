const express = require('express')
const app = express();
const db = require('./db');

const bodyParser = require('body-parser');
app.use(bodyParser.json());


const person = require('./models/Person');
const MenuItem = require('./models/menu');

app.get('/', (req, res) => {
  res.send('Wellcome to our Hotel..!');
})





 //import person route
const personRoutes = require('./Routes/personRoute');
app.use('/',personRoutes);

//import menu route
const menuRoutes = require('./Routes/menuRoutes');
app.use('/',menuRoutes);

app.listen(3000,()=>{
  console.log("listening on port 3000");
})