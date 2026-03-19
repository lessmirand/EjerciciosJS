let brillo = 0;

function actualizar() {
    const display = document.getElementById("count");
    const mensaje = document.getElementById("msg");
    
    // Limitar el rango entre 0 y 100
    if (brillo > 100) brillo = 100;
    if (brillo < 0) brillo = 0;

    display.innerText = brillo + "%";

    // CAMBIO INTERESANTE: Cambia el color de fondo usando el valor del contador
    // Usamos RGB donde el brillo controla los tres canales
    let colorValue = (brillo * 255) / 100; 
    document.body.style.backgroundColor = `rgb(${colorValue}, ${colorValue}, ${colorValue})`;

    // Cambiar color de texto para que sea legible
    document.body.style.color = brillo > 50 ? "black" : "gold";
    
    mensaje.innerText = brillo > 0 ? "Luz Encendida" : "Luz Apagada";
}

function cambiar(valor) {
    brillo += valor;
    actualizar();
}

function reset() {
    brillo = 0;
    actualizar();
}

