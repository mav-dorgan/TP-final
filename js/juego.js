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

        // Habilito el botón de continuar
        btnComenzar.disabled = false;

    });
};

// ======== BOTON COMENZAR COMBATE ========

const zonaCombate = document.querySelector ('#zonaCombate');

zonaCombate.hidden = true;

btnComenzar.addEventListener ('click', function (){
    seleccionPersonaje.hidden = true;
    zonaCombate.hidden = false;
})