let lista =[5,10,15,30,55,70,95];
let maior = lista[0];


for (let i = 1; i < lista.length; i++){
    if(lista[i] > maior){
        maior = lista[i];
    }
}

console.log("O maior valor é:" + maior);