// Lista donde se guardarán los nombres de los amigos
let amigos = [];

function agregarAmigo() {
  const input = document.getElementById("amigo");  // Capturamos el input
  const nombre = input.value.trim();              // Quitamos espacios en blanco

  if (nombre === "") {
    alert("Por favor, escribe un nombre válido");
    return; // Evita que se ejecute lo demás si está vacío
  }

  amigos.push(nombre);   // Guardamos el nombre en el array
  input.value = "";      // Limpiamos el campo de texto
  mostrarLista();        // Mostramos la lista actualizada en pantalla
}

// Muestra todos los amigos que se han agregado
function mostrarLista() {
  const contenedor = document.getElementById("listaAmigos");
  contenedor.innerHTML = ""; // Limpiamos la lista antes de actualizar

  amigos.forEach((amigo) => {
    const li = document.createElement("li");
    li.textContent = amigo;
    contenedor.appendChild(li);
  });
}


// - Genera asignaciones aleatorias
function asignarAmigosSecretos(lista) {
  let disponibles = [...lista]; // Copiamos la lista original
  let resultado = {};            // Aquí guardaremos las asignaciones

  for (let i = 0; i < lista.length; i++) {
    let persona = lista[i];
    let amigo;

    // Se repite hasta que el "amigo" no sea la misma persona
    do {
      let indice = Math.floor(Math.random() * disponibles.length);
      amigo = disponibles[indice];
    } while (amigo === persona && disponibles.length > 1);

    resultado[persona] = amigo; // Guardamos la asignación
    // Eliminamos al amigo ya asignado para evitar que se repita
    disponibles = disponibles.filter((nombre) => nombre !== amigo);
  }

  return resultado;
}

// Muestra el resultado
function sortearAmigo() {
  if (amigos.length < 2) {
    alert("Debes añadir al menos 2 amigos para sortear");
    return;
  }

  let asignaciones = asignarAmigosSecretos(amigos);
  let contenedor = document.getElementById("resultado");
  contenedor.innerHTML = ""; // Limpiamos resultados previos

  for (let persona in asignaciones) {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${persona}</strong> → ${asignaciones[persona]}`;
    contenedor.appendChild(li);
  }
}
