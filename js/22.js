//This

window.nombre = 'Un Nombre';

//los objetos tambien pueden tener funciones
const reservacion = {
    nombre : 'Alexander',
    apellido: 'Aleman',
    total : 5000,
    pagado : false,
    informacion : function() {
        //no puedes poner arrow functions porque hace referencia a la ventana global
        //tendrias que ponerlo en la ventana global
        console.log(`El Cliente ${this.nombre} reservo y su cantidad a pagar es de %{this.total}`); //this hace referencia al mismo objeto que se llama en la funcion
    }
}

console.log( reservado.informacion() );