//Una API muy famosa - Notification API

//document va a ser referencia a todo nuestro codigo de HTML
//querySelector para seleccionar 
//selectores
const boton = document.querySelector('#boton');
//ayudara a agregar evento
boton.addEventListener('click', () => {
    Notification.requestPermission()
    .then(resultado => console.log(`El resultado es ${resultado}` ))
})

if(Notification.permission == 'granted') {
    new Notification('Esta es una notificacion', {
        icon: 'img/contacto.png',
        body: 'Prueba del Curso'
    })
}