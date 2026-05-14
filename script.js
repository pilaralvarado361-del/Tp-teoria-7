// ======================================================
// TP 7 - Rick and Morty API
// Lenguajes III
// ======================================================

// Obtenemos los elementos del HTML
const btnBuscar = document.getElementById("btnBuscar");
const inputBusqueda = document.getElementById("busqueda");
const resultado = document.getElementById("resultado");


// Evento click del botón
btnBuscar.addEventListener("click", buscarPersonaje);


// ======================================================
// FUNCIÓN PRINCIPAL
// ======================================================

async function buscarPersonaje() {

    // Guardamos lo que escribió el usuario
    const valor = inputBusqueda.value.trim();

    // --------------------------------------------------
    // VALIDACIÓN: campo vacío
    // --------------------------------------------------
    if (valor === "") {

        resultado.innerHTML = `
            <div class="msg-box">
                <div class="msg-icon">⚠️</div>
                <div class="msg-texto">
                    Por favor, ingresá un nombre o un ID
                </div>
            </div>
        `;

        return;
    }

    // --------------------------------------------------
    // Detectar si es número o texto
    // --------------------------------------------------

    let url = "";

    // isNaN = "is Not a Number"
    // Si NO es NaN => entonces ES número
    if (!isNaN(valor)) {

        // Búsqueda por ID
        url = `https://rickandmortyapi.com/api/character/${valor}`;

    } else {

        // Búsqueda por nombre
        url = `https://rickandmortyapi.com/api/character/?name=${valor}`;
    }


    try {

        // --------------------------------------------------
        // FETCH A LA API
        // --------------------------------------------------

        const respuesta = await fetch(url);

        // Si la API devuelve error
        if (!respuesta.ok) {
            throw new Error("Personaje no encontrado");
        }

        // Convertir a JSON
        const data = await respuesta.json();

        // --------------------------------------------------
        // Si es búsqueda por nombre
        // la API devuelve data.results[]
        // --------------------------------------------------

        let personaje;

        if (!isNaN(valor)) {

            personaje = data;

        } else {

            personaje = data.results[0];
        }

        mostrarPersonaje(personaje);

    } catch (error) {

        resultado.innerHTML = `
            <div class="msg-box">
                <div class="msg-icon">❌</div>
                <div class="msg-texto">
                    Personaje no encontrado
                </div>
            </div>
        `;
    }
}



// ======================================================
// MOSTRAR CARD
// ======================================================

function mostrarPersonaje(personaje) {

    // Estado en minúsculas
    const estado = personaje.status.toLowerCase();

    // Clase dinámica
    let claseEstado = "";

    if (estado === "alive") {

        claseEstado = "alive";

    } else if (estado === "dead") {

        claseEstado = "dead";

    } else {

        claseEstado = "unknown";
    }

    // ==================================================
    // CARD DINÁMICA
    // ==================================================

    resultado.innerHTML = `
    
        <div class="col-md-5 d-flex justify-content-center">

            <div class="personaje-card ${claseEstado}">

                <img 
                    src="${personaje.image}" 
                    alt="${personaje.name}"
                    class="card-img-personaje"
                >

                <div class="card-body-rm">

                    <h2 class="card-nombre">
                        ${personaje.name}
                    </h2>

                    <div class="badge-estado badge-${claseEstado}">
                        ${personaje.status}
                    </div>

                    <div class="info-row mt-3">
                        <div class="info-label">
                            Especie
                        </div>

                        <div class="info-value">
                            ${personaje.species}
                        </div>
                    </div>

                    <div class="info-row">
                        <div class="info-label">
                            Última ubicación conocida
                        </div>

                        <div class="info-value">
                            ${personaje.location.name}
                        </div>
                    </div>

                </div>

            </div>

        </div>
    
    `;
}