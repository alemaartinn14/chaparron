// Cadena de bloques de la página Blockchain: se rompe si alguien cambia un dato
const DATOS = [
  "Póliza: 2.000 € si llueve más de 5 mm",
  "Oráculo: han caído 12 mm",
  "Contrato: 12 es mayor que 5, pagar 2.000 €",
  "Cliente: ha recibido 2.000 €"
];

const contenedor = document.querySelector("#cadena");
const estado = document.querySelector("#estado");
const restaurar = document.querySelector("#restaurar");

let bloques = [];  // cada bloque: { datos, anterior, hash }

// Calcula el SHA-256 de un texto. El navegador ya sabe hacerlo.
// Tarda un poco, por eso es "async" y se espera el resultado con "await"
async function calcularHash(texto) {
  const bytes = new TextEncoder().encode(texto);
  const resultado = await crypto.subtle.digest("SHA-256", bytes);
  // Pasa cada byte a dos cifras hexadecimales y las une
  return Array.from(new Uint8Array(resultado))
    .map(function (byte) { return byte.toString(16).padStart(2, "0"); })
    .join("");
}

// Crea la cadena original: cada bloque guarda el hash del anterior
async function crearCadena() {
  const nuevos = [];
  let anterior = "0";  // el primer bloque no tiene anterior
  for (const datos of DATOS) {
    const hash = await calcularHash(anterior + datos);
    nuevos.push({ datos: datos, anterior: anterior, hash: hash });
    anterior = hash;
  }
  bloques = nuevos;
  dibujar();
  comprobar();
}

// Escribe los bloques en la página
function dibujar() {
  contenedor.innerHTML = "";
  bloques.forEach(function (bloque, i) {
    const caja = document.createElement("div");
    caja.className = "eslabon";
    caja.innerHTML =
      '<label for="dato' + i + '">Bloque ' + (i + 1) + '</label>' +
      '<textarea id="dato' + i + '" rows="3"></textarea>' +
      '<dl><dt>Hash del bloque anterior</dt><dd>' + bloque.anterior.slice(0, 16) + '</dd>' +
      '<dt>Hash guardado</dt><dd>' + bloque.hash.slice(0, 16) + '</dd>' +
      '<dt>Hash calculado ahora</dt><dd class="actual"></dd></dl>' +
      '<p class="veredicto"></p>';
    const campo = caja.querySelector("textarea");
    campo.value = bloque.datos;
    campo.addEventListener("input", function () {
      bloque.datos = campo.value;
      comprobar();
    });
    contenedor.appendChild(caja);
  });
}

// Recalcula los hashes. Si uno no coincide, falla ese bloque y todos los siguientes
async function comprobar() {
  const cajas = contenedor.children;
  let anterior = "0";
  let primerRoto = 0;  // 0 significa que ninguno está roto

  for (let i = 0; i < bloques.length; i++) {
    const actual = await calcularHash(anterior + bloques[i].datos);
    const valido = actual === bloques[i].hash;
    if (!valido && primerRoto === 0) primerRoto = i + 1;

    cajas[i].querySelector(".actual").textContent = actual.slice(0, 16);
    cajas[i].querySelector(".veredicto").textContent = valido ? "Válido" : "No válido";
    cajas[i].classList.toggle("roto", !valido);
    anterior = actual;
  }

  if (primerRoto === 0) {
    estado.textContent = "La cadena es válida: nadie ha tocado nada.";
  } else {
    estado.textContent = "Cadena rota: alguien ha cambiado el bloque " + primerRoto + ".";
  }
}

restaurar.addEventListener("click", crearCadena);
crearCadena();
