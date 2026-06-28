const path = require('path');
const express = require('express');
const app = require('./backend/app');
const connectDatabase = require('./backend/config/database');
const PORT = process.env.PORT || 4000;

connectDatabase();

// deployment
__dirname = path.resolve();
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '/frontend/build')))

    app.get('*', (req, res) => {
        res.sendFile(path.resolve(__dirname, 'frontend', 'build', 'index.html'))
    });
} else {
    app.get('/', (req, res) => {
        res.send('Server is Running! 🚀');
    });
}

const server = app.listen(PORT, () => {
    console.log(`Server Running on http://localhost:${PORT}`);
});


// ============= socket.io ==============

const socketAuth = require("./backend/middlewares/socketAuth");

const io = require("socket.io")(server, {
    cors: {
        origin: "http://localhost:3000",
        credentials: true
    }
});

io.use(socketAuth);

const activeUsers = new Map(); // userId -> Set of socketIds

const getOnlineUsersList = () => {
    return Array.from(activeUsers.keys()).map(userId => ({ userId }));
};

io.on("connection", (socket) => {
    const userId = socket.user._id.toString();
    console.log(`🚀 Authenticated user connected: ${socket.user.username}`);

    if (!activeUsers.has(userId)) {
        activeUsers.set(userId, new Set());
    }
    activeUsers.get(userId).add(socket.id);
    socket.join(userId);

    // Emit online users to all clients
    io.emit("getUsers", getOnlineUsersList());

    // Client requests registration (stubbed for compatibility)
    socket.on("addUser", () => {
        io.emit("getUsers", getOnlineUsersList());
    });

    // get and send message
    socket.on("sendMessage", ({ senderId, receiverId, content }) => {
        io.to(receiverId).emit("getMessage", {
            senderId,
            content,
        });
    });

    // typing states
    socket.on("typing", ({ senderId, receiverId }) => {
        io.to(receiverId).emit("typing", senderId);
    });

    socket.on("typing stop", ({ senderId, receiverId }) => {
        io.to(receiverId).emit("typing stop", senderId);
    });

    // user disconnected
    socket.on("disconnect", () => {
        console.log(`⚠️ User disconnected: ${socket.user.username}`);
        if (activeUsers.has(userId)) {
            activeUsers.get(userId).delete(socket.id);
            if (activeUsers.get(userId).size === 0) {
                activeUsers.delete(userId);
            }
        }
        io.emit("getUsers", getOnlineUsersList());
    });
});
// Trigger nodemon reload to pick up local file upload changes