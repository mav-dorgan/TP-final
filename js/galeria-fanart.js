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

        mensajeGaleria.textContent = "";

        // Recorro todas las ilustraciones
        ilustraciones.forEach(function (ilustracion, indice) {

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

    } catch (error) {
        console.error("Error al cargar la galería:", error);

        mensajeGaleria.textContent =
            "No se pudieron cargar las ilustraciones. Intentá nuevamente más tarde.";
    }
}

// Ejecuto la función al cargar la página
cargarGaleria();