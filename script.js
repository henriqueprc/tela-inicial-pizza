let formulario = document.querySelector("#formPedido");

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    let nome = document.querySelector("#nome").value;
    let email = document.querySelector("#email").value;

    alert(
        "Pedido Recebido!\n" +
        "Nome: " + nome + "\n" +
        "Email: " + email
    );
});
let botao = document.querySelector("#botao");
botao.style.backgroundColor = "blue";

botao.addEventListener("mouseover", function () {
    botao.style.backgroundColor = "green";
});

botao.addEventListener("mouseout", function () {
    botao.style.backgroundColor = "blue";
});

