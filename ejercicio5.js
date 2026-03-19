const form = document.getElementById("signupForm");
const result = document.getElementById("result");
const submitBtn = document.getElementById("submitBtn");

// Capturamos todos los inputs
const inputs = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    pass: document.getElementById("password"),
    conf: document.getElementById("confirm")
};

// Capturamos todos los contenedores de error
const errors = {
    name: document.getElementById("nameError"),
    email: document.getElementById("emailError"),
    pass: document.getElementById("passwordError"),
    conf: document.getElementById("confirmError")
};

// --- FUNCIONES DE VALIDACIÓN ---

function validateAll() {
    let isNameOk = inputs.name.value.trim().length >= 2;
    let isEmailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inputs.email.value);
    let isPassOk = inputs.pass.value.length >= 8;
    let isConfOk = inputs.conf.value !== "" && inputs.conf.value === inputs.pass.value;

    // Mostrar errores en tiempo real
    errors.name.innerText = isNameOk ? "" : "Nombre demasiado corto.";
    errors.email.innerText = isEmailOk ? "" : "Email inválido.";
    errors.pass.innerText = isPassOk ? "" : "Mínimo 8 caracteres.";
    errors.conf.innerText = isConfOk ? "" : "Las contraseñas no coinciden.";

    // CAMBIO INTERESANTE: Cambiar el botón si todo está bien
    if (isNameOk && isEmailOk && isPassOk && isConfOk) {
        submitBtn.style.background = "#2ecc71"; // Verde
        submitBtn.style.color = "white";
        return true;
    } else {
        submitBtn.style.background = "#ccc"; // Gris
        submitBtn.style.color = "black";
        return false;
    }
}

// Escuchar cuando el usuario escribe en CUALQUIER campo
form.addEventListener("input", validateAll);

// Manejar el envío final
form.addEventListener("submit", function(e) {
    e.preventDefault();
    
    if (validateAll()) {
        result.innerText = "Registro exitoso";
        result.style.color = "green";
        form.reset(); // Limpia el formulario
        validateAll(); // Resetea el botón
    } else {
        result.innerText = "Revisa los campos marcados.";
        result.style.color = "red";
    }
});