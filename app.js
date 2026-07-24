const turnos = [
  {
    codigo: "A-014",
    nombre: "Juan Pérez",
    tramite: "Autorización de medicamentos",
    modulo: "Módulo 1",
    atendido: false
  },
  {
    codigo: "A-015",
    nombre: "María Gómez",
    tramite: "Asignación de citas médicas",
    modulo: "Módulo 2",
    atendido: false
  },
  {
    codigo: "A-016",
    nombre: "Carlos Rodríguez",
    tramite: "Entrega de resultados de laboratorio",
    modulo: "Módulo 3",
    atendido: false
  },
  {
    codigo: "A-017",
    nombre: "Ana Martínez",
    tramite: "Afiliación y novedades",
    modulo: "Módulo 1",
    atendido: false
  },
  {
    codigo: "A-018",
    nombre: "Luis Fernández",
    tramite: "Radicación de incapacidades",
    modulo: "Módulo 2",
    atendido: false
  },
  {
    codigo: "A-019",
    nombre: "Laura Torres",
    tramite: "Copagos y cuotas moderadoras",
    modulo: "Caja",
    atendido: false
  }
];

const vernumero = document.getElementById('visornumero');
const vermodulo = document.getElementById('visorModulo');
const verbuscador = document.getElementById('buscador');
const vercontadorfila = document.getElementById('contadorFila');
const verlistadeespera = document.getElementById('listaEspera');
const verfilavacia = document.getElementById('mensajeVacio');
const verbotonllamar = document.getElementById('btnLlamar');

function pintarFila() {
  verlistadeespera.innerHTML = '';

  for (let i = 0; i < turnos.length; i++) {
    let turnoActual = turnos[i]; 

    let li = document.createElement("li");
    li.className = "turno";

    let spanCodigo = document.createElement("span");
    spanCodigo.className = "turno__codigo";
    spanCodigo.textContent = turnoActual.codigo;

    let divDatos = document.createElement("div");
    divDatos.className = "turno__datos";

    let pNombre = document.createElement("p");
    pNombre.className = "turno__nombre";
    pNombre.textContent = turnoActual.nombre;

    let pTramite = document.createElement("p");
    pTramite.className = "turno__tramite";
    pTramite.textContent = `${turnoActual.tramite} - ${turnoActual.modulo}`;

    let spanEstado = document.createElement("span");
    spanEstado.className = "turno__estado";

    if (turnoActual.atendido === true) {
      li.classList.add("turno--atendido");
      spanEstado.textContent = "Atendido";
    } else {
      spanEstado.textContent = "En espera";
    }

    divDatos.appendChild(pNombre);
    divDatos.appendChild(pTramite);

    li.appendChild(spanCodigo);
    li.appendChild(divDatos);
    li.appendChild(spanEstado);

    verlistadeespera.appendChild(li);
  }
}

function llamarSiguiente() {
  let turnoEncontrado = false;

  for (let i = 0; i < turnos.length; i++) {
    if (turnos[i].atendido === false) {
      turnos[i].atendido = true;
      
      vernumero.textContent = turnos[i].codigo;
      vermodulo.textContent = turnos[i].modulo;
      
      turnoEncontrado = true; 
      
      break; 
    }
  }

  pintarFila();
}

verbotonllamar.addEventListener('click', llamarSiguiente);

pintarFila();