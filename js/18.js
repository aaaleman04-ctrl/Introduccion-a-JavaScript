//Arrow Functions - Funciones de Flecha

//En la declaracion de la funcion no puede usar Arrow Function
//La puedes utilizar en Expresion de la funcion

//Tambien funcina en los Array Methods

//Arrow Functions
const sumar = (n1, n2) => console.log(n1 + n2);

sumar(5, 10);

//No es necesario las llave
//Cuando hay un solo parametro no es necesario los parentesis
const aprendiendo = (tecnologia) => console.log(`Aprendiendo ${tecnologia}`);

aprendiendo("JavaScript");

//Array Methods

const meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo"];

const carrito = [
  { nombre: "Monitor 20 Pulgadas", precio: 500 },
  { nombre: "Television 50 Pulgadas", precio: 700 },
  { nombre: "Tablet", precio: 300 },
  { nombre: "Audifonos", precio: 200 },
  { nombre: "Teclado", precio: 50 },
  { nombre: "Celular", precio: 500 },
  { nombre: "Bocinas", precio: 300 },
  { nombre: "Laptop", precio: 800 },
];

//forEach - para ver si existe un elemento dentro del array
meses.forEach((mes) => {
  if (mes == "Marzo") {
    console.log("Marzo si existe");
  }
});

let resultado;
//cuando hay arreglos de objetos debes usar some
resultado = carrito.some((producto) => producto.nombre === "Celular");

//Reduce para sumar numeros de un objeto dentro del array
resultado = carrito.reduce((total, producto) => total + producto.precio, 0);

//console.log(resultado);

//Filter es el mas util de todos, se busca dentro del array
resultado = carrito.filter((producto) => producto.precio > 400);

resultado = carrito.filter((producto) => producto.precio != "Celular");

console.log(resultado);
