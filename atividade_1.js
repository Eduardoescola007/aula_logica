const prompt = require('prompt-sync')();

function menu() {
    while(true) {
        console.log ("\n----Menu do Sistema----");
        console.log ("1.Armazenas dados");
        console.log ("2.Acessar dados");
        console.log ("3.Sair");

        const opcao = prompt("Escolha uma opção: ");

        if (opcao === "3") {
        console.log("Saindo... até logo!");
        break;
    }
}