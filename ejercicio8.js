var numero = 7;
var lista = document.getElementById("tabla");

for (var i = 1; i <= 10; i++) {
  var resultado = numero * i;
  var item = document.createElement("li");
  item.innerHTML = numero + " x " + i + " = <span>" + resultado + "</span>";
  lista.appendChild(item);
}
