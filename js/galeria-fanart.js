/*=================================
    CONEXION CON SUPABASE
===================================*/

const SUPABASE_URL = "https://umjkjixpdndbndarsnhf.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_p7vHduOuT3Y6HO-eUWCGFA_PEI6B2O2"; //clave publica entregada por el servidor

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

/*=================================
    ELEMENTOS DE LA GALERIA
===================================*/

const contenedorGaleria = document.getElementById("contenedorGaleria");
const mensajeGaleria = document.getElementById("mensajeGaleria");
const contenidoCarrusel = document.getElementById("contenidoCarrusel");

const galeriaModal = document.getElementById("galeriaModal");
const carruselGaleria = document.getElementById("carruselGaleria");

// Casillas del filtro y boton para volver a mostrar todo
const casillasFiltro = document.querySelectorAll('input[name="filtroPersonajes"]');
const btnLimpiarFiltro = document.getElementById("btnLimpiarFiltro");
const btnFiltro = document.getElementById("btnFiltro");

// Aca guardo todas las ilustraciones que llegan de Supabase, para poder filtrarlas sin volver a consultar al servidor
let todasLasIlustraciones = [];

/*=================================
    CARGAR ILUSTRACIONES
===================================*/

async function cargarGaleria() {

    try {
        // Consulto las ilustraciones guardadas en Supabase
        const { data: ilustraciones, error } = await supabaseClient
            .from("ilustraciones") //accedemos a la tabla "ilustraciones" de nuestra base de datos
            .select("*") //solicitamos todas las columnas de esa tabla
            .order("created_at", { ascending: false }); //las ordenamos por fecha de mas reciente a mas antiguo

        if (error) { //si hay un error se lanza a que sea capturado por el catch
            throw error;
        }

        // Verifico si hay ilustraciones, sino dejo un mensaje
        if (ilustraciones.length === 0) {
            mensajeGaleria.textContent =
                "Todavía no hay ilustraciones. ¡Sé la primera persona en compartir una!";
            return;
        }

        // Guardo todas las ilustraciones y las muestro
        todasLasIlustraciones = ilustraciones;
        mostrarGaleria(todasLasIlustraciones);

    } catch (error) {
        console.error("Error al cargar la galería:", error);

        mensajeGaleria.textContent =
            "No se pudieron cargar las ilustraciones. Intentá nuevamente más tarde.";
    }
}

/*=================================
    MOSTRAR ILUSTRACIONES
===================================*/

