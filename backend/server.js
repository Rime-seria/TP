require("dotenv").config();

const app = require("./src/app");
const prisma = require("./prisma/client");


const PORT = process.env.PORT || 3000;

const startServer = async()=>{
    try{
        await prisma.$connect();
        console.log("Database connected successfully");
        app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
    }catch(error){
        console.error("Databes connection failed");
        console.error(error);
        process.exit(1);
    }
    
}
startServer();