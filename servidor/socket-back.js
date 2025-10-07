import "dotenv/config"

import registrarEventosDocumentos from "./registrarEventos/Documentos.js";
import registrarEventosInicio from "./registrarEventos/Inicio.js";
import registrarEventosCadastro from "./registrarEventos/Cadastro.js";
import registrarEventosLogin from "./registrarEventos/login.js";

import io from "./servidor.js";
import autorizarUsuario from "./middlewares/autorizarUsuario.js";

const nspUsuarios = io.of("/usuarios")

nspUsuarios.use(autorizarUsuario);

nspUsuarios.on("connection", (socket) =>{
  registrarEventosInicio(socket, io);
  registrarEventosDocumentos(socket, io);
})

io.of("/").on("connection", (socket) => {
  registrarEventosCadastro(socket, io);
  registrarEventosLogin(socket, io);
});
