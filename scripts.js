function ePositivo() {
  let num1 = document.getElementById("num").value;
  if (num1 > 0) {
    document.getElementById("resultadoPositivo").textContent =
      "Resultado: Positivo";
  } else {
    document.getElementById("resultadoPositivo").textContent =
      "Resultado: Negativo";
  }
}

function autenticadorIdade() {
  let idade = document.getElementById("idade1").value;
  if (idade >= 18) {
    document.getElementById("acesso").textContent = "Acesso: Liberado";
  } else {
    document.getElementById("acesso").textContent = "Acesso: Negado";
  }
}

function notaEscolar() {
  let nota = document.getElementById("notaEscolar").value;
  if (nota > 10) {
    document.getElementById("aprovacao").textContent =
      "Nota inválida, digite uma nota válida";
  } else if (nota >= 9) {
    document.getElementById("aprovacao").textContent = "Parabéns! Aprovado";
  } else if (nota >= 7) {
    document.getElementById("aprovacao").textContent = "Aprovado";
  } else if (nota >= 5) {
    document.getElementById("aprovacao").textContent =
      "Estude mais! Recuperação";
  } else {
    document.getElementById("aprovacao").textContent = "Reprovado";
  }
}

function nomeESenha() {
  const nome = document.getElementById("nome1").value.trim;
  const senha = document.getElementById("senha1").value.trim;

  if (nome != senha) {
    document.getElementById("login").textContent = "Log in efetuado";
  } else {
    document.getElementById("login").textContent =
      "A senha deve ser diferente do nome";
  }
}

function validarPerfil() { // ai-assisted
  const nome = document.getElementById("nome").value.trim();
  const idade = Number(document.getElementById("idade").value);
  const salario = document.getElementById("salario").value;
  const genero = document.getElementById("genero").value;
  const saida = document.getElementById("perfilValido");

  if (nome.length < 3) {
    saida.textContent = "Nome deve ter pelo menos 3 caracteres.";
    return;
  }

  if (idade < 18) {
    saida.textContent = "Idade deve ser de pelo menos 18 anos.";
    return;
  }

  saida.textContent = `Olá ${nome}, você tem ${idade} anos, gênero ${genero} e ganha ${salario}.`;
}

