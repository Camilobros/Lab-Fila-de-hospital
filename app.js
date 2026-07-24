const turnos = [
  {
    codigo: "A-014",
    nombre: "Juan Perez",
    tramite: "Autorizacion de medicamentos",
    modulo: "Modulo 1",
    atendido: false
  },
  {
    codigo: "A-015",
    nombre: "Maria Gomez",
    tramite: "Asignacion de citas medicas",
    modulo: "Modulo 2",
    atendido: false
  },
  {
    codigo: "A-016",
    nombre: "Carlos Rodriguez",
    tramite: "Entrega de resultados de laboratorio",
    modulo: "Modulo 3",
    atendido: false
  },
  {
    codigo: "A-017",
    nombre: "Ana Martinez",
    tramite: "Afiliación y novedades",
    modulo: "Modulo 1",
    atendido: false
  },
  {
    codigo: "A-018",
    nombre: "Luis Fernandez",
    tramite: "Radicacion de incapacidades",
    modulo: "Modulo 2",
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

const  vernumero = document.getElementById ('visornumero');
const  vermodulo = document.getElementById('visormodulo');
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

    li.dataset.codigo = turnoActual.codigo;
    li.dataset.modulo = turnoActual.modulo;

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

    let botonCancelar = document.createElement("button");
    botonCancelar.className = "turno__cancelar";
    botonCancelar.textContent = "Cancelar";
    botonCancelar.dataset.accion = "cancelar";

    divDatos.appendChild(pNombre);
    divDatos.appendChild(pTramite);

    li.appendChild(spanCodigo);
    li.appendChild(divDatos);
    li.appendChild(spanEstado);
    li.appendChild(botonCancelar);

    verlistadeespera.appendChild(li);
  }

  actualizarContador();
  aplicarBusqueda();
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


function actualizarContador() {
  const turnosEnEspera = document.querySelectorAll('.turno:not(.turno--atendido)');
  vercontadorfila.textContent = turnosEnEspera.length;
}


btnLlamar.addEventListener('click', llamarSiguiente);


pintarFila();

verlistadeespera.addEventListener('click', function(evento) {
  if (evento.target.dataset.accion === "cancelar") {
    
    let codigoEliminar = evento.target.parentElement.dataset.codigo;
    
    for (let i = 0; i < turnos.length; i++) {
      if (turnos[i].codigo === codigoEliminar) {
        turnos.splice(i, 1); 
        break; 
      }
    }
    
    pintarFila();
  }
});


function aplicarBusqueda() {
  let textoBuscado = verbuscador.value.toLowerCase();
  let turnosVisuales = document.querySelectorAll('.turno');

  for (let i = 0; i < turnosVisuales.length; i++) {
    let contenido = turnosVisuales[i].textContent.toLowerCase();
    
    if (contenido.includes(textoBuscado)) {
      turnosVisuales[i].classList.remove("turno--oculto");
    } else {
      turnosVisuales[i].classList.add("turno--oculto");
    }
  }
}

verbuscador.addEventListener('input', aplicarBusqueda);


