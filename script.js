const form = document.getElementById("registroForm");
const inputs = document.querySelectorAll("input");
const btnEnviar = document.getElementById("btnEnviar");

const validarNombre = () => {
    const nombre = document.getElementById("nombre");
    if (nombre.value.length < 3) {
        mostrarError(nombre, "Debe tener al menos 3 caracteres");
        return false;
    }
    marcarValido(nombre);
    return true;
};

const validarEmail = () => {
    const email = document.getElementById("email");
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email.value)) {
        mostrarError(email, "Correo electrónico inválido");
        return false;
    }
    marcarValido(email);
    return true;
};

const validarPassword = () => {
    const password = document.getElementById("password");
    const regex = /^(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
    if (!regex.test(password.value)) {
        mostrarError(password, "Mínimo 8 caracteres, un número y un carácter especial");
        return false;
    }
    marcarValido(password);
    return true;
};

const validarConfirmacion = () => {
    const password = document.getElementById("password");
    const confirm = document.getElementById("confirmPassword");
    if (password.value !== confirm.value || confirm.value === "") {
        mostrarError(confirm, "Las contraseñas no coinciden");
        return false;
    }
    marcarValido(confirm);
    return true;
};

const validarEdad = () => {
    const edad = document.getElementById("edad");
    if (edad.value < 18) {
        mostrarError(edad, "Debes ser mayor de 18 años");
        return false;
    }
    marcarValido(edad);
    return true;
};

const mostrarError = (input, mensaje) => {
    const error = input.nextElementSibling;
    input.classList.add("invalido");
    input.classList.remove("valido");
    error.textContent = mensaje;
    error.classList.add("activo");
};

const marcarValido = (input) => {
    const error = input.nextElementSibling;
    input.classList.add("valido");
    input.classList.remove("invalido");
    error.classList.remove("activo");
};

const validarFormulario = () => {
    const valido =
        validarNombre() &&
        validarEmail() &&
        validarPassword() &&
        validarConfirmacion() &&
        validarEdad();

    btnEnviar.disabled = !valido;
};

inputs.forEach(input => {
    input.addEventListener("input", validarFormulario);
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Formulario enviado correctamente ✔️");
    form.reset();
    btnEnviar.disabled = true;
    inputs.forEach(input => input.classList.remove("valido"));
});
