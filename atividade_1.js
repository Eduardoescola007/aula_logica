const prompt = require("prompt-sync")();

let alunos = [];
let opcao = 0;

while (opcao !== 3) {

    console.log("\n------------------------------------------");
    console.log("1 - Inserir dados do aluno(a)");
    console.log("2 - Acessar dados do aluno(a)");
    console.log("3 - Finalizar o programa");

    opcao = Number(prompt("Escolha uma opção: "));

    while (opcao !== 1 && opcao !== 2 && opcao !== 3) {
        console.log("Opção inválida!");
        opcao = Number(prompt("Por favor, digite novamente: "));
    }
    console.log("------------------------------------------");

    if (opcao === 1) {

        console.log("\n------------------------------------------");
        let nome = prompt("Digite o nome do aluno(a): ");
        let quantidade = Number(prompt("Digite a quantidade de notas do aluno(a): "));

        let soma = 0;

        for (let i = 0; i < quantidade; i++) {
            let nota = Number(prompt((i + 1) + "ª nota: "));
            soma = soma + nota;
        }

        let media = soma / quantidade;

        let aluno = {
            nome: nome,
            media: media
        };

        alunos.push(aluno);

        console.log("Aluno(a) cadastrado com sucesso!");
        console.log("------------------------------------------");

    } 
    else if (opcao === 2) {

        console.log("\n------------------------------------------");

        let busca = prompt("Digite o nome do aluno(a): ");
        let encontrado = false;

        for (let i = 0; i < alunos.length; i++) {

            if (alunos[i].nome === busca) {
                console.log("Nome:", alunos[i].nome);
                console.log("Média:", alunos[i].media.toFixed(1));

                if (alunos[i].media >= 7) {
                    console.log("Status: Aprovado");
                } else {
                    console.log("Status: Reprovado");
                }

                encontrado = true;
            }

        }

        if (encontrado === false) {
            console.log("Este aluno(a) não consta no sistema!");
        }

        console.log("------------------------------------------");

    } 
    else if (opcao === 3) {

        console.log("\n------------------------------------------");
        console.log("Programa encerrado!");
        console.log("------------------------------------------");

    }

}