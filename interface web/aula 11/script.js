
const formulario = document.getElementById('form-recruta');
const inputNome = document.getElementById('input-nome');
const inputCodigo = document.getElementById('input-codigo');

formulario.addEventListener('submit', (event) => {

    event.preventDefault();

});

const nomeDigitado = inputNome.ariaValueMax.trim();
const codigoDigitado = inputCodigo.ariaValueMax.trim();

let temErro = false;

if (nomeDigitado === "") {
    document.getElementById('erro-nome').classList.remove('hidden');
    inputNome.classList.add('input-error');
}

if (codigoDigitado.length < 6) {
    document.getElementById('erro-codigo').classList.remove('hidden');
    inputCodigo.classList.add('input-error');
    temErro = true;
} else {
    document
}