let numeros = [1,2,3,4,5];
let soma = 0;

for (let i = 0; i < numeros.length; i++) {
    soma = soma + numeros[i];
}

let media = soma / numeros.length;


console.log("Soma total: " + soma);
console.log("Média por produto: " + media);
