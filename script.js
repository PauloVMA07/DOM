let botaoIncremento = document.getElementById("botao1");
let botaoDecremento = document.getElementById("botao2");
let spanResultado = document.getElementById("resultado");

let contador = 0;

botaoIncremento.onclick = function () {

    contador++;
    spanResultado.innerHTML = contador;

}

botaoDecremento.onclick = function () {

    if (contador > 0) {
        contador--;
        spanResultado.innerHTML = contador;
    }
    else{
        alert("O contador já está em 0!");
    }
}

// Adicionar texto dinâmico
let campoEntrada = document.getElementById("input");
let textoParagrafo = document.getElementById("texto");

campoEntrada.onkeydown = function(event) {
    if(event.key == "Enter"){
        textoParagrafo.innerHTML += "<p>" + campoEntrada.value + "</p>";
        campoEntrada.value = "";
    }
}

// Contador de caracteres
let campoEntrada1 = document.getElementById("input1");
let textoParagrafo1 = document.getElementById("texto1");

campoEntrada1.oninput = function() {
    let caracteres = campoEntrada1.value;
    let regexEspacos = /\s/g;
    let textoLimpo = caracteres.replace(regexEspacos, "");
    textoParagrafo1.innerText = textoLimpo.length;
}

// Adicionar novo item 
const Formulario = document.getElementById("TipoDeLista");
const Resultado = document.getElementById("resultadoLista");

Formulario.addEventListener("submit", function(event){
    event.preventDefault();
    
    const tipoSelecionado = document.getElementById("listas").value;
    const texto = document.getElementById("campoTexto").value;

    let novaLista;

    if (tipoSelecionado === "listaOrdenada") {
        novaLista = document.createElement("ol");
    } else {
        novaLista = document.createElement("ul");
    }

    const item = document.createElement("li");
    item.textContent = texto;

    novaLista.appendChild(item);
    Resultado.appendChild(novaLista);
});

// Botão de reset
let botaoReset = document.getElementById("reset");

botaoReset.onclick = function() {
    contador = 0;
    spanResultado.innerHTML = contador;

    campoEntrada.value = "";

    textoParagrafo.innerHTML = "";

    textoParagrafo1.innerHTML = "";

    Resultado.innerHTML = "";
}