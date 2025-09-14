const mongoose = require("mongoose");

const dbConnect = async () => {
  await mongoose.connect(process.env.DB_URL).then((conn)=>{
    console.log(`data connection to ${conn.connection.host}`);
    
  });
  
};

module.exports = dbConnect;
