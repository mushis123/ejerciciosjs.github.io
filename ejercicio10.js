var promedio = 17;
var nivel;

if (promedio < 11) {
  nivel = "Bajo";
} else if (promedio < 14) {
  nivel = "Regular";
} else if (promedio < 17) {
  nivel = "Bueno";
} else {
  nivel = "Excelente";
}

document.getElementById("resultado").textContent = nivel;
document.getElementById("escala").textContent =
  "Escala: Bajo (0–10) · Regular (11–13) · Bueno (14–16) · Excelente (17–20)";
