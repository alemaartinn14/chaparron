// Pluviómetro de la portada: compara la lluvia con el límite del contrato
const LIMITE = 5;   // milímetros acordados
const MAXIMO = 20;  // milímetros que caben en el dibujo

const control = document.querySelector("#lluvia");
const agua = document.querySelector("#agua");
const mm = document.querySelector("#mm");
const resultado = document.querySelector("#resultado");

function actualizar() {
  const lluvia = Number(control.value);
  mm.textContent = lluvia;
  agua.style.height = (lluvia / MAXIMO) * 100 + "%";

  if (lluvia > LIMITE) {
    resultado.textContent = "Límite superado: cobras 2.000 €.";
  } else {
    resultado.textContent = "No hay pago: sigue la fiesta.";
  }
}

control.addEventListener("input", actualizar);
actualizar();
