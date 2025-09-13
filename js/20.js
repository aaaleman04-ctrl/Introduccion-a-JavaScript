//For Loop

/* for ( let i = 0; i < 11; i++ ) {//donde se inicializa el indice; la condicion del bucle; la incrementacion
console.log(i);

} */

/*
for( let i = 0; i <= 100; i++) {
    if ( i % 2 === 0 ) {
        console.log(`El numero ${i} es par`);
    } else {
        console.log(`El numero ${i} es impar`);
    }
}
    */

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

for( let i = 0; i < carrito.length; i++) {
console.log(carrito[i].nombre);
}

//While Loop - va a evaluar la condicion y si es verdadera va a ejecutar el codigo

//se ejecuta mientras una condicion sea verdadera

//indice esta afuera

/* 
let i = 0;

//la condicion
while(i <= 100) {

    if( i % 2 === 0 ){
    console.log(`El numero ${i} es par`);
    } else {
        console.log(`El numero ${i} es impar`);
    }

    i++; //el incremento
}

*/


// Do While Loop - ejecuta al menos una vez y luego evalua

let i = 0;

do {
console.log(i);
} while( i < 10);