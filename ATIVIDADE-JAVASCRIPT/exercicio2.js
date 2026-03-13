console.log("---Jogo pedra, papel, tesoura---");

let opcoes = ["pedra", "papel", "tesoura"];

let jogador = prompt("Escolha: pedra, papel ou tesoura");

let numero = Math.floor(Math.random() * 3);
let computador = opcoes[numero];

console.log("Jogador escolheu: " + jogador);
console.log("Computador escolheu: " + computador);

if (jogador == computador) {
    console.log("Empate");
} else if (
    (jogador == "pedra" && computador == "tesoura") ||
    (jogador == "papel" && computador == "pedra") ||
    (jogador == "tesoura" && computador == "papel")
) {
    console.log("Você ganhou!");
} else {
    console.log("Computador ganhou");
}