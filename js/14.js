//Funciones

//Declaracion

function sumar() {
  console.log(10 + 10);
}

sumar();

//Expresion de la funcion
const sumar2 = function () {
  console.log(3 + 3);
};

sumar2();

//IIFE - No se ocupa mandar a llamarlas, porque se llaman ellas mismas
(function () {
  console.log("Esto es una funcion");
})();
//Son mas usadas para proteger las variables con otros archivos, no para reutilizarlas

//Preguntas para conseguir trabajo
//JS se hace en 2 etapas
//Hoisting, dos vueltas - la primera se crean las funciones y variables, en la segunda se ejecuta el codigo

/* 
Esto no dara error:

sumar();

function sumar(){

console.log(10 + 10);

}

*/
