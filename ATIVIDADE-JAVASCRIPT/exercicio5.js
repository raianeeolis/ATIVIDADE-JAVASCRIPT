console.log("---Soma das séries---");

let termos = parseInt(prompt("Digite a quantidade de termos:"));

let numero = 0;
let soma = 0;
let serie = "";

for (let i = 1; i <= termos; i++) {
    numero = numero * 10 + 1;
    soma = soma + numero;

    if (i == 1) {
        serie = numero;
    } else {
        serie = serie + " + " + numero;
    }
}

console.log(serie);
console.log("A soma é: " + soma);