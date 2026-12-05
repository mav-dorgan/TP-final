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

// ========= DATOS DEL COMBATE =============

// Acá se guardará el personaje elegido
let personajeElegido = null;

// Datos de los personajes
const personajes = {
    guerrero: {
        nombre: 'Vind',
        vidaMaxima: 30,
        habilidad: 'Golpe de viento',
        imagenSrc: 'img/juego/personajes/vind-chibi.png',
        imagenAlt: 'ilustración chibi de Vind'
    },

    clerigo: {
        nombre: 'Cala',
        vidaMaxima: 30,
        habilidad: 'Curación divina',
        imagenSrc: 'img/juego/personajes/cala-chibi.png',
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

btnComenzar.disabled = true;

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

//Seccionesde recompensas y final de partida para ocultarlas
const zonaRecompensas = document.querySelector ('#zonaRecompensas');
const resultadoJuego = document.querySelector ('#resultadoJuego');

zonaRecompensas.hidden = true;
resultadoJuego.hidden = true;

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

//botones del combate
const ataqueBasico = document.querySelector('#ataqueBasico');

zonaCombate.hidden = true;

btnComenzar.addEventListener ('click', async function (){

    //busco los datos del personaje elegido
    const datosJugador = personajes[personajeElegido];
    
    // Inicializo la vida del jugador
    vidaActualJugador = datosJugador.vidaMaxima;

    seleccionPersonaje.hidden = true;
    zonaCombate.hidden = false;
    

    //muestro el nombre y la vida inicial del jugador
    nombreJugador.innerHTML = datosJugador.nombre;
    vidaJugador.innerHTML = datosJugador.vidaMaxima;
    imgJugador.src = datosJugador.imagenSrc;
    imgJugador.alt = datosJugador.imagenAlt;

    // Muestro el nivel actual
    nivelNumero.innerHTML = nivelActual;

    // Indico que se está buscando un enemigo
    mensajeCombate.textContent = 'Buscando enemigo...';

    //Pedido a la API
    try {
        // Elijo y cargo un enemigo de la API
        await cargarEnemigo();

    } catch (error) {
        // Muestro un mensaje si falla la consulta
        mensajeCombate.textContent =
            'No se pudo cargar el enemigo. Intentá comenzar nuevamente.';

        console.error('Error al cargar el enemigo:', error);
    }

})

//=========== PEDIDO A LA API ===========

async function cargarEnemigo() {

    ataqueBasico.disabled = true;

    ////Según el nivel cambia la cantidad de vida que tiene el enemigo, entonces determino ese rango
    const vidaPorNivel = {
        1: {minimo: 20, maximo: 30},
        2: {minimo: 40, maximo: 60},
        3: {minimo: 80, maximo: 100},
    };

    //Como la API tiene un sistema de dificultades propios lo utilizo para que las criaturas que se muestren sean pertinentes al nivel en el que estamos (por ejemplo, que no aparezca un dragon con 20 de vida en el nivel uno). Es una regla para mantener la coherencia con el juego y no tanto para la funcionalidad.
    const dificultadPorNivel = {
        1: 0.25,
        2: 0.5,
        3: 1
    };

    // Aplico cada dificultad a cada uno de los niveles (1: 0.25 y asi)
    const dificultad = dificultadPorNivel[nivelActual];

    // Obtengo la lista de todos monstruos de esa dificultad, solo pidiendo la información basica para no sobrecargar la página
    const respuestaLista = await fetch(
        `https://www.dnd5eapi.co/api/2014/monsters?challenge_rating=${dificultad}`
    );

    // Compruebo que la consulta haya funcionado
    if (!respuestaLista.ok) {
        throw new Error('No se pudo obtener la lista de monstruos');
    }

    // Convierto la respuesta a un objeto JavaScript
    const datosLista = await respuestaLista.json();

    // Elijo un monstruo al azar de la lista, determinando un numero al azar entre 1 y la cantidad de monstruos obtenidos
    const indiceAleatorio = Math.floor(
        Math.random() * datosLista.results.length
    );

    const monstruoElegido = datosLista.results[indiceAleatorio];

    // Ahora si, consulto los datos completos de ese monstruo
    const respuestaMonstruo = await fetch(
        `https://www.dnd5eapi.co/api/2014/monsters/${monstruoElegido.index}`
    );

    // Compruebo que la consulta haya funcionado
    if (!respuestaMonstruo.ok) {
        throw new Error('No se pudieron obtener los datos del monstruo');
    }

    // Convierto la respuesta a un objeto JavaScript
    enemigoActual = await respuestaMonstruo.json();

    // Guardo y muestro los datos del enemigo en el HTML
    // Busco el rango de vida correspondiente al nivel actual
    const rangoVida = vidaPorNivel[nivelActual];

    // Genero una cantidad de vida aleatoria dentro del rango
    vidaActualEnemigo = Math.floor(
        Math.random() * (rangoVida.maximo - rangoVida.minimo + 1)
    ) + rangoVida.minimo;

    // Muestro los datos del enemigo en el HTML
    nombreEnemigo.textContent = enemigoActual.name;
    vidaEnemigo.textContent = vidaActualEnemigo;

    // Muestro un mensaje inicial
    mensajeCombate.textContent =
    `¡Te encuentras con un ${enemigoActual.name}!`;

    ataqueBasico.disabled = false;
}

//========= ATAQUES DEL JUGADOR ==========

//ATAQUE BASICO

ataqueBasico.addEventListener('click', function () {
    
    //Tiro un dado de 6 caras
    const resultadoDado = Math.floor (Math.random()*6) + 1;

    //A ese numero aleatorio le sumo el daño base
    const daño = 5 + resultadoDado;

    //Resto el daño a la vida del enemigo
    vidaActualEnemigo -= daño;

    //Evito que la vida del enemigo se vaya por debajo de 0
    if (vidaActualEnemigo < 0) {
        vidaActualEnemigo = 0;
    }

    //Actualizo la vida que se ve en pantalla y muestro el mensaje con la acción
    vidaEnemigo.innerHTML = vidaActualEnemigo;

    mensajeCombate.innerHTML = `Sacaste ${resultadoDado} en el dado. ¡Hiciste ${daño} puntos de daño!`

    //Corroboro que el enemigo no haya sido derrotado
    if (vidaActualEnemigo === 0) {
        zonaRecompensas.hidden = false;
        zonaCombate.hidden = true;
    }
});
    
