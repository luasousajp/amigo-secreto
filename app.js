//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let amigos = [];

function atualizarListaAmigos() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; 

    amigos.forEach(function(nome) {
        let item = document.createElement("li");
        item.textContent = nome;
        lista.appendChild(item);
    });
}

function adicionarAmigo() {
    let input = document.getElementById("amigo");
    let nome = input.value.trim();

    if (nome !== "") {
        amigos.push(nome);        
        atualizarListaAmigos();   
        input.value = "";         
    } else {
        alert("Digite um nome válido!");
    }
}


function sortearAmigo() {
    if (amigos.length === 0) {
        alert("Adicione pelo menos um amigo antes de sortear!");
        return;
    }
    let indice = Math.floor(Math.random() * amigos.length);
    document.getElementById("resultado").innerHTML = `<li>${amigos[indice]}</li>`;
}