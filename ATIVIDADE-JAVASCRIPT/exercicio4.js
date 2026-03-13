console.log("---Triângulo de asteriscos---");

let linhas = parseInt(prompt("Digite o número de linhas do triângulo: "));

for (let i = 1; i <= linhas; i++) {
    let estrelas = "";
    
    for (let j = 1; j <= i; j++) {
        estrelas = estrelas + "*";
    }
    console.log(estrelas);
}