//Arrays - Arreglos

//Ejemplo un carrito de compras - Un listado de amigos - los me gusta

const numeros = [10, 20, 30 , 40, 50];

//console.log(numeros);
//console.table(numeros); //Te los tira en una tabla

const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo'];
//console.table(meses);

//se pueden almacenar varios tipos de datos
const arreglo = ["Hola", 10, true, "si", null, {nombre: "Alexander", trabajo: "Programador"}, [1, 2, 3]];

//Acceder a los valores de un arreglo
//console.log(numeros[4]);

//Conocer la extension de un arreglo
//console.log(meses.length);

//Para recorrer arreglos - son iteraciones
//numeros.forEach( function(numero) {
  //  console.log(numero);
//})

//Metodos para los Arrays

numeros[5] = 60; //crear un nuevo valor en el array pero no es muy comun

//lo mejor es push para agregar si debes modificar - agrega al final
numeros.push(60);
numeros.push(70, 80, 90);

//unshift -agregar al inicio
numeros.unshift(-10, -20, -30);

//eliminar elementos de un arreglo
//meses.pop(); //elimina el ultimo
//meses.shift(); //elimina el primero

//eliminar algo en medio
meses.splice(2, 1); //(la posicion, cuanto eliminar)

// Rest Operator o Spread Operator - no cambiar el original sino crear nuevo
//simula el push
const nuevoArreglo = [...meses, 'Junio']; //mejor visto hoy en dia
//simula el shift
const nuevoArreglo1 = ['Junio', ...meses];



