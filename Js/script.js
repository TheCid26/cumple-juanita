const audio = document.getElementById("audioCumple");
const btnMusica = document.getElementById("btnMusica");
const btnVideo = document.getElementById("btnVideo");

const modal = document.getElementById("modalVideo");
const cerrarModal = document.getElementById("cerrarModal");
const video = document.getElementById("videoJuanita");

// ⭐ MÁQUINA DE ESCRIBIR
function maquinaEscribir(texto, elemento, velocidad = 40) {
    elemento.innerHTML = "";
    let i = 0;

    function escribir() {
        if (i < texto.length) {
            elemento.innerHTML += texto.charAt(i);
            i++;
            setTimeout(escribir, velocidad);
        }
    }
    escribir();
}

const textoOriginal = document.getElementById("textoMaquina").innerText;
maquinaEscribir(textoOriginal, document.getElementById("textoMaquina"));

// ⭐ GLOBOS ALEATORIOS
function crearGlobo() {
    const globo = document.createElement("div");
    globo.classList.add("globo");

    // colores combinados con el fondo rosado pastel
    const colores = ["#ff4fa3", "#ff7bbe", "#ffd1e8", "#ff94c8", "#ffb3db"];
    globo.style.background = colores[Math.floor(Math.random() * colores.length)];

    globo.style.left = Math.random() * 100 + "vw";
    globo.style.animationDuration = (6 + Math.random() * 4) + "s";

    document.getElementById("globosContainer").appendChild(globo);

    setTimeout(() => globo.remove(), 10000);
}

setInterval(crearGlobo, 500);

// ⭐ CONFETI (librería incluida desde CDN)
document.body.insertAdjacentHTML(
    "beforeend",
    `<script src="https://cdn.jsdelivr.net/npm/canvas-confetti/dist/confetti.browser.min.js"></script>`
);

// ⭐ AL REPRODUCIR MÚSICA
btnMusica.onclick = () => {
    audio.play();
};

// ⭐ ABRIR VIDEO EN MODAL
btnVideo.onclick = () => {
    modal.style.display = "block";
    audio.pause(); // Detener música
    video.play();

    // confeti especial
    confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.8 }
    });
};

// ⭐ CERRAR MODAL
cerrarModal.onclick = () => {
    modal.style.display = "none";
    video.pause();
    video.currentTime = 0;
};

// cerrar si clickea fuera
window.onclick = (e) => {
    if (e.target == modal) {
        modal.style.display = "none";
        video.pause();
        video.currentTime = 0;
    }
};
