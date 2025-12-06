function contar() {
  let primeiroNumero = window.document.getElementById("primeiro");
  let segundoNumero = window.document.getElementById("segundo");
  let passo = window.document.getElementById("passo");
  let resultado = window.document.getElementById("resultado");

  if (
    primeiroNumero.value.length == 0 ||
    segundoNumero.value.length == 0 ||
    passo.value.length == 0
  ) {
    window.alert("[ERRO] Faltam dados!");
    resultado.innerHTML = "Impossível contar!";
  } else {
    resultado.innerHTML = "Contando: <br>";
    let inicio = Number(primeiroNumero.value);
    let fim = Number(segundoNumero.value);
    let passoValor = Number(passo.value);

    if (passoValor <= 0) {
      window.alert("Passo inválido! Considerando PASSO 1");
      passoValor = 1;
    }

    if (inicio < fim) {
      // Contagem crescente
      for (let c = inicio; c <= fim; c += passoValor) {
        resultado.innerHTML += ` ${c} \u{1F449}`;
      }
    } else {
      // Contagem decrescente
      for (let c = inicio; c >= fim; c -= passoValor) {
        resultado.innerHTML += ` ${c} \u{1F449}`;
      }
    }
    resultado.innerHTML += `\u{1F3C1}`;
  }
}
