/*========================
        DATOS GENERALES
==========================*/

// ========= DATOS DEL COMBATE =============
//Datos que podrían ser facilmente modificados en el futuro, agregando o cambiando personajes o mejoras/objetos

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

// Mejoras permanentes y objetos consumibles
const recompensas = [
    {
        id: 'vida',
        nombre: 'Mejora de vida',
        descripcion: 'Aumenta tu vida máxima 10 puntos',
        tipo: 'permanente',
        imagenSrc: 'img/juego/recompensas/mejora-vida.png',
        imagenAlt: 'Ilustración de un escudo',
    },
    {
        id: 'daño',
        nombre: 'Mejora de daño',
        descripcion: 'Aumenta en 1 punto el daño base de tus ataques',
        tipo: 'permanente',
        imagenSrc: 'img/juego/recompensas/mejora-daño.png',
        imagenAlt: 'Ilustración de una espada',
    },
    {
        id: 'habilidad',
        nombre: 'Mejora de habilidad',
        descripcion: '',
        tipo: 'permanente',
        imagenSrc: 'img/juego/recompensas/mejora-habilidad.png',
        imagenAlt: 'Ilustración de un libro mágico',
    },
    {
        id: 'pocionVida',
        nombre: 'pocion de vida',
        descripcion: 'Restaura toda tu vida al usarla, se consume con el uso',
        tipo: 'consumible',
        imagenSrc: 'img/juego/recompensas/pocion-vida.png',
        imagenAlt: 'Ilustración de una poción roja',
    },
    {
        id: 'pocionInvisibilidad',
        nombre: 'pocion de invisibilidad',
        descripcion: 'Evita el próximo ataque del enemigo, se consume con el uso',
        tipo: 'consumible',
        imagenSrc: 'img/juego/recompensas/pocion-invi.png',
        imagenAlt: 'Ilustración de una poción celeste',
    },
    {
        id: 'pocionFuerza',
        nombre: 'pocion de fuerza',
        descripcion: 'Tu próximo ataque hace 8 + 2d6 de daño, se consume con el uso',
        tipo: 'consumible',
        imagenSrc: 'img/juego/recompensas/pocion-fuerza.png',
        imagenAlt: 'Ilustración de una pocion naranja',
    },
]

// ======== ESTADO DEL COMBATE ========

// Nivel en el que se encuentra el jugador
let nivelActual = 1;

// Vida actual y maxima del jugador
let vidaActualJugador = 0;
let vidaMaximaJugador = 0;

// Vida actual del enemigo
let vidaActualEnemigo = 0;

// Datos del enemigo seleccionado
let enemigoActual = null;

//Habilidades especiales de cada personaje
// Efecto de Vind: el enemigo recibe un dado extra en su próximo ataque
let dadoExtraEnemigo = false;

// Efecto de Itsuri: reduce a la mitad el próximo daño recibido
let escudoActivo = false;

// Turnos que faltan para volver a usar la habilidad de Itsuri
let escudoRecarga = 0;

//Recompensas: mejoras permanentes
let mejoraVida = 0;
let mejoraDaño = 0;
let mejoraHabilidad = 0;

//inventario de objetos consumibles
let inventario = [];

let recompensasElegidas = [];

//Efectos de pociones (objetos consumibles)
let pocionFuerzaActiva = false;
let pocionInvisibilidadActiva = false;

//Lleva la vista hacia el principio de la página cada vez que cambia la sección visible
function irAlInicio() {
    window.scrollTo({ top: 0 });
}

/*=========================== 
      SECCION PERSONAJES
==============================*/

//======= BOTON PARA IR A SECCIÓN PERSONAJES =======
//cada una de las secciones que se esconden y aparecen se capturan con su respectivo botón

const btnSeleccionPj = document.querySelector ('#btnSeleccionPj');
const presentacion = document.querySelector ('#presentacionJuego');
const seleccionPersonaje = document.querySelector ('#seleccionPersonaje');

