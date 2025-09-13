//Clases - version nueva

//las clases van en mayusculas
class Producto {
  constructor(nombre, precio) {
    this.nombre = nombre;
    this.precio = precio;
  }

  formatearProducto() {
    return `El producto ${this.nombre} tiene un precio de: ${this.precio}`;
  }
}

const producto = new Producto('Monitor Curvo de 49"', 800);

console.log(producto);

//Herencia - evita estar repitiendo codigo

class Libro extends Producto {
    //un super constructor por ser heredado
    constructor(nombre, precio, isbn) {
        super(nombre,precio);
        this.isbn = isbn;
    }
    formatearProducto() {
    return `${super.formatearProducto()}  y su ISBN es ${this.isbn}`;
  }
}

const libro = new Libro("JavaScript la Revolucion", 120, "2984475693487693");

//Try Catch

//En JS si tienes un solo error ya nada funcina

const numero1 = 20;
const numero2 = 30;

//es a prueba de errores, se utiliza en cosas especificas si debe ser necesario y critico donde no debe dejar de funcinar la aplicacion
try {
  console.log(numero2);
} catch(error) {
    console.log(error);
}
