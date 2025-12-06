let numero = [5, 8, 2, 9, 3];
let tamanho;
console.log(numero);

numero.push(7);
numero[1] = 9;
tamanho = numero.length;

console.log(numero);
console.log(tamanho);

numero.sort();
console.log(numero);

for (let i = 0; i < tamanho; i++) {
  console.log(numero[i]);
}

for (let i in numero) {
  console.log(numero[i]);
}

let pos = numero.indexOf(9);
console.log(pos);
