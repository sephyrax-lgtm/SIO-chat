import {createServer} from "http";
import { Server } from 'socket.io';

const httpServer = createServer();
const io = new Server (httpServer,{
    cors: {
        origin: "*"

    }
});

io.on('connection', (socket) => {
    console.log('Un utilisateur viens de se connecter');
    

    socket.on('chat message', (msg) => {
        console.log(msg)
        io.emit('chat message', {
            id: socket.id,
            pseudo: msg.pseudo,
            message: msg.message
        });
    }); 

});





const PORT = process.env.PORT || 3000;
    httpServer.listen(PORT, () => {
    console.log(`server running on port ${PORT}`);
});






    
















