/*Crear un script que solicite al usuario mediante un prompt el nombre de ciudades y almacenarlas en un arreglo, cuando el usuario selecciona cancelar se debe mostrar el arreglo generado, luego realizar las siguientes acciones:

Mostrar la longitud del arreglo.
Mostrar en el documento web los ítems de las posiciones primera, tercera y última.
Añade en última posición la ciudad de París.
Escribe por pantalla el elemento que ocupa la segunda posición.
Sustituye el elemento que ocupa la segunda posición por la ciudad de 'Barcelona'.
Ejemplo:
Input:
[‘Nueva York, Estados Unidos’, ‘Barcelona, España’, ‘Tokio, Japón’, ‘Londres, Reino Unido’, ‘Roma, Italia’, ‘Pekín, China’, ‘Río de Janeiro, Brasil’, ‘Ámsterdam,
 Países Bajos’, ‘Sídney, Australia’, ‘El Cairo, Egipto’]
Output:
El arreglo de ciudades tiene 10 elementos
-elemento 1er posicion: Nueva York, Estados Unidos
-elemento 3er posicion: Tokio, Japón
-elemento ultima posicion: El Cairo, Egipto
-elemento ultima posicion: París
ARREGLO DE CIUDADES:
-Elemento: Nueva York, Estados Unidos
-elemento: Barcelona, España
-elemento: Tokio, Japón
-elemento: Londres, Reino Unido
*/

let ciudades = [];

function mostrarEnDocumento(texto) {
  const elemento = document.createElement("p");
  elemento.textContent = texto;
  document.body.appendChild(elemento);
}

function solicitarCiudades() {
    let ciudad;
    do {
        ciudad = prompt("Ingrese el nombre de una ciudad (o haga clic en Cancelar para terminar):");
        if (ciudad !== null) {
            ciudades.push(ciudad);
        }
    } while (ciudad !== null);

    if (ciudades.length === 0) {
      mostrarEnDocumento("No se ingresó ninguna ciudad.");
      return;
    }

    mostrarEnDocumento(`El arreglo de ciudades tiene ${ciudades.length} elementos`);

    mostrarEnDocumento(`-elemento 1er posicion: ${ciudades[0]}`);
    mostrarEnDocumento(`-elemento 3er posicion: ${ciudades[2] ?? "No existe"}`);
    mostrarEnDocumento(`-elemento ultima posicion: ${ciudades[ciudades.length - 1]}`);

    ciudades.push("París");

    mostrarEnDocumento(`-elemento 2do posicion: ${ciudades[1]}`);

    ciudades[1] = "Barcelona, España";

    mostrarEnDocumento("ARREGLO DE CIUDADES:");
    for (let i = 0; i < ciudades.length; i++) {
        mostrarEnDocumento(`-Elemento: ${ciudades[i]}`);
    }
}

solicitarCiudades();