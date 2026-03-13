let numeroSecreto = Math.floor(Math.random() * 20) + 1;

let palpite = 0;

console.log("---Jogo de adivinhação---");
console.log("Tente adivinhar o número secreto entre 1 a 20");

while (palpite != numeroSecreto) {

    palpite = parseInt(prompt("Digite um número entre 1 e 20: "));

    if (palpite > numeroSecreto) {
        console.log("O número secreto é menor");
    }
    else if (palpite < numeroSecreto) {
        console.log("O número secreto é maior");
    }
    else {
        console.log("Você acertou!");
    }

}