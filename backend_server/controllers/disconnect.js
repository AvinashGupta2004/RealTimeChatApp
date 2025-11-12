
function disconnectController(clientSocket, clientMap){
    const userName = clientMap.get(clientSocket.id).clientName;
        clientMap.delete(clientSocket.id);
        console.log(`User got disconnected : ${userName} : ${clientSocket.id}`);
}

export default disconnectController;