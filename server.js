const net = require("net");

let clients = [];

const server = net.createServer((socket) => {
    clients.push(socket);

    socket.on("data", (data) => {
        const msg = data.toString();

        clients.forEach(c => {
            if (c !== socket) {
                c.write(msg);
            }
        });
    });

    socket.on("end", () => {
        clients = clients.filter(c => c !== socket);
    });
});

server.listen(5000, () => {
    console.log("Server running on port 5000");
});