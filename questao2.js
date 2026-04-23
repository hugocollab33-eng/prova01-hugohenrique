let numeros = [1,2,3,4,5,6,7,8,9];
let filtrarpar = 0;


for (let i = 0; i < numeros.length;i++){
    if (numeros[i]% 2 !== 0){
    filtrarpar= filtrarpar +1;
    }};


    console.log("quantidade de par encontrado:" + filtrarpar);