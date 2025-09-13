//Estructuras de Control

const puntaje = 1000;
if (puntaje === 1000) {
  console.log("Si el puntaje es 1000");
} else {
  console.log("No es igual");
}

//Esta el else
//else if
// else

//Switch - cuando hay multiples condiciones

const medotodoPago = "tarjeta";

switch (metodoPago) {
  case "tarjeta":
    console.log("Pagaste con tarjeta");
    break;

    default : 
console.log('Aun no has pagado');
    break; //es necesario poner el default
}

