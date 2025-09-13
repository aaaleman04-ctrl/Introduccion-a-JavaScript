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

//Pueden ser utilizado unicamente en arreglos

//forEach - se va ir recorriendo por cada elemento del arreglo
//si quieres mostrar en consola o en tu html usa este - iterar y mostrar los resultado

carrito.forEach((producto) => console.log(producto));

// map
//si quieres crear un nuevo arreglo usa el map, filtrar el nombre o los precios
const arreglo = carrito.map( producto => `${producto.nombre} - ${producto.precio}`);

console.log(arreglo);