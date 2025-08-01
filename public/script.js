// --- Configuración inicial ---
console.log("⚔ Bienvenido a Clash5Reinos ⚔");

// Aquí guardaremos las cartas del jugador
let mazoJugador = [];

// Crear Sala
document.getElementById("btnCrearSala").addEventListener("click", () => {
    const codigoSala = generarCodigoSala();
    alert(`Sala creada. Código: ${codigoSala}`);
    // Aquí iría la lógica para crear la sala real en un servidor
});

// Unirse a Sala
document.getElementById("btnUnirseSala").addEventListener("click", () => {
    const codigo = prompt("Introduce el código de la sala:");
    if (codigo) {
        alert(`Intentando unirse a la sala ${codigo}...`);
        // Aquí iría la lógica para conectarse a la sala real
    }
});

// Generar código de sala aleatorio
function generarCodigoSala() {
    return Math.random().toString(36).substr(2, 5).toUpperCase();
}

// --- Ejemplo de cartas ---
const cartasEjemplo = [
    { nombre: "Caballero", fuerza: 5, coste: 3 },
    { nombre: "Arquera", fuerza: 3, coste: 2 },
    { nombre: "Mago", fuerza: 7, coste: 5 }
];

// Mostrar cartas de ejemplo en consola
console.log("Cartas disponibles:", cartasEjemplo);
