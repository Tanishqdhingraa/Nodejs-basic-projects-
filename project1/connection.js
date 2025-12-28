const mongoose = require('mongoose');

mongoose.set("strictQuery" , true);

async function connectmongodb(URL) {
    return mongoose.connect(URL)
    // CONNECTION 
}


module.exports = {
    connectmongodb,
}