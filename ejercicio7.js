var precioOriginal = 100;
var porcentajeDescuento = 20;
var montoDescuento = precioOriginal * porcentajeDescuento / 100;
var precioFinal = precioOriginal - montoDescuento;

document.getElementById("monto-descuento").textContent = "S/ " + montoDescuento.toFixed(2);
document.getElementById("resultado").textContent = "S/ " + precioFinal.toFixed(2);
