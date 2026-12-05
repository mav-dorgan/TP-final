//======= BOTON PARA IR A SECCIÓN PERSONAJES =======
//cada una de las secciones que se esconden y aparecen se capturan con su respectivo botón

const btnSeleccionPj = document.querySelector ('#btnSeleccionPj');
const presentacion = document.querySelector ('#presentacionJuego');
const seleccionPersonaje = document.querySelector ('#seleccionPersonaje');

seleccionPersonaje.hidden = true;

btnSeleccionPj.addEventListener ('click', function (){
    presentacion.hidden = true;
    seleccionPersonaje.hidden = false;
})

btnComenzar.disabled = true;

// ========= DATOS DEL COMBATE =============


// Acá se guardará el personaje elegido
let personajeElegido = null;

// Datos de los personajes
const personajes = {
    guerrero: {
        nombre: 'Vind',
        vidaMaxima: 30,
        habilidad: 'Golpe de viento',
        imagen: 'img/juego/personajes/vind-chibi.png',
        imagenAlt: 'ilustración chibi de Vind'
    },

    clerigo: {
        nombre: 'Cala',
        vidaMaxima: 30,
        habilidad: 'Curación divina',
        imagen: 'img/juego/personajes/cala-chibi.png',
        imagenAlt: 'ilustración chibi de Cala'
    },

    mago: {
        nombre: 'Itsuri',
        vidaMaxima: 30,
        habilidad: 'Escudo mágico',
        imagenSrc: 'img/juego/personajes/itsuri-chibi.png',
        imagenAlt: 'ilustración chibi de Itsuri'
    }
};

// ======== ESTADO DEL COMBATE ========

// Nivel en el que se encuentra el jugador
let nivelActual = 1;

// Vida actual del jugador
let vidaActualJugador = 0;

// Vida actual del enemigo
let vidaActualEnemigo = 0;

// Datos del enemigo seleccionado
let enemigoActual = null;

// ========= SELECCIÓN DE PERSONAJE ============

//capturo las tarjetas y el boton de comenzar del DOM
const tarjetasPersonajes = document.querySelectorAll('.personaje-card');
const btnComenzar = document.querySelector('#comenzarJuego');

// Recorro todas las tarjetas
for (let tarjeta of tarjetasPersonajes) {

    // Al hacer click en una tarjeta
    tarjeta.addEventListener('click', function() {

        // Recorro nuevamente todas las tarjetas
        for (let otraTarjeta of tarjetasPersonajes) {

            // Quito las clases anteriores
            otraTarjeta.classList.remove('seleccionado');
            otraTarjeta.classList.remove('atenuado');

            // Actualizo el estado de accesibilidad
            otraTarjeta.setAttribute('aria-pressed', 'false');

            // Si no es la tarjeta seleccionada, la hago más opaca
            if (otraTarjeta !== tarjeta) {
                otraTarjeta.classList.add('atenuado');
            }

        }

        // Marco la tarjeta elegida
        tarjeta.classList.add('seleccionado');
        tarjeta.setAttribute('aria-pressed', 'true');
        // Guardo el tipo de personaje elegido
        personajeElegido = tarjeta.dataset.personaje;

        // Habilito el botón de continuar
        btnComenzar.disabled = false;

    });
};

// ======== BOTON COMENZAR COMBATE ========

//datos generales
const zonaCombate = document.querySelector ('#zonaCombate');
const nivelNumero = document.querySelector('#nivelNumero');
const mensajeCombate = document.querySelector('#mensajeCombate');

//panel del jugador
const nombreJugador = document.querySelector ('#nombreJugador');
const vidaJugador = document.querySelector ('#vidaJugador');
const imgJugador = document.querySelector ('#imagenJugador');

//panel del enemigo
const nombreEnemigo = document.querySelector('#nombreEnemigo');
const vidaEnemigo = document.querySelector('#vidaEnemigo');

zonaCombate.hidden = true;

btnComenzar.addEventListener ('click', function (){

    //busco los datos del personaje elegido
    const datosJugador = personajes[personajeElegido];

    seleccionPersonaje.hidden = true;
    zonaCombate.hidden = false;

    //muestro el nombre y la vida inicial del jugador
    nombreJugador.innerHTML = datosJugador.nombre;
    vidaJugador.innerHTML = datosJugador.vidaMaxima;
    imgJugador.src = datosJugador.imagenSrc;
    imgJugador.alt = datosJugador.imagenAlt;
})