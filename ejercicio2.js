// Conectamos los botones
const display = document.getElementById("count");
document.getElementById("btnPlus").addEventListener("click", () => { count++; updateCount(); });
document.getElementById("btnMinus").addEventListener("click", () => { if(count > 0) count--; updateCount(); });
document.getElementById("btnReset").addEventListener("click", () => { count = 0; updateCount(); });
document.getElementById("btnSave").addEventListener("click", () => localStorage.setItem("valor", count));
document.getElementById("btnLoad").addEventListener("click", () => { 
    let saved = localStorage.getItem("valor");
    if (saved) { count = Number(saved); updateCount(); }
});

let count = 0;

function updateCount() {
    display.innerHTML = count;

    // EL CAMBIO SIMPLE: 
    // 1. El tamaño del texto sube con el número
    display.style.fontSize = (20 + count * 2) + "px";

    // 2. Si el número es mayor a 10, se pone rojo, si no, negro
    if (count > 10) {
        display.style.color = "red";
    } else {
        display.style.color = "black";
    }
}

// Ejecutar al cargar para mostrar el 0 inicial
updateCount();