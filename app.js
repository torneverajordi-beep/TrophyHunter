// Configuración de la API (Referencia)
const API_URL = "https://m.np.playstation.com/api/trophy/v1/users/";

function buscarUsuario() {
    const id = document.getElementById('psnID').value;
    if (!id) {
        alert("Por favor, escribe un PSN ID");
        return;
    }

    // Simulando respuesta de la API
    console.log("Conectando con la API de PlayStation para: " + id);
    
    // Actualizar Interfaz con datos de ejemplo
    document.getElementById('displayID').innerText = id;
    document.getElementById('userLevel').innerText = "Nivel 342";
    document.getElementById('p-count').innerText = "24";
    document.getElementById('g-count').innerText = "145";
    document.getElementById('s-count').innerText = "430";
    document.getElementById('b-count').innerText = "1,200";

    actualizarTablas();
}

function actualizarTablas() {
    const baseBody = document.getElementById('puntosBaseBody');
    const rarityBody = document.getElementById('puntosRarezaBody');

    // Datos ficticios para ver el diseño estilo Leaders
    const usuariosEjemplo = [
        { rank: 1, name: "Hakoom", pts: "450,200", rarity: "1,400,500" },
        { rank: 2, name: "RoughDawg4", pts: "448,150", rarity: "1,390,200" },
        { rank: 3, name: "TuUsuario", pts: "85,400", rarity: "320,150" }
    ];

    baseBody.innerHTML = "";
    rarityBody.innerHTML = "";

    usuariosEjemplo.forEach(user => {
        baseBody.innerHTML += `<tr><td>${user.rank}</td><td>${user.name}</td><td>${user.pts}</td></tr>`;
        rarityBody.innerHTML += `<tr><td>${user.rank}</td><td>${user.name}</td><td>${user.rarity}</td></tr>`;
    });
}

// Cargar tablas al iniciar
window.onload = actualizarTablas;