seleccionPersonaje.hidden = true;

btnSeleccionPj.addEventListener ('click', function (){
    presentacion.hidden = true;
    seleccionPersonaje.hidden = false;
    irAlInicio ();
})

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
const imgEnemigo = document.querySelector("#imagenEnemigo");

// Texto que ocupa el lugar de los datos del enemigo mientras se cargan
const textoEstadoEnemigo = document.createElement('p');
textoEstadoEnemigo.setAttribute('role', 'status');
textoEstadoEnemigo.hidden = true;
imgEnemigo.insertAdjacentElement('afterend', textoEstadoEnemigo);

// Línea "Vida: ..." del enemigo (el <p> que contiene al <span>)
const lineaVidaEnemigo = vidaEnemigo.parentElement;

// Oculto nombre, imagen y vida del enemigo anterior y aviso que se está cargando uno nuevo
function mostrarCargandoEnemigo() {
    quitarEfectos();
    imgEnemigo.onload = null;
    imgEnemigo.onerror = null;
    imgEnemigo.removeAttribute('src');
    imgEnemigo.alt = '';

    nombreEnemigo.hidden = true;
    imgEnemigo.hidden = true;
    lineaVidaEnemigo.hidden = true;

    textoEstadoEnemigo.textContent = 'Cargando enemigo...';
    textoEstadoEnemigo.hidden = false;
}

// Muestro el nombre y la vida del enemigo nuevo (su imagen puede seguir cargándose)
function mostrarDatosEnemigo() {
    nombreEnemigo.hidden = false;
    lineaVidaEnemigo.hidden = false;
}

// Muestro la imagen y saco el aviso
function ocultarCargandoImagen() {
    textoEstadoEnemigo.hidden = true;
    imgEnemigo.hidden = false;
}

// Efectos sobre las imágenes del combate (daño y curación)
function animarEfecto(imagen, clase) {
    // Si todavía tenía alguna clase de efecto, la saco y fuerzo al navegador a
    // recalcular el estilo para que la animación pueda reiniciarse
    imagen.classList.remove('recibe-dano', 'recibe-curacion');
    void imagen.offsetWidth;

    imagen.classList.add(clase);
}

// Sacudida con destello rojo: se usa en la imagen que recibe un golpe
function animarDaño(imagen) {
    animarEfecto(imagen, 'recibe-dano');
}

// Destello aguamarina: se usa en la imagen del jugador cuando se cura
function animarCuracion(imagen) {
    animarEfecto(imagen, 'recibe-curacion');
}

// Saco los efectos que hayan quedado pendientes en ambas imágenes. Si la sección se oculta
// en medio de una animación (por ejemplo, con el golpe final), el navegador no la termina
// y la clase queda puesta: al volver a mostrar la imagen, el efecto se reproduciría de golpe.
function quitarEfectos() {
    imgEnemigo.classList.remove('recibe-dano', 'recibe-curacion');
    imgJugador.classList.remove('recibe-dano', 'recibe-curacion');
}

// Cuando la animación termina saco la clase, así se puede repetir
[imgEnemigo, imgJugador].forEach(function (imagen) {
    imagen.addEventListener('animationend', function () {
        imagen.classList.remove('recibe-dano', 'recibe-curacion');
    });
});

//botones del combate
const ataqueBasico = document.querySelector('#ataqueBasico');
const habilidadEspecial = document.querySelector('#habilidadEspecial');
const botonesInventario = document.querySelector ('#objetosDisponibles')

zonaCombate.hidden = true;

btnComenzar.addEventListener ('click', async function (){

    //busco los datos del personaje elegido
    const datosJugador = personajes[personajeElegido];
    vidaMaximaJugador = datosJugador.vidaMaxima + mejoraVida;

    habilidadEspecial.innerHTML = datosJugador.habilidad;
    habilidadEspecial.disabled = false;
    
    // Inicializo la vida del jugador
    vidaActualJugador = vidaMaximaJugador;

    seleccionPersonaje.hidden = true;
    zonaCombate.hidden = false;
    
    irAlInicio ();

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
        textoEstadoEnemigo.textContent = 'No se pudo cargar el enemigo.';
    }

})

