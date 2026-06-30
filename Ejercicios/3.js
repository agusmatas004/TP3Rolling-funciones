/*
Escribir un script que simule el lanzamiento de dos dados. Hacer uso de la función Math.random para obtener números aleatorios entre 1 y 6 para cada uno de los lanzamientos de los dados. Sumar el resultado de lanzar dos dados y anotar en un array el número de apariciones de dicha suma, repitiendo 50 veces esta operación.
*/

function tirarDado() {
  return Math.floor(Math.random() * 6) + 1;
}

function simularLanzamientos(cantidad) {
  const apariciones = Array(13).fill(0);

  for (let i = 0; i < cantidad; i++) {
    const dado1 = tirarDado();
    const dado2 = tirarDado();
    const suma = dado1 + dado2;
    apariciones[suma]++;
  }

  return apariciones;
}

function mostrarResultados(apariciones) {
  console.log('Suma   Apariciones');
  for (let suma = 2; suma <= 12; suma++) {
    console.log(`${suma.toString().padEnd(5)} ${apariciones[suma]}`);
  }
}

const resultados = simularLanzamientos(50);
mostrarResultados(resultados);
