//Tipo de Datos

//String
const producto = "Monitor 20 Pulgadas";
const producto2 = 'Monitor HD';
const email = 'correo@coreo.com';
//Para poner el signo de pulgada seria "Monitor de 20\""

/* no comunes 
const producto2 = String("Monitor 24 Pulgadas"); //constructor
const producto3 = new String("Monitor 27 Pulgadas"); //objeto 

console.log(typeof producto2);
console.log(typeof producto3);
*/

//length es para la extension del string
console.log(producto.length); //propiedad no metodo porque no es como otros lenguajes que es length()

//Metodos o Funciones de los Strings
//IndexOf en que posicion se encuentra una palabra o si existe la palabra en una cadena de texto
console.log(producto.indexOf("Pulgadas"));
console.log(producto2.indexOf("Tablet")); //si no existe la palabra devuelve -1
console.log(email.indexOf('@'));

//Includes devuelve true o false si existe la palabra
console.log(producto.includes("Pulgadas"));
console.log(producto2.includes("Tablet"));

//Numeros
const numero1 = "100";
const numero2 = 200;
//Todos son numeros no existen los floats ni doubles
const numero3 = 300.20;

console.log(numero1); //En la consola sale negro porque es un string
console.log(numero2); //En la consola sale morado 

//Operadores
console.log(numero2 + numero3);
console.log(numero2 - numero3);
console.log(numero2 * numero3);
console.log(numero2 / numero3);
console.log(numero2 % numero3); //modulo 




