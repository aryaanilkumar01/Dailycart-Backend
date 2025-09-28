const mongoose = require('mongoose')

const connectionString = process.env.DB_CONNECTION
mongoose.connect(connectionString).then(
    (res)=>{
        console.log("Daily Cart Server Connected Successfully with MongoDB Atlas");
        
    }
).catch((err)=>{
    console.log(err);
    
})