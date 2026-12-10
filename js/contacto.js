/*========================
    FORMULARIO DE CONTACTO
==========================*/

// Capturo el formulario y sus campos
const formulario = document.getElementById("formContacto");

const nombre = document.getElementById("nombre");
const email = document.getElementById("email");
const asunto = document.getElementById("asunto");
const mensaje = document.getElementById("mensaje");

// Capturo los espacios donde aparecerán los errores
const errorNombre = document.getElementById("errorNombre");
const errorEmail = document.getElementById("errorEmail");
const errorAsunto = document.getElementById("errorAsunto");
const errorMensaje = document.getElementById("errorMensaje");

const errorGeneral = document.getElementById("errorGeneral");
const mensajeExito = document.getElementById("mensajeExito");

const btnEnviar = document.getElementById("btnEnviar");

//========= VALIDACIÓN DEL FORMULARIO =============

formulario.addEventListener ("submit", async (evento) =>{

    //Evito el envio automatico
    evento.preventDefault();

    //saco los espacios al principio y al final de los datos
    const nombreIngresado = nombre.value.trim();
    const emailIngresado = email.value.trim();
    const asuntoIngresado = asunto.value;
    const mensajeIngresado = mensaje.value.trim();

    // Limpio los errores anteriores
    errorNombre.textContent = "";
    errorEmail.textContent = "";
    errorAsunto.textContent = "";
    errorMensaje.textContent = "";
    errorGeneral.textContent = "";
    mensajeExito.textContent = "";

    let hayErrores = false;

    // VALIDAR NOMBRE

    if (nombreIngresado.length < 2 || nombreIngresado.length > 40) {

        errorNombre.textContent =
            "El nombre debe tener entre 2 y 40 caracteres.";

        hayErrores = true;
    }

    // VALIDAR EMAIL

    const expresionEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    /*expresion regular (regex) para los mails:
    ^: comienzo del texto
    [^\s@]+: mas de un caracter pero niega los espacios y el @
    @: debe aparecer un arroba
    [^\s@]+: nuevamente texto
    \. : un punto
    [^\s@]+: texto
    $: fin del texto*/

    if (!expresionEmail.test(emailIngresado)) {

        errorEmail.textContent =
            "Ingresá una dirección de correo electrónico válida.";

        hayErrores = true;
    }

     // VALIDAR ASUNTO

    if (asuntoIngresado === "") {

        errorAsunto.textContent =
            "Seleccioná un asunto.";

        hayErrores = true;
    }

    // VALIDAR MENSAJE

    if (mensajeIngresado.length < 10 || mensajeIngresado.length > 1000) {

        errorMensaje.textContent =
            "El mensaje debe tener entre 10 y 1000 caracteres.";

        hayErrores = true;
    }

    // RESULTADO DE LAS VALIDACIONES

    if (hayErrores) {
        errorGeneral.textContent =
            "Hay campos mal completados. Revisá los errores indicados.";
            return
    } else {

    // Evito que se envíe el formulario más de una vez
    btnEnviar.disabled = true;
    }
    try {

        const datosFormulario = new FormData(formulario); //reúne los datos de los campos del formulario

        // Envío los datos sin espacios innecesarios al principio y al final
        datosFormulario.set("nombre", nombreIngresado);
        datosFormulario.set("email", emailIngresado);
        datosFormulario.set("mensaje", mensajeIngresado);

        // Envío los datos a Formspree
        const respuesta = await fetch(formulario.action, {
            method: "POST",
            body: datosFormulario,
            headers: {
                "Accept": "application/json"
            }
        });

        // Proceso la respuesta del servicio
        const resultado = await respuesta.json();

        if (respuesta.ok) {
            mensajeExito.textContent =
                "¡Tu mensaje fue enviado con éxito!";

            formulario.reset();

        } else {
            errorGeneral.textContent =
                "No se pudo enviar el mensaje. Revisá los datos e intentá nuevamente.";
        }

    } catch (error) {
        errorGeneral.textContent =
            "Ocurrió un problema de conexión. Intentá nuevamente.";

    } finally {
        // Vuelvo a habilitar el botón
        btnEnviar.disabled = false;
    }
})