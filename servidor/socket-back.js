import "dotenv/config"

import registrarEventosDocumentos from "./registrarEventos/Documentos.js";
import registrarEventosInicio from "./registrarEventos/Inicio.js";
import registrarEventosCadastro from "./registrarEventos/Cadastro.js";
import registrarEventosLogin from "./registrarEventos/login.js";

import io from "./servidor.js";

io.on("connection", (socket) => {
  registrarEventosCadastro(socket, io)
  registrarEventosLogin(socket, io)
  registrarEventosInicio(socket, io)
  registrarEventosDocumentos(socket,io)
});
