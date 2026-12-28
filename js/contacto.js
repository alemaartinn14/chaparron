// Validación del formulario de contacto. No se envía ni se guarda nada.
const formulario = document.querySelector("#form-contacto");
const confirmacion = document.querySelector("#confirmacion");

// Muestra el error de un campo, o lo borra si el texto está vacío
function mostrarError(id, texto) {
  document.querySelector("#error-" + id).textContent = texto;
  document.querySelector("#" + id).setAttribute("aria-invalid", texto !== "");
}

// Devuelve el error de cada campo, o "" si está bien
function comprobar(id) {
  const campo = document.querySelector("#" + id);
  const valor = campo.value.trim();

  if (id === "nombre" && valor.length < 2) return "Escribe tu nombre.";
  // algo + @ + algo + punto + algo, sin espacios
  if (id === "correo" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) return "Escribe un correo válido, como ana@ejemplo.com.";
  if (id === "motivo" && valor === "") return "Elige un motivo.";
  // Opcional: si se escribe, 9 cifras que empiecen por 6, 7, 8 o 9
  if (id === "telefono" && valor !== "" && !/^[6-9][0-9]{8}$/.test(valor.replaceAll(" ", ""))) return "Escribe un teléfono de 9 cifras, como 612 345 678.";
  if (id === "mensaje" && valor.length < 10) return "Escribe un mensaje de al menos 10 caracteres.";
  if (id === "privacidad" && !campo.checked) return "Marca la casilla para continuar.";
  return "";
}

const campos = ["nombre", "correo", "telefono", "motivo", "mensaje", "privacidad"];

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();  // evita que la página se recargue
  confirmacion.textContent = "";
  let primerError = null;

  for (const id of campos) {
    const error = comprobar(id);
    mostrarError(id, error);
    if (error !== "" && primerError === null) primerError = id;
  }

  if (primerError !== null) {
    document.querySelector("#" + primerError).focus();
    return;
  }

  const nombre = document.querySelector("#nombre").value.trim();
  formulario.reset();
  confirmacion.textContent = "Gracias, " + nombre + ". El formulario es correcto. Como es una demostración, el mensaje no se ha enviado a nadie.";
});

// Al corregir un campo, su error desaparece
for (const id of campos) {
  document.querySelector("#" + id).addEventListener("input", function () {
    if (comprobar(id) === "") mostrarError(id, "");
  });
}
