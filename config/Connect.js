const mongoose = require('mongoose')
const dotenv = require('dotenv')
dotenv.config()


const ConnectDb = async function() {
    try{
        await mongoose.connect(process.env.URL).then(() =>{
            console.log("App connect to database")
            // console.log(process.env.PORT)
        })
    }
    catch(error){
        console.log(error)
        process.exit(1)
    }
}
module.exports = ConnectDb

// rohitdhaka143
// Rohit1234db


