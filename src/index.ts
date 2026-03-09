import express, { Request, Response, NextFunction } from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

/* =========================
   MODELO DE USUARIO
========================= */

interface Usuario {
  email: string
  contraseña: string
  nombre: string
  fechaNacimiento: string
}

let usuarios: Usuario[] = []

/* =========================
   MIDDLEWARE AUTHORIZATION
========================= */

app.use((req: Request, res: Response, next: NextFunction) => {

  const auth = req.headers.authorization

  if (auth !== "fha5HpDXSXSjKU0QCbdXiz1a") {
    return res.status(401).json({
      mensaje: "No autorizado"
    })
  }

  next()

})

/* =========================
   MIDDLEWARE TOKEN
========================= */

app.use((req: Request, res: Response, next: NextFunction) => {

  if (req.method !== "GET") {

    const token = req.headers.token

    if (token !== "HIZe4D32twWOUP9h0I1IVTlr") {
      return res.status(403).json({
        mensaje: "Token inválido"
      })
    }

  }

  next()

})

/* =========================
   RUTA DE PRUEBA
========================= */

app.get("/", (req: Request, res: Response) => {
  res.send("API de usuarios funcionando con TypeScript")
})

/* =========================
   GET USUARIOS
========================= */

app.get("/usuarios", (req: Request, res: Response) => {

  res.json(usuarios)

})

/* =========================
   POST CREAR USUARIO
========================= */

app.post("/usuarios", (req: Request, res: Response) => {

  const usuario: Usuario = req.body

  usuarios.push(usuario)

  res.json({
    mensaje: "Usuario creado",
    usuario
  })

})

/* =========================
   PUT ACTUALIZAR USUARIO
========================= */

app.put("/usuarios/:email", (req: Request, res: Response) => {

  const email = req.params.email
  const datos: Usuario = req.body

  const usuario = usuarios.find(u => u.email === email)

  if (!usuario) {
    return res.status(404).json({
      mensaje: "Usuario no encontrado"
    })
  }

  usuario.nombre = datos.nombre
  usuario.contraseña = datos.contraseña
  usuario.fechaNacimiento = datos.fechaNacimiento

  res.json({
    mensaje: "Usuario actualizado",
    usuario
  })

})

/* =========================
   DELETE USUARIO
========================= */

app.delete("/usuarios/:email", (req: Request, res: Response) => {

  const email = req.params.email

  usuarios = usuarios.filter(u => u.email !== email)

  res.json({
    mensaje: "Usuario eliminado"
  })

})

/* =========================
   SERVIDOR
========================= */

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
})