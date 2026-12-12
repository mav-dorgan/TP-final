//En este JS se encuentra el código relacionado a la pagina del formulario.
//La galeria que rescata la informacion del servidor tiene su js aparte para evitar problemas de carga.

//========= CONEXION CON EL SERVIDOR DE ALMACENAMIENTO ============

const SUPABASE_URL = "https://umjkjixpdndbndarsnhf.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_p7vHduOuT3Y6HO-eUWCGFA_PEI6B2O2"; //clave publica entregada por el servidor

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

/*=================================
    VALIDACIONES DEL FORMULARIO
===================================*/

const nombreFanart = document.getElementById("nombreFanart");
const formularioFanart = document.getElementById("formularioFanart");
const imagenFanart = document.getElementById("imagenFanart");
const descripcionFanart = document.getElementById("descripcionFanart");
const checkbox = document.querySelectorAll ('input[name="personajes"]')
const mensajeExito = document.getElementById("mensajeExito");
const botonEnviar = document.getElementById("enviarFanart");
const mensajeCarga = document.getElementById("mensajeCarga");

const errorNombre = document.getElementById("errorNombre");
const errorImagen = document.getElementById("errorImagen");
const errorDescripcion = document.getElementById("errorDescripcion");
const errorPersonajes = document.getElementById("errorPersonajes");
const errorGeneral = document.getElementById("errorGeneral");

let envioExitoso = false;

botonEnviar.addEventListener("click", function () {
    if (envioExitoso) {
        envioExitoso = false;

        mensajeExito.textContent = "";
        errorGeneral.textContent = "";

        botonEnviar.type = "submit";
        botonEnviar.textContent = "Publicar fanart";
    }
});

formularioFanart.addEventListener ("submit", async function (evento) {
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

        if (!formatosPermitidos.includes(imagen.type)) {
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
        errorGeneral.textContent = "";
        mensajeExito.textContent = "";

        // Deshabilito todos los campos
        botonEnviar.disabled = true;
        nombreFanart.disabled = true;
        imagenFanart.disabled = true;
        descripcionFanart.disabled = true;
        checkbox.forEach(function (casilla) { casilla.disabled = true; });

        //indico que el envío está en proceso
        botonEnviar.textContent = "Enviando...";
        mensajeCarga.textContent = "Estamos subiendo tu imagen. Esperá un momento.";

        try {
            await subirImagen(
                imagen,
                nombre,
                descripcion,
                Array.from(personajesSeleccionados).map(function (personaje) {
                    return personaje.value;
                })
            );
        } finally {
            // Vuelvo a habilitar el botón cuando termina el intento
            botonEnviar.disabled = false;
            nombreFanart.disabled = false;
            imagenFanart.disabled = false;
            descripcionFanart.disabled = false;
            checkbox.forEach(function (casilla) { casilla.disabled = false; });
            mensajeCarga.textContent = "";

            //Si el envio fue exitoso cambio el boton para restartear el formulario, sino lo mantengo como esta
            if (envioExitoso) {
                botonEnviar.type = "button";
                botonEnviar.textContent = "Publicar otro fanart";
            } else {
                botonEnviar.type = "submit";
                botonEnviar.textContent = "Publicar fanart";
            }
        }
    }     
});

/*===========================================
 SUBIR LA IMAGEN AL ALMACENAMIENTO ONLINE
=========================================== */

async function subirImagen (imagen, nombre, descripcion, personajes) {
    try {
            // Creo un nombre único para el archivo para evitar que dos imagenes con el mismo nombre original se sobreescriban
            const extension = imagen.name.split(".").pop(); //separo el nombre del archivo de la extension y me quedo solo con esta ultima
            const nombreArchivo = `${Date.now()}-${crypto.randomUUID()}.${extension}`; //date.now obtiene la hora actual y crypto.randomUUID genera un id unico
            const rutaImagen = `ilustraciones/${nombreArchivo}`; //combina la carpeta ilustraciones con el nombre del archivo

            // Subo la imagen al almacenamiento
            const { error: errorSubida } = await supabaseClient
                .storage //accedo al almacenamiento de archivos
                .from("fanart") //indica el bucket donde guardamos la imagen
                .upload(rutaImagen, imagen); //envia el archivo seleccionado a la ruta que acabamos de creae

            if (errorSubida) {
                throw errorSubida; //si hay un error va directo al catch
            }

            // Obtengo la dirección pública de la imagen que acabo de subir
            const { data: imagenPublica } = supabaseClient
                .storage
                .from("fanart")
                .getPublicUrl(rutaImagen);

            // Obtengo los personajes seleccionados en el formulario
            const personajes = Array.from( 
            document.querySelectorAll('input[name="personajes"]:checked') //busco todos los checkbox marcados
            ).map(function (personaje) { //.map toma el el valor de cada checkbox y array.form lo convierte en un array
                return personaje.value;
            });

            // Guardo los datos de la ilustración en la tabla
            const { error: errorDatos } = await supabaseClient
                .from("ilustraciones") //indica la tabla que creamos para almacenar los datos
                .insert({ //agrega una fila nueva
                    nombre: nombre,
                    descripcion: descripcion,
                    personajes: personajes,
                    imagen_url: imagenPublica.publicUrl
                });

            if (errorDatos) {
                throw errorDatos;
            }

            // Confirmo el envío solo si se guardó todo correctamente
            mensajeExito.textContent =
                "¡Tu imagen fue enviada con éxito! Revisá la página de galería para encontrarla.";

            envioExitoso = true;

            nombreFanart.disabled = false;
            imagenFanart.disabled = false;
            descripcionFanart.disabled = false;

            document.querySelectorAll('input[name="personajes"]').forEach(function (personaje) {
                personaje.disabled = false;
            });

            formularioFanart.reset();

    } catch (error) {
        console.error("Error al enviar la ilustración:", error);

        errorGeneral.textContent =
            "No se pudo enviar la imagen. Intentá nuevamente más tarde.";
    }
        
}