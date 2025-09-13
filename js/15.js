const numero1 = 20;
const numero2 = "20";

//Funcion
console.log( parseInt(numero2)); // esto es una funcion- parseInt()

//Metodo
console.log( numero1.toString() ); // .toString() es un metodo

//Funciones con parametros y argumentos
//Puedes poner paremtros por defecto
function sumar(numero1 = 0, numero2 = 0) { //numero1, numero2 son parametros
  console.log(numero1 + numero2);
}

sumar(10, 10); //Argumentos o los valores reales

const sumar2 = function (n1, n2) {
  console.log(n1 + n2);
};

sumar(5, 10);

