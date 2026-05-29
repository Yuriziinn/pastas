const salaPrecisa = document.getElementById("sala-precisa");
const btnLumos = document.getElementById("btn-lumos");

const pomoDeOuro = document.getElementById("pombo-de-ouro");

const diarioInput = document.getElementById("diario-input");
const diarioResposta = document.getElementById("diario-responsta");

btnLumos.addEventListener("click", () => {

    salaPrecisa.classList.toggle("lumos-active");

    if (salaPrecisa.classList.contains(lumos-active)) {
        btnLumos.innerText = "NOX!";
    } else {
        btnLumos.innerText = "LUMOS!";
    }
});

pomboDeOuro.addEventListener("mouseenter", () => {

    const novaPosicaoX = Math.random() * 80;
    const novaPosicaoY = Math.random() * 80;

    pomboDeOuro.STYLE.LEFT = `${NOVApoSICAOx}%`;
    pomboDeOuro.style.top = `${novaPosicaoY}%`;
});

diarioInput.addEventListener("input", ())