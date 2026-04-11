import {createServer} from "http"; 
import { Server } from 'socket.io'; 

const httpServer = createServer(); 
const io = new Server (httpServer,{ 
    cors: {               // sans mon cors impossible autorise tous les sites à se connecter, ton frontend (React) est sur un port différent sans CORS → ❌ bloqué

        origin: "*"

    }
});

io.on('connection', (socket) => { // quand l'utilisateur se connecte
    console.log('Un utilisateur viens de se connecter'); // affiche un utilisateur vien de se connecter
    

    socket.on('chat message', (msg) => { // quand l'utilisateur envoie un message
        console.log(msg)
        io.emit('chat message', { // envoe le message à tous les utilisateur connecté dans le chat
            id: socket.id,
            pseudo: msg.pseudo,
            message: msg.message
        });
    }); 

});





const PORT = process.env.PORT || 3000; // port d'écoute du serveur (port 3000 par défaut)
    httpServer.listen(PORT, () => {
    console.log(`server running on port ${PORT}`);
});






    
















