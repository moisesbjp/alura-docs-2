import registrarEventosDocumentos from "./registrarEventos/Documentos.js";
import registrarEventosInicio from "./registrarEventos/Inicio.js";
import registrarEventosCadastro from "./registrarEventos/Cadastro.js";

import io from "./servidor.js";

io.on("connection", (socket) => {
  registrarEventosInicio(socket, io)
  registrarEventosDocumentos(socket,io)
  registrarEventosCadastro(socket, io)
});
