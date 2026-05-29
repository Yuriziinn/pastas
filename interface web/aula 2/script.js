 const n1 = Number(prompt("Digite o primeiro número: "))
 const n2 = Number(prompt("Digite o segundo número: "))
 const operacao = prompt("Digite a operação q vc dezeja: ")



   if (operacao === "+") {
    adicao() 
 } else if (operacao === "-") {
    menos()
 } else if (operacao === "x") {
    veses()
 } else if (operacao === "/") {
    dicisao()
 } else {
    console.log("Operação invalida!!!")
 }

//////////////////////////

function adicao(a, b) {
    console.log("A resposta é: ", n1 + n2)
}

function menos() {
    console.log("A resposta é: ", n1 - n2)
}

function veses() {
    console.log("A resposta é: ", n1 * n2)
}

function divisao() {
    console.log("A resposta é: ", n1 / n2)
}
