let productos = [];

// Función para mostrar los productos en el HTML
function dibujar() {
    let contenido = "";
    for (let i = 0; i < productos.length; i++) {
        contenido += "<li>" + productos[i] + " <button onclick='eliminar(" + i + ")'>x</button></li>";
    }
    document.getElementById("lista").innerHTML = contenido;
}

// Función para añadir
function agregar() {
    let input = document.getElementById("item");
    if (input.value !== "") {
        productos.push(input.value);
        input.value = ""; // Limpia el cuadro de texto
        guardar();
        dibujar();
    }
}

// Función para eliminar uno solo
function eliminar(indice) {
    productos.splice(indice, 1);
    guardar();
    dibujar();
}

// Función para borrar todo
function borrarTodo() {
    productos = [];
    guardar();
    dibujar();
}

// Guardar y Cargar (LocalStorage)
function guardar() {
    localStorage.setItem("miLista", JSON.stringify(productos));
}

function cargar() {
    let datos = localStorage.getItem("miLista");
    if (datos) {
        productos = JSON.parse(datos);
        dibujar();
    }
}

// Ejecutar al abrir la página
cargar();