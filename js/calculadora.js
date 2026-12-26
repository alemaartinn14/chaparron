// Calculadora y simulación de la página de producto.
// ATENCIÓN: las probabilidades son inventadas, solo sirven para la demostración.

// Probabilidad de que un día llueva más de 2 mm (0.10 significa 10 %)
const PROBABILIDAD = {
  badajoz: { primavera: 0.12, verano: 0.02, otono: 0.15, invierno: 0.17 },
  bilbao:  { primavera: 0.28, verano: 0.18, otono: 0.31, invierno: 0.33 },
  madrid:  { primavera: 0.14, verano: 0.04, otono: 0.15, invierno: 0.14 },
  sevilla: { primavera: 0.11, verano: 0.01, otono: 0.14, invierno: 0.17 }
};

// Cuanto más alto es el límite, menos probable es superarlo
const FACTOR_LIMITE = { 2: 1, 5: 0.6, 10: 0.3 };

const MARGEN = 1.25;       // 25 % para gastos y beneficio
const PRECIO_MINIMO = 20;  // euros

const ciudad = document.querySelector("#ciudad");
const epoca = document.querySelector("#epoca");
const limite = document.querySelector("#limite");
const cobertura = document.querySelector("#cobertura");
const errorCobertura = document.querySelector("#error-cobertura");
const precio = document.querySelector("#precio");
const simular = document.querySelector("#simular");
const registro = document.querySelector("#registro");
const formulario = document.querySelector("#form-calculadora");

function euros(cantidad) {
  return cantidad.toLocaleString("es-ES", { useGrouping: "always" }) + " €";
}

function calcularPrecio() {
  registro.innerHTML = "";  // la simulación anterior ya no sirve
  const dinero = Number(cobertura.value);
  const valido = dinero >= 500 && dinero <= 20000;

  cobertura.setAttribute("aria-invalid", !valido);
  simular.disabled = !valido;
  if (!valido) {
    errorCobertura.textContent = "Escribe una cantidad entre 500 y 20.000 €.";
    precio.textContent = "–";
    return;
  }
  errorCobertura.textContent = "";

  // precio = dinero asegurado x probabilidad de pagar x margen
  const riesgo = PROBABILIDAD[ciudad.value][epoca.value] * FACTOR_LIMITE[limite.value];
  const total = Math.max(PRECIO_MINIMO, Math.round(dinero * riesgo * MARGEN));
  precio.textContent = euros(total);
}

function anotar(texto) {
  const linea = document.createElement("li");
  linea.textContent = texto;
  registro.appendChild(linea);
}

function simularEvento() {
  registro.innerHTML = "";
  // Número al azar entre 0 y 20. En la realidad lo daría el oráculo
  const lluvia = Math.floor(Math.random() * 21);
  const maximo = Number(limite.value);

  anotar("El oráculo informa: han caído " + lluvia + " mm.");
  if (lluvia > maximo) {
    anotar("El contrato compara: " + lluvia + " es mayor que " + maximo + ".");
    anotar("Pago ordenado: " + euros(Number(cobertura.value)) + ".");
  } else {
    anotar("El contrato compara: " + lluvia + " no es mayor que " + maximo + ".");
    anotar("No hay pago. El contrato termina.");
  }
}

formulario.addEventListener("input", calcularPrecio);
formulario.addEventListener("submit", function (evento) { evento.preventDefault(); });
simular.addEventListener("click", simularEvento);
calcularPrecio();
