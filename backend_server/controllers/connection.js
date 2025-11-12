import disconnectController from "./disconnect.js";
import sendMessageController from "./send_message.js";


async function connectionController(clientSocket, clientMap){
    const userName = await clientSocket.handshake.auth.name;
    clientMap.set(clientSocket.id,{
        clientName: userName,
    });
    console.log(`A new user got connected ${userName} : ${clientSocket.id}\n`);

    clientSocket.on("send_message", (message)=> {
        sendMessageController(clientSocket, message);
    })

    clientSocket.on("disconnect", ()=>{
        disconnectController(clientSocket, clientMap);
    })
}

export default connectionController;