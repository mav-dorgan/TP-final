//En este JS se encuentra el código relacionado a la pagina del formulario y a la galeria de arte ya que ambas estan conectadas.

/*=================================
    VALIDACIONES DEL FORMULARIO
===================================*/

const nombreFanart = document.getElementById("nombreFanart");
const formularioFanart = document.getElementById("formularioFanart");
const imagenFanart = document.getElementById("imagenFanart");
const descripcionFanart = document.getElementById("descripcionFanart");
const mensajeExito = document.getElementById("mensajeExito");

const errorNombre = document.getElementById("errorNombre");
const errorImagen = document.getElementById("errorImagen");
const errorDescripcion = document.getElementById("errorDescripcion");
const errorPersonajes = document.getElementById("errorPersonajes");
const errorGeneral = document.getElementById("errorGeneral");

formularioFanart.addEventListener ("submit", function (evento) {
    evento.preventDefault ();

    // Limpio los mensajes de errores anteriores
    errorNombre.textContent = "";
    errorImagen.textContent = "";
    errorDescripcion.textContent = "";
    errorPersonajes.textContent = "";
    errorGeneral.textContent = "";
    mensajeExito.textContent = "";

    let hayErrores = false;

    const imagen = imagenFanart.files[0];
    const descripcion = descripcionFanart.value.trim();
    const personajesSeleccionados = document.querySelectorAll('input[name="personajes"]:checked');
    const nombre = nombreFanart.value.trim();

    //Verifico el nombre/usuario
    if (nombre === "") {
        errorNombre.textContent = "Ingresá tu nombre o usuario de Instagram.";
        hayErrores = true;
    }

    //Verifico que se haya seleccionado una imagen
    if (!imagen) {
        errorImagen.textContent = "Tenés que seleccionar una imagen.";
        hayErrores = true;
    }else {
    //Verifico el formato de la imagen
        const formatosPermitidos = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

        if (!formatosPermitidos.includes(image.type)) {
            errorImagen.textContent = "La imagen debe respetar los formatos pedidos";
            hayErrores = true;
        }

        //Verifico el peso de la imagen
        const pesoMaximo = 5 * 1024 * 1024;

        if (imagen.size > pesoMaximo) {
            errorImagen.textContent = "La imagen no puede superar los 5 MB.";
            hayErrores = true;
        }
    }

    // Verifico que la descripción no esté vacía
    if (descripcion === "") {
        errorDescripcion.textContent = "Tenés que escribir una descripción.";
        hayErrores = true;
    }

    // Verifico que se haya elegido al menos un personaje
    if (personajesSeleccionados.length === 0) {
        errorPersonajes.textContent = "Seleccioná al menos un personaje.";
        hayErrores = true;
    }

    // Muestro los errores o confirmo que los datos son válidos
     if (hayErrores) {
        errorGeneral.textContent = "Hay campos mal completados. Revisá los errores indicados.";
    } else {
        } else {
    mensajeExito.textContent = "¡Tu imagen fue enviada con éxito! Revisá la página de galería para encontrarla.";
    }
});
