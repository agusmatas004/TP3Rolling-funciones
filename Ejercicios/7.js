/*Escriba un script que muestre la tabla de multiplicar de un número ingresado por pantalla, 
la creación de la tabla debe ser realizada con una función y mostrar solo los resultados del 1 al 10 del número elegido por el usuario.
*/

function mostrarTablaMultiplicar(numero) {
  console.log(`Tabla de multiplicar del ${numero}:`);
  for (let i = 1; i <= 10; i++) {
    console.log(`${numero} x ${i} = ${numero * i}`);
  }
}

const numero = parseInt(prompt("Ingrese un número para ver su tabla de multiplicar:"));
if (!isNaN(numero)) {
  mostrarTablaMultiplicar(numero);
} else {
  console.log("Por favor, ingrese un número válido.");
}


