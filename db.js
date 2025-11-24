const mongoose= require('mongoose');

const mongoUrl = 'mongodb://localhost:27017/hotel'

mongoose.connect(mongoUrl,{
    useNewUrlParser: true,
    useUnifiedTopology: true
})

const db = mongoose.connection;

db.on('connected',()=>{
    console.log("connection succefull to MonogoDb")
});
db.on('disconnected',() =>{
    console.log("disconnected succefully to mongoDb")
});

db.on('error',(err) =>{
    console.log("MongoDb connection error")
});

module.exports = db;