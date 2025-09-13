//Objetos - Lo que mas usa JS y lo que mas debes dominar

const nombreProducto = "Monitor 20 Pulgadas";
const precio = 300;
const disponible = true;

//Asi se hace un objeto 
const producto = {
    nombreProducto : "Monitor 20 Pulgadas",
    precio : 300,
    disponbile : true
}

//console.log(producto);

//para acceder a una propiedad del objeto
//console.log(producto.precio); //usas un .

//Esto te puede servir en Node.js
//Agregar propiedades de un objeto
producto.imagen = 'imagen.jpg';

//Eliminar propiedades
delete producto.disponible;

console.log(producto);

