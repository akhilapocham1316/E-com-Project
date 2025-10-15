var express = require("express");
const cors = require('cors');

var app = express();
app.use(cors());
app.use(express.json());

let mongoose = require("mongoose");
main().catch((err) => console.log(err));

async function main() {
  const connectionUrl =
    "mongodb+srv://AkhilaP:cyg4elnmZYfslmqv@cluster0.mvva0vw.mongodb.net/EcomNewPro?retryWrites=true&w=majority";
  await mongoose.connect(connectionUrl);
}

//port 
const port = 8031

app.listen(port,()=>{
    console.log(`server is running at ${port}`)
})

module.exports = app;