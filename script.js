document.getElementById("btn").addEventListener("click", function() {
    
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);

    if (isNaN(n1) || isNaN(n2)) {
        document.getElementById("resultado").innerText = "Digite valores válidos!";
        return;
    }

    let soma = n1 + n2;

    // cria elemento
    let p = document.createElement("p");
    p.innerText = "Resultado: " + soma;

    let resultadoDiv = document.getElementById("resultado");

    // limpa antes de adicionar
    resultadoDiv.innerHTML = "";
    resultadoDiv.appendChild(p);
});