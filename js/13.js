//Array Methods

const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo'];

const carrito = [
{ nombre : "Monitor 20 Pulgadas", precio : 500},
{ nombre : "Television 50 Pulgadas", precio : 700},
{ nombre : "Tablet", precio : 300},
{ nombre : "Audifonos", precio : 200},
{ nombre : "Teclado", precio : 50},
{ nombre : "Celular", precio : 500},
{ nombre : "Bocinas", precio : 300},
{ nombre : "Laptop", precio : 800}
];

//forEach - para ver si existe un elemento dentro del array
meses.forEach(function(meses) {
    if (mes == 'Marzo') {
        console.log("Marzo si existe");
    }
});

//Includes la mejor solucion
let resultado = meses.includes("Marzo");
//console.log(resultado);

//cuando hay arreglos de objetos debes usar some
resultado = carrito.some( function(producto) {
 return producto.nombre == 'Celular'
});

//Reduce para sumar numeros de un objeto dentro del array
resultado = carrito.reduce(function(total, producto){
  return total + producto.precio
}, 0);

//console.log(resultado);

//Filter es el mas util de todos, se busca dentro del array 
resultado = carrito.filter(function(producto) {
    return producto.precio > 400
});
resultado = carrito.filter(function(producto) {
    return producto.precio != 'Celular'
});

console.log(resultado);

