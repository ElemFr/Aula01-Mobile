const botao = document.querySelector("#botaoContato");
const mensagem = document.querySelector("#mensagemContato");

if (botao && mensagem) {
    botao.addEventListener("click", function () {
        mensagem.textContent =
            "Veja abaixo as formas de contato da VerdeViva!";
    });
}