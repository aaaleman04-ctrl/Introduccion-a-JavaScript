
/* COMO ANTES ERAN LAS CLASES EN JAVASCRIPT - Despues de la version del 2015 */


//POO - Java y C# utilizan POO como deben de ser
//JS utiliza algo llamado Prototypes 

//Object Literal
//Mas estatico, no es dinamico y es mas comun
const producto = {
    nombre : 'Tablet',
    precio : 500
}

//Objetos: guarda valores

//Clase : la forma en que vas almacenar, contenedor de toda la formas que van a tener los objetos

//Object Constructor - debe tener todos los valores que van a ser parte de ese objeto
function Producto(nombre, precio) {
  this.nombre = nombre;
  this.precio = precio;
}

//Crear funciones que solo se utilizan en un objeto en especifico
Producto.prototype.formatearProducto = function() {
    return `El producto ${this.nombre} tiene un precio de: ${this.precio}`;
}

//instancia de la clase
const producto2 = new Producto('Monitor Curvo de 49"', 800);

console.log(producto2);

//Prototypes - va a ser una funcion que este atada a un tipo de objeto, solo pueden ser usados en esos objetos

function formatearProducto(producto) {
    return `El producto ${producto.nombre}`;
}