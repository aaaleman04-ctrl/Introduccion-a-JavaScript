//Crear Metodos de Propiedad
//Sonfunciones en realidad pero tienen la sintaxis de Metodo

const reproductor = {
    reproducir : function(id) {
        console.log(`Reproduciendo Cancion con el ID: ${id}`)
    },
    pausar : function() {
        console.log('Pausando..')
    },
    crearPlaylist : function(nombre){
        console.log(`Creando la Playlist: ${nombre}`)
    },
    reproducirPlaylist : function(nombre){
        console.log(`Reproduciendo la Playlist: ${nombre}`)
    }
}

//Puedes agregarlo por dentro o fuera 
reproductor.borrarCancion = function(id) {
    console.log(`Eliminando la cancion: ${id}`)
}

reproductor.reproducir(3840);
reproductor.pausar();
reproductor.borrarCancion(20);
reproductor.crearPlaylist('Pop');
reproductor.reproducirPlaylist('Pop');
