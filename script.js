let num;
let soma = 0
let cont = 0 
let media;

do { 
    num = Number(prompt("Digite um número(Digite 0 para encerar):"))
    while(isNaN(num)) {
        alert("Digite números válidos")
    }
    soma += num;
    if(num != 0) {
    cont = cont + 1;
    }
} while(num != 0);

media = soma / cont;
// o do while ele faz a condição 1 vez antes de confirir se é verdadeira ou falsa//
if(num != 0) {
    cont = cont + 1;
    }
 while(num != 0);

media = soma / cont;

alert(`O total de número digitados foi de ${cont}, a soma foi de ${soma} e a média foi de ${media}`)