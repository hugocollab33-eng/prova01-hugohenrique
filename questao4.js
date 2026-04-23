let texto = "LionsDev".toLowerCase();
let vogais = "aeiou";
let contadorConsoantes = 0;

for (let i = 0; i < texto.length; i++) {
    let caractere = texto[i];
    

    if (caractere >= 'a' && caractere <= 'z') {
        if (!vogais.includes(caractere)) {
            contadorConsoantes = contadorConsoantes + 1;
        }
    }
}

console.log("Total de consoantes: " + contadorConsoantes);


