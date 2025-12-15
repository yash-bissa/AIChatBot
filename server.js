require("dotenv").config();
const app = require("./src/app");
const { createServer } = require("http");
const { Server } = require("socket.io");
const generateResponse = require("./src/services/ai.service");

const httpServer = createServer(app);
const io = new Server(httpServer, { /* options */ });

io.on("connection", (socket) => {
  console.log("hello from socket.io");

  socket.on("disconnect",()=>{
    console.log("dissconnect");
  })

  socket.on("gemini",async (data)=>{
    const response = await generateResponse(data.prompt);
    console.log("AI response : ",response);
    socket.emit("gemini-response",{response})
  })
  
});



httpServer.listen(3000,()=>{
    console.log("Server is running on port 3000");
});