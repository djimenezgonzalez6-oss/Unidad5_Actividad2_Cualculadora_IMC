// Calculadora de IMC

var formulario = document.getElementById("formulario");
var campoEstatura = document.getElementById("estatura");
var campoPeso = document.getElementById("peso");

// Esta función calcula el IMC y muestra el resultado
function calcular() {
  var estatura = parseFloat(campoEstatura.value);
  var peso = parseFloat(campoPeso.value);
  var valido = true;

  // Limpiar mensajes anteriores
  document.getElementById("errorEstatura").innerHTML = "";
  document.getElementById("errorPeso").innerHTML = "";

  // Validar estatura
  if (isNaN(estatura)) {
    document.getElementById("errorEstatura").innerHTML = "Ingresa la estatura usando solo números.";
    valido = false;
  } else if (estatura <= 0 || estatura > 2.5) {
    document.getElementById("errorEstatura").innerHTML = "La estatura debe estar en metros (entre 0.5 y 2.5).";
    valido = false;
  }

  // Validar peso
  if (isNaN(peso)) {
    document.getElementById("errorPeso").innerHTML = "Ingresa el peso usando solo números.";
    valido = false;
  } else if (peso <= 0 || peso > 500) {
    document.getElementById("errorPeso").innerHTML = "El peso debe estar entre 1 y 500 kg.";
    valido = false;
  }

  // Si algo está mal, ocultamos el resultado y salimos
  if (valido == false) {
    document.getElementById("resultado").style.display = "none";
    return;
  }

  // Fórmula del IMC
  var imc = peso / (estatura * estatura);

  // Interpretación
  var texto = "";
  if (imc < 18.5) {
    texto = "Bajo peso";
  } else if (imc < 25) {
    texto = "Peso saludable";
  } else if (imc < 30) {
    texto = "Sobrepeso";
  } else {
    texto = "Obesidad";
  }

  // Mostrar resultado
  document.getElementById("imc").innerHTML = imc.toFixed(1);
  document.getElementById("interpretacion").innerHTML = texto;
  document.getElementById("resultado").style.display = "block";
}

// Al dar clic en el botón
formulario.addEventListener("submit", function (e) {
  e.preventDefault();
  calcular();
});

// Cada que se escribe en un campo
campoEstatura.addEventListener("input", calcular);
campoPeso.addEventListener("input", calcular);
