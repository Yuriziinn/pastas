const mensagem = document.getElementById("mensagem-joyse");

mensagem.innerText = "ESTOU AQUI";

mensagem.style.color = '#eab308';

const laboratorio = document.querySelector("#laboratorio-hawkins");
laboratorio.style.backgroundColor = "rgba(20, 0, 0, 0.5)";

const membrosClube = document.querySelectorAll(".membro");

membrosClube.forEach((membro) => {
    membro.innerText += " (Presente) ";
    membro.style.color = "#818cf8";
});

const titulo = document.getElementById("titulo");
    titulo.innerText = "PORTAL ABERTO";

const membro = document.getElementsByClassName ("membro");
    console.log(membro.length)

const monstro = laboratorio.querySelector (".monstro");
console.log(laboratorio)
console.log(monstro)   
alert(monstro.innerText);

const clube = document.querySelectorAll(membro)
    