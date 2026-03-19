// Referencias a los elementos
const modal = document.getElementById("modal");
const caja = document.getElementById("caja");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const mensaje = document.getElementById("mensaje");

// Datos para que sea "interesante"
const fortunas = [
    "Aprenderás algo nuevo hoy.",
    "Un código sin errores te espera.",
    "Alguien te invitará a un café pronto.",
    "Mañana será un día muy productivo.",
    "Tu creatividad no tiene límites."
];

const colores = ["#FFD700", "#98FB98", "#87CEFA", "#FFB6C1", "#E6E6FA"];

// Función para abrir
function mostrarModal() {
    // 1. Elegir un mensaje y color al azar
    const indice = Math.floor(Math.random() * fortunas.length);
    
    // 2. Cambiar el contenido y el estilo de la caja directamente
    mensaje.innerText = fortunas[indice];
    caja.style.backgroundColor = colores[indice];

    // 3. Mostrar el modal cambiando el display de 'none' a 'block'
    modal.style.display = "block";
}

// Función para cerrar
function ocultarModal() {
    modal.style.display = "none";
}

// Eventos (Listeners)
openBtn.addEventListener("click", mostrarModal);
closeBtn.addEventListener("click", ocultarModal);

// Cerrar si el usuario hace clic en el fondo oscuro (fuera de la caja)
window.onclick = function(event) {
    if (event.target === modal) {
        ocultarModal();
    }
};

// Cerrar con la tecla Escape
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        ocultarModal();
    }
});