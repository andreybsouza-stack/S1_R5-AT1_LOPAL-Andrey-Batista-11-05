let mensagem = " ";
let Tabuada 
tabuada = Number(prompt("Digite o número da tabuada desejada"));
let nun;

for(let i = 1; i <= 10; i++) {
nun = tabuada * i;
mensagem += (`${tabuada} x ${i} = ${nun};     `)
}

alert(mensagem)