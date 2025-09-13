
//Corre JS en modo estricto
"use strict"; //hace que haya buenas practicas de JS y tira error si hay


const producto = {
    nombreProducto : "Monitor 20 Pulgadas",
    precio : 300,
    disponbile : true
}

//Para que no se pueda cambiar ni agregar valores ni eliminar ni cambiar un valor
Object.freeze(producto);

//No permite agregar ni eliminar pero si cambiar los valores existentes en un objeto
Object.seal(producto);

//producto.imagen = 'imagen.jpg'; //los objetos si se pueden cambiar aunque sean const

console.log(Object.isSealed(producto));

