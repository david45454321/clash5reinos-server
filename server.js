const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

let salas = {}; // { codigo: [jugadores] }

io.on("connection", (socket) => {
    console.log("Jugador conectado:", socket.id);

    // Crear sala
    socket.on("crearSala", () => {
        const codigo = Math.random().toString(36).substr(2, 5).toUpperCase();
        salas[codigo] = [socket.id];
        socket.join(codigo);
        socket.emit("salaCreada", codigo);
        console.log(`Sala creada: ${codigo}`);
    });

    // Unirse a sala
    socket.on("unirseSala", (codigo) => {
        if (salas[codigo] && salas[codigo].length < 2) {
            salas[codigo].push(socket.id);
            socket.join(codigo);
            socket.emit("unidoSala", codigo);
            io.to(codigo).emit("jugadoresListos", salas[codigo]);
            console.log(`Jugador ${socket.id} se unió a ${codigo}`);
        } else {
            socket.emit("errorSala", "Sala no encontrada o llena");
        }
    });

    // Desconexión
    socket.on("disconnect", () => {
        console.log("Jugador desconectado:", socket.id);
        for (const codigo in salas) {
            salas[codigo] = salas[codigo].filter(id => id !== socket.id);
            if (salas[codigo].length === 0) {
                delete salas[codigo];
            }
        }
    });
});

server.listen(3000, () => {
    console.log("Servidor Clash5Reinos escuchando en puerto 3000");
});
