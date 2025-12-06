function tabuada() {
  let num = document.getElementById("txtNumero");
  let listaTabuada = document.getElementById("selTabuada");

  if (num.value.length == 0) {
    window.alert("Por favor, digite um número!");
    return;
  }
  let numero = Number(num.value);

  let contador = 1;
  listaTabuada.innerHTML = "";

  while (contador <= 10) {
    let item = document.createElement("option");
    item.text = `${numero} x ${contador} = ${numero * contador}`;
    item.value = `tab${contador}`;
    item.value = `tab${contador}`;
    listaTabuada.appendChild(item);
    contador++;
  }
}
