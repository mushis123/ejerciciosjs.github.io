var numeros = [4, 7, 10, 13, 16, 21];
var contadorPares = 0;
var paresEncontrados = [];

for (var i = 0; i < numeros.length; i++) {
  if (numeros[i] % 2 === 0) {
    contadorPares++;
    paresEncontrados.push(numeros[i]);
  }
}

document.getElementById("pares-lista").textContent = paresEncontrados.join(", ");
document.getElementById("resultado").textContent = contadorPares;
