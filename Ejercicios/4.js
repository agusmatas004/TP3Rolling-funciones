/* Escribir el código de una función a la que se pasa como parámetro un número entero y devuelve como resultado una cadena de 
texto que indica si el número es par o impar. Mostrar por pantalla el resultado devuelto por la función.
*/

function esParOImpar(numero) {
  if (numero % 2 === 0) {
    return "par";
  } else {
    return "impar";
  }
}

const entrada = prompt("Ingresa un número entero:");
const numero = parseInt(entrada, 10);

if (Number.isNaN(numero)) {
  console.log("No ingresaste un número válido.");
} else {
  const resultado = esParOImpar(numero);
  console.log(`El número ${numero} es ${resultado}`);
}