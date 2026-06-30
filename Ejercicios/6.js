/*Solicitar por pantalla al usuario ingresar el valor de los lados de un rectángulo, luego crear una función para calcular su perímetro y mostrarlo por pantalla.

La fórmula del perímetro  es p = 2*(a +b)

Ejemplo:


Input:
lado A = 24
lado B = 5

Output: 58
*/

function calcularPerimetro(ladoA, ladoB) {
  return 2 * (ladoA + ladoB);
}

const ladoA = parseFloat(prompt("Ingrese el valor del lado A del rectángulo:"));
const ladoB = parseFloat(prompt("Ingrese el valor del lado B del rectángulo:"));

const perimetro = calcularPerimetro(ladoA, ladoB);
console.log(`El perímetro del rectángulo es: ${perimetro}`);