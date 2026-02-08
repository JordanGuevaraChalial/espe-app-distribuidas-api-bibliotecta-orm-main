const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

const { sequelize } = require("./models/database");
const autor  = require("./routes/autor");
const genero = require("./routes/genero");
const libro  = require("./routes/libro");
const auth   = require("./routes/auth");

app.use(express.json());

app.use('/autor',  autor);
app.use('/genero', genero);
app.use('/libro',  libro);
app.use('/auth',   auth);

// Ruta de prueba (buena idea, mantenla)
app.get('/ping', (req, res) => res.json({ ok: true, uptime: process.uptime() }));

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log("Base de datos conectada ✅");

        // ← CAMBIO IMPORTANTE AQUÍ
        const server = app.listen(PORT, '0.0.0.0', () => {
            console.log(`Escuchando en http://0.0.0.0:${PORT}`);
            console.log(`  → Desde tu PC:       http://localhost:${PORT} o http://127.0.0.1:${PORT}`);
            console.log(`  → Desde celular/red: http://192.168.0.241:${PORT}`);
        });

        // Graceful shutdown (opcional pero buena práctica)
        process.on('SIGTERM', () => {
            console.log('SIGTERM recibido. Cerrando servidor...');
            server.close(() => {
                console.log('Servidor cerrado correctamente');
                process.exit(0);
            });
        });

    } catch (error) {
        console.error("No se pudo iniciar la aplicación:");
        console.error(error);
        process.exit(1);
    }
}

startServer();

// Handlers de errores (buenos)
process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
    process.exit(1);
});

// Mantener vivo en Windows (útil mientras depuras)
setInterval(() => {
    console.log("Servidor sigue vivo... ⏰ " + new Date().toLocaleTimeString());
}, 60_000);