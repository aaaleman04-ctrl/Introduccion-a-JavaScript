//Destructing de Objetos

const producto = {
    nombreProducto : "Monitor 20 Pulgadas",
    precio : 300,
    disponbile : true
}

//Forma anterior de hacerlo
//const precioProducto = precio.producto;
//const nombreProducto = producto.nombreProducto;

//console.log(precioProducto);

//Ya haciendo el Desctructuring
const {precio} = producto; //extrae el valor y agrega la variable de un solo
const {nombreProducto, disponbile} = producto;

console.log(precio);
