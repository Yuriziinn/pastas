 alincaRebelde = [ "Luke Skywaker", "Leia Organa", "Han Solo" ];
console.log("Esquadao inicial: ", alincaRebelde);
console.log("esquadrao inicial 1 pessoa", alincaRebelde[0]);

alincaRebelde.push("Chewbacca");
console.log("Reforços chegaram: ", alincaRebelde);

alincaRebelde.unshift("Lando Calrissian");
console.log("Um velho amigo se jumtou a causa: ", alincaRebelde);

alincaRebelde.pop();
console.log("Chewie foi consertar a falcon...", alincaRebelde);

alincaRebelde.shift();
console.log("Lando foi cuidar de baspin...", alincaRebelde);

/////////////////////////// OBJETO //////////////////////////////

const millenniumFalcon = {
    nome: "Millennium Falcon",
    piloto: "Han Solo",
    "ano de fabricaçao": 60
};

console.log(millenniumFalcon);

millenniumFalcon.copiloto = "Chewbacca";
console.log(millenniumFalcon.copiloto);

console.log("ano: ", millenniumFalcon['ano de fabricaçao']);

const temHyperdrive = "hyperdrive" in millenniumFalcon;
console.log(`A nave possui um hyperdrive? ${temHyperdrive}`)
const droids = [
    {nome: "R2-D2", funcao: "astromecanico"},
    {nome: "C-3P0", funcao: "protocolo"}
];

droids[0].funcao = "Heroi da alianca";
console.log("Funçao do R2-D2 atualizada: ", droids[0]);