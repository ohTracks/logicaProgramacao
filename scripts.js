function ePositivo() {
  let num1 = (document.getElementById("num")).value;
  if (num1 > 0) {
    document.getElementById("resultadoPositivo").textContent = "Resultado: Positivo";
  } else {
    document.getElementById("resultadoPositivo").textContent = "Resultado: Negativo";
  }
}

function autenticadorIdade(){
    let idade = (document.getElementById("idade")).value;
    if (idade >= 18) {
        document.getElementById("acesso").textContent = "Acesso: Liberado"
    } else {
        document.getElementById("acesso").textContent = "Acesso: Negado"
    }
}

function notaEscolar(){
    let nota = (document.getElementById("notaEscolar")).value;
    if (nota > 10) {
        document.getElementById("aprovacao").textContent = "Nota inválida, digite uma nota válida"
    } else if (nota >= 9) {
        document.getElementById("aprovacao").textContent = "Parabéns! Aprovado"
    } else if (nota >= 7) {
        document.getElementById("aprovacao").textContent = "Aprovado"
    } else if (nota >= 5) {
        document.getElementById("aprovacao").textContent = "Estude mais! Recuperação"
    } else {
        document.getElementById("aprovacao").textContent = "Reprovado"
    }
}