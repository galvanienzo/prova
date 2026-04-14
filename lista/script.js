let botao = document.getElementById("botao-add");
let input = document.getElementById("input-tarefa");
let lista = document.getElementById("lista");

botao.addEventListener("click", function () {

    let texto = input.value;

    if (texto === "") return;

    let li = document.createElement("li");
    li.textContent = texto;

    const btnRemover = document.createElement("button");
    btnRemover.textContent = "Remover";

    btnRemover.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(btnRemover);
    lista.appendChild(li);
    input.value = "";
});