/*=========================== 
        PEDIDO A LA API
==============================*/

async function cargarEnemigo() {

    // Saco los datos del enemigo anterior hasta que lleguen los del nuevo
    mostrarCargandoEnemigo();

    ataqueBasico.disabled = true;
    ataqueBasico.disabled = true;
    habilidadEspecial.disabled = true;

    ////Según el nivel cambia la cantidad de vida que tiene el enemigo, entonces determino ese rango
    const vidaPorNivel = {
        1: {minimo: 20, maximo: 30},
        2: {minimo: 30, maximo: 50},
        3: {minimo: 60, maximo: 80},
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

    // Muestro la imagen del enemigo si la API la proporciona
    if (enemigoActual.image) {
        // Los controladores se definen antes de asignar el src para no perder el evento
        textoEstadoEnemigo.textContent = 'Cargando imagen...';
        imgEnemigo.onload = ocultarCargandoImagen;

        imgEnemigo.onerror = function () {
            imgEnemigo.hidden = true;
            textoEstadoEnemigo.textContent = 'No se pudo cargar la imagen.';
        };

        imgEnemigo.src = `https://www.dnd5eapi.co${enemigoActual.image}`;
        imgEnemigo.alt = `Imagen de ${enemigoActual.name}`;
    } else {
        // Si no hay imagen, evito que quede una imagen rota
        imgEnemigo.removeAttribute("src");
        imgEnemigo.alt = `No hay imagen disponible para ${enemigoActual.name}`;
        ocultarCargandoImagen();
    }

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
    mostrarDatosEnemigo();

    // Muestro un mensaje inicial
    mensajeCombate.textContent =
    `¡Te encuentras con un ${enemigoActual.name}!`;

    ataqueBasico.disabled = false;
    habilidadEspecial.disabled = false;
    actualizarBotonHabilidad();
}

/*=========================== 
      ATAQUES DEL JUGADOR
==============================*/

//Tiro un dado de 6 caras
function tirarDado () { 
   return Math.floor (Math.random()*6) + 1;
}

//Funciion para comprobar que el enemigo haya sido derrotado
function comprobarEnemigoDerrotado () {
if (vidaActualEnemigo === 0) {
    zonaRecompensas.hidden = false;
    zonaCombate.hidden = true;
    irAlInicio ();

    // Si derrotaste al enemigo del nivel 3, termina la partida
    if (nivelActual === 3) {
        finalizarPartida();
    } else {
        // En los niveles 1 y 2, se muestra la elección de recompensa
        zonaRecompensas.hidden = false;
        mostrarRecompensas();
    }

    return true;
}else{

    return false;
}}

//funcion para comprobar que el jugador haya sido derrotado
function comprobarJugadorDerrotado () {
if (vidaActualJugador === 0) {
    zonaCombate.hidden = true;
    resultadoJuego.hidden = false;
    irAlInicio ();

    //si el jugador es derrotado se pasa a la pantalla final con un mensaje de volver a intentar
    document.querySelector('#tituloResultado').innerHTML =
    '¡Fin de la partida!';

    document.querySelector('#mensajeResultado').innerHTML =
    'Tus puntos de vida llegaron a cero. Tendrás que comenzar nuevamente.';

    return true;
}else{

    return false;
}}

//=========== ATAQUE BASICO ===========

ataqueBasico.addEventListener('click', function () {

    //A ese numero aleatorio le sumo el daño base
    const resultadoDado = tirarDado ();
    let daño = 5 + mejoraDaño + resultadoDado;

    //POCION DE FUERZA: Se realiza más daño
    if (pocionFuerzaActiva) {
        const dadoExtraUno = tirarDado();
        const dadoExtraDos = tirarDado();

        daño = 8 + dadoExtraUno + dadoExtraDos;

        pocionFuerzaActiva = false;

        mensajeCombate.textContent =
        `¡Poción de fuerza! Sacaste ${dadoExtraUno} y ${dadoExtraDos}. Hiciste ${daño} puntos de daño.`;

    } else {
        mensajeCombate.textContent =
            `Sacaste ${resultadoDado} en el dado. ¡Hiciste ${daño} puntos de daño!`;
    }

    //Resto el daño a la vida del enemigo
    vidaActualEnemigo -= daño;

    //Evito que la vida del enemigo se vaya por debajo de 0
    if (vidaActualEnemigo < 0) {
        vidaActualEnemigo = 0;
    }

    //Actualizo la vida que se ve en pantalla y muestro el mensaje con la acción
    vidaEnemigo.innerHTML = vidaActualEnemigo;
    animarDaño(imgEnemigo);

    mensajeCombate.innerHTML = `Sacaste ${resultadoDado} en el dado. ¡Hiciste ${daño} puntos de daño!`

    finalizarTurnoJugador ();
});

//========= HABILIDADES ESPECIALES ===========


habilidadEspecial.addEventListener ('click', function () {
    switch (personajeElegido) {

        //VIND: crea daño extra pero recibe daño extra también
        case 'guerrero':

            const dadoUno = tirarDado();
            const dadoDos = tirarDado();

            const dañoBase = 5 + (mejoraHabilidad * 3)
            const daño = dañoBase + dadoUno + dadoDos;

            vidaActualEnemigo -= daño;

            if (vidaActualEnemigo < 0) {
                vidaActualEnemigo = 0;
            }

            vidaEnemigo.innerHTML = vidaActualEnemigo;
            animarDaño(imgEnemigo);

            // El dado extra se aplicará al próximo ataque del enemigo
            dadoExtraEnemigo = true;

            mensajeCombate.innerHTML =
            `¡Golpe de viento! Sacaste ${dadoUno} y ${dadoDos}. Hiciste ${daño} puntos de daño.`;

            finalizarTurnoJugador();
        break;

        //CALA: se cura pero pierde la oportunidad de atacar
        case 'clerigo':

            const curacionBase = 10 + (mejoraHabilidad * 2);
            const resultadoDado = tirarDado ();
            const curacion = curacionBase + resultadoDado;

            vidaActualJugador += curacion;

            // La curación no puede superar la vida máxima
            if (vidaActualJugador > vidaMaximaJugador) {
                vidaActualJugador = vidaMaximaJugador;
            }

            vidaJugador.innerHTML = vidaActualJugador;
            animarCuracion(imgJugador);

            mensajeCombate.innerHTML =
            `¡Curación divina! Sacaste ${resultadoDado} en el dado, recuperas ${curacion} puntos de vida.`;

            // Cala no daña al enemigo, pero termina su turno
            finalizarTurnoJugador();
        break;

        // ITSURI: activa un escudo y comienza la recarga
        case 'mago':
        
            escudoActivo = true;
            escudoRecarga = 3;

            habilidadEspecial.disabled = true;

            mensajeCombate.textContent =
            '¡Escudo mágico! El próximo daño que recibas se reducirá.';
                
        break;
    }
})

//Deshabilito el boton para curar de Cala si la vida esta completa
function actualizarBotonHabilidad() {
    if (personajeElegido === 'clerigo') {
        habilidadEspecial.disabled = vidaActualJugador >= vidaMaximaJugador;
    }
}

//=========== OBJETOS CONSUMIBLES ===========

function mostrarInventario () {

    //Limpio los botones anteriores
    botonesInventario.innerHTML = '';

    //Creo un boton por cada objeto que tenga el jugador
    for (let i = 0; i < inventario.length; i++) {
        const objeto = inventario[i];

        const boton = document.createElement('button');
        boton.type = 'button';
        boton.className = 'btn btn-secondary btnRecompensa';
        boton.textContent = objeto.nombre;

        boton.addEventListener('click', function () {
            usarObjeto(i);
        });

        botonesInventario.appendChild(boton);
    }
}

function usarObjeto(indiceObjeto) {

    // No permito usar objetos fuera del turno del jugador
    if (ataqueBasico.disabled) {
        return;
    }

    const objeto = inventario[indiceObjeto];

    // Si no existe un objeto en esa posición, no hago nada
    if (!objeto) {
        return;
    }

    switch (objeto.id) {
        case 'pocionVida':
            vidaActualJugador = vidaMaximaJugador;
            vidaJugador.textContent = vidaActualJugador;
            animarCuracion(imgJugador);

            mensajeCombate.textContent =
                'Usaste la poción de vida y recuperaste toda tu vida.';
            break;

        case 'pocionInvisibilidad':
            pocionInvisibilidadActiva = true;

            mensajeCombate.textContent =
                'Usaste la poción de invisibilidad. Evitarás el próximo ataque del enemigo.';
            break;

        case 'pocionFuerza':
            pocionFuerzaActiva = true;

            mensajeCombate.textContent =
                'Usaste la poción de fuerza. Tu próximo ataque hará más daño.';
            break;
    }

    // El objeto se consume y desaparece del inventario
    inventario.splice(indiceObjeto, 1);
    mostrarInventario();

    // No llamo a finalizarTurnoJugador(): usar el objeto no termina el turno
}


// =========== CAMBIO DE TURNOS ===========

// Realiza la acción del jugador y luego permite el contraataque
function finalizarTurnoJugador() {
    // Si el enemigo ya fue derrotado, no contraataca
    if (comprobarEnemigoDerrotado()) {
        return;
    }

    // Evito que el jugador actúe mientras espera el contraataque
    ataqueBasico.disabled = true;
    habilidadEspecial.disabled = true;

    setTimeout(function() {
        
        //el enemigo contraataca
        atacarJugador();

        // Si el jugador sigue con vida, actualizo la recarga de Itsuri. Cuando el contador baja a 0 la habilidad se desbloquea nuevamente.
        if (vidaActualJugador > 0 && personajeElegido === 'mago') {
            if (escudoRecarga > 0) {
                escudoRecarga--;
            }
        }

        // Si ambos siguen con vida, habilito las acciones del jugador
        if (vidaActualJugador > 0) {
            ataqueBasico.disabled = false;

            if (personajeElegido === 'clerigo') {
                actualizarBotonHabilidad();
            } else if (personajeElegido === 'mago') {
                habilidadEspecial.disabled = escudoRecarga > 0;
            } else {
                habilidadEspecial.disabled = false;
            }
        }

    }, 2000);
}

//=========== CONTRAATAQUE ===========

function atacarJugador () {

    //con esta variable voy aumentando el daño base que hace el enemigo por nivel.
    //nivel 1: 3 + 1d6, Nivel 2: 4 + 1d6, Nivel 3: 6 + 1d6
    const dañoBase = nivelActual * 2;
    let daño = tirarDado() + dañoBase;

    //La habilidad especial de Vind hace que el enemigo tire un dado extra
    if (dadoExtraEnemigo) {
        daño += tirarDado();
        dadoExtraEnemigo = false;
    }

    //La habilidad de itsuri reduce el daño recibido
    if (escudoActivo) {
        if (mejoraHabilidad === 0) {
            daño = Math.ceil(daño / 2);
        } else if (mejoraHabilidad === 1) {
            daño = Math.ceil(daño / 4);
        } else {
            daño = 0;
        }

        escudoActivo = false;
    }

    //POCION DE INVISIBILIDAD: evito el daño total
    if (pocionInvisibilidadActiva) {
        daño = 0;
        pocionInvisibilidadActiva = false;

        mensajeCombate.innerHTML =
            'La invisibilidad evitó el ataque del enemigo.';
    }

    // Resto el daño recibido a la vida del jugador, lo muestro y compruebo que no haya sido derrotado
    vidaActualJugador -= daño;

    if (vidaActualJugador < 0) {
        vidaActualJugador = 0;
    }

    vidaJugador.innerHTML = vidaActualJugador;

    // Solo se sacude si realmente recibió daño (con la invisibilidad no)
    if (daño > 0) {
        animarDaño(imgJugador);
    }

    mensajeCombate.innerHTML =
    `El enemigo te atacó e hizo ${daño} puntos de daño.`;

    actualizarBotonHabilidad();

    comprobarJugadorDerrotado();
}

/*===========================
        RECOMPENSAS
===========================*/

//Esta es una funcion auxiliar que sirve para cambiar la descripcion de la mejora de habilidad segun el personaje elegido
function obtenerDescripcionRecompensa(recompensa) {
    if (recompensa.id === 'habilidad') {
        const descripcionesHabilidad = { 
            guerrero: 'Aumenta el daño base del Golpe sin aumentar la penalización.',
            clerigo: 'Aumenta 2 puntos tu curación divina base.',
            mago: 'Reduces aún más el daño recibido.'
        };

        return descripcionesHabilidad[personajeElegido];
    }

    return recompensa.descripcion;
}

function mostrarRecompensas () {

    const opcionesRecompensas = document.querySelector ('#opcionesRecompensas');

    recompensasElegidas = [];

    //Mezclo las recompensas y tomo tres distintas
    const recompensasDisponibles = [...recompensas];

    recompensasDisponibles.sort (function (){
        return Math.random() - 0.5;
    })

    const opciones = recompensasDisponibles.slice (0,3);

    //Limpio las opciones anteriores
    opcionesRecompensas.innerHTML = '';

    //Creo una tarjeta que funciona como boton por cada recompensa
    for (let recompensa of opciones) {
        const tarjeta = document.createElement ('div');

        tarjeta.className = 'col-12 col-md-4';

        tarjeta.innerHTML = 
                `<button type="button" id ="${recompensa.id}" class="card juego-card w-100" aria-pressed="false">
                    <img
                        src="${recompensa.imagenSrc}"
                        alt="${recompensa.imagenAlt}"
                        class="card-img-top"
                    >

                    <div class="card-body">
                        <h3 class="card-title">${recompensa.nombre}</h3>
                        <p class="card-text">
                            ${obtenerDescripcionRecompensa(recompensa)}
                        </p>
                    </div>
                </button>`;

        //capturo el botón que acabo de crear como tarjeta
        const tarjetaRecompensa = tarjeta.querySelector('.juego-card');

        // Al hacer click, selecciono la recompensa correspondiente
        tarjetaRecompensa.addEventListener('click', function () {

            // Evito elegir más de dos recompensas
            if (recompensasElegidas.length >= 2) {
                return;
            }

            // Evito elegir dos veces la misma recompensa
            if (recompensasElegidas.includes(recompensa.id)) {
                return;
            }

            // Guardo la recompensa elegida
            recompensasElegidas.push(recompensa.id);

            // Marco la tarjeta como seleccionada
            tarjetaRecompensa.classList.add('seleccionado');
            tarjetaRecompensa.setAttribute('aria-pressed', 'true');

            // Deshabilito solamente la tarjeta elegida
            tarjetaRecompensa.disabled = true;

            // Aplico el efecto de la recompensa
            elegirRecompensa(recompensa);

            // Si ya eligió dos, avanzo al siguiente nivel
            if (recompensasElegidas.length === 2) {
                avanzarNivel();
            }
        });

        // Agrego la tarjeta al contenedor
        opcionesRecompensas.appendChild(tarjeta);
    }
}

function elegirRecompensa(recompensa) {

    if (recompensa.tipo === 'permanente') {
        switch (recompensa.id) {
            case 'vida':
                mejoraVida += 10
                vidaMaximaJugador += 10;
                vidaActualJugador += 10;
                break;
            
            case 'daño':
                mejoraDaño += 1;
                break;
            
            case 'habilidad':
                mejoraHabilidad += 1;
                break;
        }
    } else {
        inventario.push(recompensa);
        mostrarInventario();
    }
}

//========= BOTON SIGUIENTE NIVEL =============

function avanzarNivel () {
    nivelActual++;

    //Se restaura la vida al máximo incluyendo las mejoras permanentes
    vidaActualJugador = vidaMaximaJugador;

    //Se reinician los efectos temporales del combte anterior
    dadoExtraEnemigo = false;
    escudoActivo = false;
    escudoRecarga = 0;

    //Actualizo lo que se ve en pantalla
    nivelNumero.innerHTML = nivelActual;
    vidaJugador.innerHTML = vidaActualJugador;

    zonaRecompensas.hidden = true;
    zonaCombate.hidden = false;
    irAlInicio ();

    mensajeCombate.textContent = 'Buscando enemigo...';

    // Cargo el enemigo correspondiente al nuevo nivel
    cargarEnemigo().catch(function (error) {
        mensajeCombate.textContent =
            'No se pudo cargar el enemigo. Intentá continuar nuevamente.';

        console.error('Error al cargar el enemigo:', error);
        textoEstadoEnemigo.textContent = 'No se pudo cargar el enemigo.';
    });
}

/*============================
        FIN DEL JUEGO
=============================*/

function finalizarPartida () {
    zonaRecompensas.hidden = true;
    zonaCombate.hidden = true;
    resultadoJuego.hidden = false;

    document.querySelector('#tituloResultado').innerHTML =
        '¡Victoria!';

    document.querySelector('#mensajeResultado').innerHTML =
        '¡Superaste los tres niveles y derrotaste a todos los enemigos!';
}

//========= BOTON VOLVER A JUGAR =============

//Al tocar volver a jugar se reinician todas las variables utilizadas y se vuelve al comienzo
let botonReiniciar = document.querySelector ('#reiniciarJuego')

botonReiniciar.addEventListener ('click', function () {
    reiniciarJuego ();
})

function reiniciarJuego () {

    // Reinicio el progreso del jugador
    personajeElegido = null;
    nivelActual = 1;

    // Reinicio la vida
    vidaActualJugador = 0;
    vidaMaximaJugador = 0;
    vidaActualEnemigo = 0;

    // Reinicio el enemigo
    enemigoActual = null;

    // Reinicio los efectos de las habilidades
    dadoExtraEnemigo = false;
    escudoActivo = false;
    escudoRecarga = 0;

    // Reinicio las mejoras permanentes
    mejoraVida = 0;
    mejoraDaño = 0;
    mejoraHabilidad = 0;

    // Vacío el inventario y las recompensas elegidas
    inventario = [];
    recompensasElegidas = [];

    // Reinicio los efectos de las pociones
    pocionFuerzaActiva = false;
    pocionInvisibilidadActiva = false;

    // Reinicio la selección de personaje
    for (let tarjeta of tarjetasPersonajes) {
        tarjeta.classList.remove('seleccionado');
        tarjeta.classList.remove('atenuado');
        tarjeta.setAttribute('aria-pressed', 'false');
    }

    btnComenzar.disabled = true;

    // Limpio el inventario visible
    botonesInventario.innerHTML = '';

    // Vuelvo a habilitar los botones del combate
    ataqueBasico.disabled = false;
    habilidadEspecial.disabled = false;

    // Limpio los datos que quedaron en pantalla
    nivelNumero.textContent = '1';
    nombreJugador.textContent = '';
    vidaJugador.textContent = '';
    imgJugador.removeAttribute('src');
    imgJugador.alt = '';

    nombreEnemigo.textContent = '';
    vidaEnemigo.textContent = '';
    mensajeCombate.textContent = '';

    // Vuelvo a mostrar la presentación inicial
    presentacion.hidden = false;
    seleccionPersonaje.hidden = true;
    zonaCombate.hidden = true;
    zonaRecompensas.hidden = true;
    resultadoJuego.hidden = true;
    irAlInicio ();
}