// Dibuja en la pagina la lista de ilustraciones que reciba (todas o solo las filtradas)
function mostrarGaleria(listaIlustraciones) {

    // Vacio la grilla y el carrusel para no repetir las imagenes que ya estaban
    contenedorGaleria.innerHTML = "";
    contenidoCarrusel.innerHTML = "";

    // Si el filtro no encontro ninguna ilustracion dejo un mensaje
    if (listaIlustraciones.length === 0) {
        mensajeGaleria.textContent =
            "No hay ilustraciones con los personajes seleccionados.";
        return;
    }

    mensajeGaleria.textContent = "";

    // Recorro todas las ilustraciones
    listaIlustraciones.forEach(function (ilustracion, indice) {

        /*========= MINIATURA DE LA GRILLA =========*/

        //agrego las imagenes a la grilla y las pongo como boton para que estas puedan desplegarse
        const columna = document.createElement("div");
        columna.classList.add("col-6", "col-md-4", "col-lg-3");

        const botonImagen = document.createElement("button");
        botonImagen.type = "button";
        botonImagen.classList.add("btn", "p-0", "w-100");

        const miniatura = document.createElement("img");
        miniatura.src = ilustracion.imagen_url;
        miniatura.alt = "Ilustración de " + ilustracion.nombre;
        miniatura.classList.add("img-fluid", "w-100", "galeriaMiniatura");

        //agrego al HTML el boton con la imagen y esto se repite por cada ilustracion que tengo
        botonImagen.appendChild(miniatura);
        columna.appendChild(botonImagen);

        contenedorGaleria.appendChild(columna);


        /*========= DIAPOSITIVA DEL CARRUSEL =========*/

        //Al hacer click despliego
        const diapositiva = document.createElement("div");
        diapositiva.classList.add("carousel-item"); //carousel-item es una clase de BS para reconocer cada diapositiva

        // La primera imagen debe estar activa para saber cual imagen mostrar inicialmente
        if (indice === 0) {
            diapositiva.classList.add("active");
        }

        //Creo la imágen en grande con los datos ingresados por el artista
        const imagenGrande = document.createElement("img");
        imagenGrande.src = ilustracion.imagen_url;
        imagenGrande.alt = "Ilustración de " + ilustracion.nombre;
        imagenGrande.classList.add("d-block", "w-100");

        const datosArtista = document.createElement("div");
        datosArtista.classList.add("p-3");

        const nombreArtista = document.createElement("h3");
        nombreArtista.textContent = ilustracion.nombre;
        nombreArtista.classList.add ('galeriaArtista')

        const descripcion = document.createElement("p");
        descripcion.textContent = ilustracion.descripcion;
        descripcion.classList.add ('galeriaDescripcion')

        datosArtista.appendChild(nombreArtista);
        datosArtista.appendChild(descripcion);

        diapositiva.appendChild(imagenGrande);
        diapositiva.appendChild(datosArtista);

        contenidoCarrusel.appendChild(diapositiva);


        /*========= ABRIR LA IMAGEN SELECCIONADA =========*/
        //Se conectan las miniaturas con el carrusel: al hacer click en una miniatura se ejecuta la funcion y se abre el carrusel
        botonImagen.addEventListener("click", function () {

            // Llevo el carrusel a la imagen seleccionada
            const carrusel = bootstrap.Carousel.getOrCreateInstance( //getOrCreateInstance busca si ya existe una instancia del carrusel para utilizar, si no existe crea una nueva
                carruselGaleria,
                { interval: false } //evita que el carrusel avance automaticamente
            );

            carrusel.to(indice); //indica al carrusel que diapositiva mostrar

            // Abro la ventana ampliada
            const modal = bootstrap.Modal.getOrCreateInstance(galeriaModal);
            modal.show(); //abro la modal
        });

    });
}

/*=================================
    FILTRAR POR PERSONAJE
===================================*/

// Muestra solo las ilustraciones donde aparece alguno de los personajes marcados
function filtrarGaleria() {

    // Si todavia no llegaron las ilustraciones no hay nada que filtrar
    if (todasLasIlustraciones.length === 0) {
        return;
    }

    // Busco las casillas del filtro que estan marcadas
    const personajesMarcados = document.querySelectorAll('input[name="filtroPersonajes"]:checked');

    // Con el panel cerrado no se ven las casillas, asi que el boton muestra cuantos personajes hay marcados
    if (personajesMarcados.length === 0) {
        btnFiltro.textContent = "Filtrar por personaje";
    } else {
        btnFiltro.textContent = "Filtrar por personaje (" + personajesMarcados.length + ")";
    }

    // Si no hay ninguna marcada muestro todas las ilustraciones
    if (personajesMarcados.length === 0) {
        mostrarGaleria(todasLasIlustraciones);
        return;
    }

    // Lista donde voy a guardar las ilustraciones que cumplan con el filtro
    const ilustracionesFiltradas = [];

    // Recorro todas las ilustraciones
    todasLasIlustraciones.forEach(function (ilustracion) {

        // Para cada una reviso si aparece alguno de los personajes marcados
        for (let casilla of personajesMarcados) {

            // ilustracion.personajes es el array guardado en Supabase (ej: ["Cala", "Nephir"])
            if (ilustracion.personajes.includes(casilla.value)) {
                ilustracionesFiltradas.push(ilustracion);
                break; //ya coincide con un personaje, no hace falta seguir (así no se agrega dos veces)
            }
        }
    });

    mostrarGaleria(ilustracionesFiltradas);
}

// Cada vez que se marca o desmarca una casilla se vuelve a filtrar
casillasFiltro.forEach(function (casilla) {
    casilla.addEventListener("change", filtrarGaleria);
});

// El boton desmarca todas las casillas y muestra todas las ilustraciones
btnLimpiarFiltro.addEventListener("click", function () {
    casillasFiltro.forEach(function (casilla) {
        casilla.checked = false;
    });

    filtrarGaleria();
});

// Ejecuto la función al cargar la página
cargarGaleria();