let mensagem = " ";
let soma = 0;

for(let i = 1; i <= 10; i++) {
soma = soma + i;
mensagem += (`${soma - 1} + ${i} = ${soma}; `)
}

alert(mensagem);