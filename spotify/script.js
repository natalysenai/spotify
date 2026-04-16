function adicionar() {
    let titulo = document.getElementById("titulo").value;
    let artista = document.getElementById("artista").value;
    let imagem = document.getElementById("imagem").value;

    if (!titulo || !artista) {
        alert("Preencha tudo!");
        return;
    }

    let lista = document.querySelector(".songs");

    lista.innerHTML += `
        <div class="music-card" onclick="tocar(this)">
            <img src="${imagem}">
            <div class="music-play-btn">
                <i class="fa-solid fa-circle-play"></i>
            </div>
            <div class="img-title">${titulo}</div>
            <div class="img-description">${artista}</div>
        </div>
    `;

    document.getElementById("titulo").value = "";
    document.getElementById("artista").value = "";
}

/* 🎧 simular tocar música */
function tocar(el) {
    let titulo = el.querySelector(".img-title").innerText;
    let artista = el.querySelector(".img-description").innerText;
    let imagem = el.querySelector("img").src;

    document.querySelector(".img-title-info").innerText = titulo;
    document.querySelector(".img-des-info").innerText = artista;
    document.querySelector(".player-bar img").src = imagem;
}