
function sendMessageController(clientSocket, message) {

    clientSocket.broadcast.emit("new_message",message);
    console.log(`Message sent: ${message}`);
}

export default sendMessageController;