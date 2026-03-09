const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let usuarios = [];

// Middleware Authorization
app.use((req, res, next) => {

    const auth = req.headers.authorization;

    if (auth !== "fha5HpDXSXSjKU0QCbdXiz1a") {
        return res.status(401).json({
            mensaje: "No autorizado"
        });
    }

    next();
});

// Middleware para métodos que no sean GET
app.use((req, res, next) => {

    if (req.method !== "GET") {

        const token = req.headers.token;

        if (token !== "HIZe4D32twWOUP9h0I1IVTlr") {
            return res.status(403).json({
                mensaje: "Token inválido"
            });
        }

    }

    next();
});

// Ruta de prueba
app.get("/", (req, res) => {
    res.send("API de usuarios funcionando");
});

// GET usuarios
app.get("/usuarios", (req, res) => {
    res.json(usuarios);
});

// POST usuario
app.post("/usuarios", (req, res) => {
    const usuario = req.body;
    usuarios.push(usuario);

    res.json({
        mensaje: "Usuario creado",
        usuario: usuario
    });
});

// PUT usuario
app.put("/usuarios/:id", (req, res) => {
    const id = req.params.id;
    const datos = req.body;

    const usuario = usuarios.find(u => u.id == id);

    if (!usuario) {
        return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    usuario.nombre = datos.nombre;
    usuario.edad = datos.edad;

    res.json({
        mensaje: "Usuario actualizado",
        usuario: usuario
    });
});

// DELETE usuario
app.delete("/usuarios/:id", (req, res) => {

    const id = req.params.id;

    usuarios = usuarios.filter(u => u.id != id);

    res.json({
        mensaje: "Usuario eliminado"
    });

});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});