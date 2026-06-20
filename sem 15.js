const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let telefono = document.getElementById("telefono").value.trim();

    // Validar campos vacíos
    if (nombre === "" || correo === "" || telefono === "") {
        mensaje.textContent = "Todos los campos son obligatorios.";
        mensaje.style.color = "red";
        return;
    }

    // Validar teléfono de exactamente 9 dígitos
    let expresionTelefono = /^\d{9}$/;

    if (!expresionTelefono.test(telefono)) {
        mensaje.textContent = "El teléfono debe contener exactamente 9 dígitos.";
        mensaje.style.color = "red";
        return;
    }

    mensaje.textContent = "Formulario enviado correctamente.";
    mensaje.style.color = "green";
});